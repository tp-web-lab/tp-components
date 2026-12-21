import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { TpMathViewer } from "./math-viewer.js";

vi.mock("@tp/tp-utilities/mathjax", () => ({
	renderMath: async (root: HTMLElement) => {
		const input = root.querySelector(
			"[data-mathjax-tex],[data-mathjax-asciimath]",
		);
		const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
		svg.textContent =
			input?.getAttribute("data-mathjax-tex") ??
			input?.getAttribute("data-mathjax-asciimath") ??
			"";
		root.append(svg);
	},
}));
beforeEach(() => {
	vi.stubGlobal("IntersectionObserver", undefined);
	vi.stubGlobal("requestAnimationFrame", () => 0);
});
afterEach(() => {
	document.body.replaceChildren();
	vi.unstubAllGlobals();
});
async function mount(viewer: TpMathViewer) {
	document.body.append(viewer);
	await vi.waitFor(() =>
		expect(viewer.hasAttribute("data-tp-viewer-ready")).toBe(true),
	);
}
it("renders an inline expression through tp-math without opening an editor by default", async () => {
	const viewer = new TpMathViewer();
	viewer.innerHTML = String.raw`<script type="tp/math">\sqrt{x}</script>`;
	await mount(viewer);
	expect(viewer.querySelector("tp-code-editor")).toBeNull();
	await vi.waitFor(() =>
		expect(viewer.querySelector("tp-math svg")?.textContent).toBe("\\sqrt{x}"),
	);
	expect(viewer.querySelector("tp-math")?.mode).toBe("latexmath");
});
it("keeps viewer mode separate from notation and preserves edits when configuration changes", async () => {
	const viewer = new TpMathViewer();
	viewer.mode = "simple";
	viewer.value = "x^2";
	await mount(viewer);
	await vi.waitFor(() =>
		expect(viewer.querySelector("tp-code-editor")).not.toBeNull(),
	);
	const editor = viewer.querySelector("tp-code-editor");
	editor?.setValue("sqrt(2)");
	const button = viewer.querySelector<HTMLElement>('[data-role="notation"]');
	expect(button?.textContent).toContain("LaTeXMath");
	const showHelp = vi.spyOn(viewer, "showLanguageHelp");
	viewer.querySelector<HTMLElement>('[data-role="language-help"]')?.click();
	expect(showHelp).toHaveBeenCalledOnce();
	const drawer = viewer.querySelector("tp-drawer[data-language-help]");
	expect(drawer?.hasAttribute("open")).toBe(true);
	const links = Array.from(drawer?.querySelectorAll("a") ?? []);
	expect(links.map((link) => link.href)).toEqual([
		"https://tp-web-lab.github.io/tp-components/#/components/math-viewer/index.md",
		"https://treeofmath.github.io/tex-commands-in-mathjax/TeXSyntax.htm#Z",
		"https://asciimath.org/#syntax",
	]);
	expect(links.every((link) => link.target === "_blank")).toBe(true);
	const onChange = vi.fn();
	viewer.addEventListener("tp-math-viewer-notation-change", onChange);
	button?.click();
	expect(viewer.notation).toBe("asciimath");
	expect(button?.textContent).toContain("AsciiMath");
	expect(onChange.mock.calls[0]?.[0].detail).toEqual({
		notation: "asciimath",
		previousNotation: "latexmath",
		source: "sqrt(2)",
	});
	await viewer.toggleNotation();
	expect(button?.title).toBe("Switch to AsciiMath");
	viewer.notation = "asciimath";
	expect(button?.title).toBe("Switch to LaTeXMath");
	viewer.displaystyle = true;
	viewer.label = "Square root of two";
	expect(viewer.getValue()).toBe("sqrt(2)");
	expect(viewer.mode).toBe("simple");
	await viewer.run();
	const math = viewer.querySelector("tp-math");
	expect(math?.mode).toBe("asciimath");
	expect(math?.displaystyle).toBe(true);
	await vi.waitFor(() =>
		expect(math?.querySelector("svg")?.getAttribute("aria-label")).toBe(
			viewer.label,
		),
	);
	expect(math?.value).toBe("sqrt(2)");
});
it("runs edits, resets the selected formula and supports readonly", async () => {
	const viewer = new TpMathViewer();
	viewer.setAttribute("show-code", "");
	viewer.value = "1+1=2";
	await mount(viewer);
	await vi.waitFor(() =>
		expect(viewer.querySelector("tp-code-editor")).not.toBeNull(),
	);
	const editor = viewer.querySelector("tp-code-editor");
	editor?.setValue("a+b");
	viewer.querySelector<HTMLElement>('[data-role="run"]')?.click();
	await vi.waitFor(() =>
		expect(viewer.querySelector("tp-math")?.value).toBe("a+b"),
	);
	viewer.reset();
	await vi.waitFor(() =>
		expect(viewer.querySelector("tp-math")?.value).toBe("1+1=2"),
	);
	viewer.readonly = true;
	expect(editor?.readonly).toBe(true);
	await viewer.setValue("");
	expect(viewer.querySelector("tp-math")).toBeNull();
});
it("loads a file before value and inline text, then restores the fallback sources", async () => {
	vi.stubGlobal(
		"fetch",
		vi.fn(async () => new Response("x^3")),
	);
	const viewer = new TpMathViewer();
	viewer.textContent = "x";
	viewer.value = "x^2";
	viewer.src = "/formula.tex";
	await mount(viewer);
	expect(viewer.getValue()).toBe("x^3");
	viewer.src = "";
	await vi.waitFor(() => expect(viewer.getValue()).toBe("x^2"));
	viewer.removeAttribute("value");
	await vi.waitFor(() => expect(viewer.getValue()).toBe("x"));
});
