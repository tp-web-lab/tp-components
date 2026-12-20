import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { TpTikzViewer } from "./tikz-viewer.js";

beforeEach(() => vi.stubGlobal("IntersectionObserver", undefined));
afterEach(() => {
	document.body.replaceChildren();
	vi.unstubAllGlobals();
});
async function mount(el: TpTikzViewer) {
	document.body.append(el);
	await vi.waitFor(() =>
		expect(el.hasAttribute("data-tp-viewer-ready")).toBe(true),
	);
}
function drawing(el: TpTikzViewer) {
	const result = el.querySelector("tp-tikz");
	if (!result) throw new Error("Missing drawing");
	return result;
}
it("runs edits, resets the selected source and updates the label and scale in place", async () => {
	// jsdom cannot measure CodeMirror's CSS geometry.
	vi.stubGlobal(
		"requestAnimationFrame",
		vi.fn(() => 0),
	);
	const el = new TpTikzViewer();
	el.setAttribute("show-code", "");
	el.innerHTML = String.raw`<script type="tp/tikz">\draw (0,0) circle (1);</script>`;
	await mount(el);
	expect(el.querySelector("[data-role=output-mode]")).toBeNull();
	await vi.waitFor(() =>
		expect(el.querySelector("tp-code-editor")).not.toBeNull(),
	);
	const first = drawing(el).querySelector("iframe");
	expect(first?.srcdoc).toContain("circle");
	el.scale = 2;
	el.label = "Blue circle";
	expect(drawing(el).querySelector("iframe")).toBe(first);
	expect(first?.title).toBe("Blue circle");
	const editor = el.querySelector("tp-code-editor");
	editor?.setValue(String.raw`\fill (0,0) rectangle (2,1);`);
	await el.run();
	expect(drawing(el).value).toContain("rectangle");
	expect(first?.isConnected).toBe(false);
	editor?.setValue(String.raw`\draw (1,1) ellipse (1 and 2);`);
	editor?.dispatchEvent(
		new KeyboardEvent("keydown", {
			key: "Enter",
			shiftKey: true,
			bubbles: true,
			cancelable: true,
		}),
	);
	await vi.waitFor(() => expect(drawing(el).value).toContain("ellipse"));
	editor?.setValue(String.raw`\draw (1,1) grid (3,3);`);
	el.querySelector<HTMLElement>('[data-role="run"]')?.click();
	await vi.waitFor(() => expect(drawing(el).value).toContain("grid"));
	el.reset();
	await vi.waitFor(() => expect(drawing(el).value).toContain("circle"));
	expect(el.getValue()).toContain("circle");
});
it("loads external examples before value and switches without nesting pictures", async () => {
	const el = new TpTikzViewer();
	el.innerHTML = '<script type="tp/tikz">Original</script>';
	el.value = "Fallback";
	el.src = "examples.tex";
	vi.stubGlobal(
		"fetch",
		vi.fn(
			async () =>
				new Response(String.raw`% !tp-example Circle
\draw (0,0) circle (1);
% !tp-example Line
\begin{tikzpicture}
\draw (0,0) -- (2,1);
\end{tikzpicture}`),
		),
	);
	await mount(el);
	expect(drawing(el).value).toContain("circle");
	const picker = el.querySelector<HTMLSelectElement>(
		"select[aria-label=Example]",
	);
	if (!picker) throw new Error("Missing picker");
	picker.value = "Line";
	picker.dispatchEvent(new Event("change"));
	await vi.waitFor(() => expect(drawing(el).value).toContain("--"));
	expect(drawing(el).value.match(/begin\{tikzpicture\}/g)).toHaveLength(1);
	el.src = "";
	await vi.waitFor(() => expect(drawing(el).value).toContain("Fallback"));
	el.removeAttribute("value");
	await vi.waitFor(() => expect(drawing(el).value).toContain("Original"));
});
it("tracks asynchronous frame growth and shrinking and ignores messages after replacement", async () => {
	const el = new TpTikzViewer();
	el.value = "first";
	el.libraries = "calc";
	await mount(el);
	const first = drawing(el).querySelector("iframe");
	if (!first) throw new Error("Missing frame");
	const source = first.contentWindow ?? Object.create(window);
	if (!first.contentWindow)
		Object.defineProperty(first, "contentWindow", { value: source });
	const resize = (height: number) =>
		window.dispatchEvent(
			new MessageEvent("message", {
				source,
				data: { type: "tp-tikz", ready: true, height },
			}),
		);
	for (const height of [120, 380, 95]) {
		resize(height);
		expect(first.style.height).toBe(`${height}px`);
	}
	await el.setValue("second");
	resize(800);
	expect(drawing(el).querySelector("iframe")?.style.height).toBe("1px");
	expect(drawing(el).value).toContain("second");
});
