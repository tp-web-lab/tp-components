import { afterEach, expect, it, vi } from "vitest";
import "./turtle-viewer.js";

const triangle = "repeat(3) {\n  forward 100\n  right 120\n}";
const square = triangle.replace("(3)", "(4)").replace("120", "90");
function mount(attrs: Record<string, string> = {}) {
	const viewer = document.createElement("tp-turtle-viewer");
	for (const [name, value] of Object.entries(attrs))
		viewer.setAttribute(name, value);
	viewer.innerHTML = `<script type="tp/turtle">${triangle}</script>`;
	// jsdom cannot resolve inherited calc() font sizes during CodeMirror measurements.
	vi.spyOn(window, "getComputedStyle").mockImplementation(
		(element) => (element as HTMLElement).style,
	);
	document.body.append(viewer);
	return viewer;
}
afterEach(async () => {
	document.body.replaceChildren();
	// Let the editor finish its deferred height measurement before jsdom teardown.
	await new Promise<void>((resolve) => setTimeout(resolve, 0));
	vi.restoreAllMocks();
	vi.unstubAllGlobals();
});
it("edits only Turtle instructions and restores the original drawing", async () => {
	const v = mount({ lite: "", "show-code": "", width: "420", height: "210" });
	const strokes = () =>
		v.querySelectorAll("tp-turtle .tp-turtle-viewport path[stroke-linecap]")
			.length;
	await vi.waitFor(() => expect(strokes()).toBe(3));
	expect(v.getValue()).toBe(triangle);
	expect(v.querySelector("iframe")).toBeNull();
	expect(
		v.querySelector(
			"tp-turtle [data-toolbar-start] tp-icon-button[name=reset]",
		),
	).toBeTruthy();
	expect(
		v.querySelector("tp-turtle [data-toolbar-end] tp-save-image"),
	).toBeTruthy();
	expect(
		v
			.querySelector("tp-turtle .tp-turtle-viewport > svg")
			?.getAttribute("viewBox"),
	).toBe("0 0 420 210");
	const editor = await vi.waitFor(
		() => {
			const field = v.querySelector("tp-code-editor");
			if (!field) throw new Error("Editor not ready");
			return field;
		},
		{ timeout: 5000 },
	);
	expect(editor.language).toBe("tp-turtle");
	editor.setValue(square);
	v.querySelector<HTMLElement>('[data-role="language-help"]')?.click();
	const drawer = v.querySelector("tp-drawer[data-language-help]");
	expect(drawer?.getAttribute("label")).toBe("Turtle cheat sheet");
	expect(drawer?.hasAttribute("open")).toBe(true);
	expect(v.getValue()).toBe(square);
	expect(strokes()).toBe(3);
	drawer?.querySelector<HTMLElement>("[data-tp-drawer-close]")?.click();
	expect(drawer?.hasAttribute("open")).toBe(false);
	v.setAttribute("label", "Polygon");
	expect(v.getValue()).toBe(square);
	v.querySelector<HTMLElement>('[data-role="run"]')?.click();
	await vi.waitFor(() => expect(strokes()).toBe(4));
	expect(v.querySelector("figcaption")?.textContent).toBe("Polygon");
	v.reset();
	await vi.waitFor(() => expect(strokes()).toBe(3));
	expect(v.getValue()).toBe(triangle);
});
it("uses external files before value and the original script", async () => {
	vi.stubGlobal(
		"fetch",
		vi.fn(async () => new Response("forward 50")),
	);
	const v = mount({ src: "/demo.txt", value: square });
	await vi.waitFor(() => expect(v.getValue()).toBe("forward 50"));
	v.removeAttribute("src");
	await vi.waitFor(() => expect(v.getValue()).toBe(square));
	v.removeAttribute("value");
	await vi.waitFor(() => expect(v.getValue()).toBe(triangle));
});
it("recovers from invalid instructions in simple mode", async () => {
	const v = mount({ mode: "simple", value: "invalid command" });
	await vi.waitFor(() =>
		expect(v.querySelector("tp-turtle [role=alert]")).toBeTruthy(),
	);
	v.showLanguageHelp();
	const grammar = v
		.querySelector("tp-drawer[open]")
		?.querySelector<HTMLAnchorElement>(
			'a[href$="/components/turtle/index.md#turtle-language-and-grammar"]',
		);
	expect(grammar?.target).toBe("_blank");
	const programs = v.querySelectorAll("tp-drawer[open] pre code");
	expect(programs).toHaveLength(5);
	for (const [index, count] of [4, 3, 3, 6, 12].entries()) {
		const previous = v.querySelector("tp-turtle");
		await v.setValue(programs[index]?.textContent ?? "");
		await vi.waitFor(() => {
			expect(v.querySelector("tp-turtle")).not.toBe(previous);
			expect(
				v.querySelectorAll(
					"tp-turtle .tp-turtle-viewport path[stroke-linecap]",
				),
			).toHaveLength(count);
		});
	}
	await v.setValue(square);
	await vi.waitFor(() =>
		expect(v.querySelector("tp-turtle .tp-turtle-viewport > svg")).toBeTruthy(),
	);
	expect(v.querySelector("tp-turtle [role=alert]")).toBeNull();
});
it("switches from a drawing to read-only generated HTML without opening the program editor", async () => {
	const v = mount();
	await vi.waitFor(() =>
		expect(v.querySelector("tp-turtle .tp-turtle-viewport > svg")).toBeTruthy(),
	);
	await v.selectOutputMode("html");
	const html = v.querySelector("tp-code-editor");
	expect(html?.readonly).toBe(true);
	expect(html?.getValue()).toContain("<tp-turtle");
	expect(v.getValue()).toBe(triangle);
	await v.selectOutputMode("render");
	await vi.waitFor(() =>
		expect(v.querySelector("tp-turtle .tp-turtle-viewport > svg")).toBeTruthy(),
	);
});
