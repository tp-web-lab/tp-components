import { parseXYGraph, sampleXYGraph } from "@tp/tp-utilities/xy-graph";
import { afterEach, expect, it, vi } from "vitest";
import "./xy-plot-viewer.js";

afterEach(async () => {
	document.body.replaceChildren();
	await vi.dynamicImportSettled();
	vi.unstubAllGlobals();
});

it.each(["default", "lite", "simple"])(
	"opens the XY syntax reference in %s mode without replacing the graph",
	async (mode) => {
		vi.stubGlobal("IntersectionObserver", undefined);
		// CodeMirror layout measurement requires a browser CSS engine.
		vi.stubGlobal("requestAnimationFrame", () => 0);
		const viewer = document.createElement("tp-xy-plot-viewer");
		viewer.setAttribute("mode", mode);
		viewer.value = "curve Test = function(x, x)";
		document.body.append(viewer);
		await vi.waitFor(
			() => expect(viewer.hasAttribute("data-tp-viewer-ready")).toBe(true),
			{ timeout: 5000 },
		);
		const plot = viewer.querySelector("tp-xy-plot");
		const button = viewer.querySelector<HTMLElement>(
			".tp-markup-viewer-language",
		);
		expect(button?.getAttribute("name")).toBe("xy-plot-viewer");
		button?.click();
		const drawer = viewer.querySelector("tp-drawer[data-language-help]");
		expect(drawer?.hasAttribute("open")).toBe(true);
		const grammar = drawer?.querySelector<HTMLAnchorElement>(
			'a[href$="/components/xy-plot/index.md#appendix-ebnf-grammar"]',
		);
		expect(grammar?.target).toBe("_blank");
		const source = Array.from(
			viewer.querySelectorAll("tp-drawer pre code"),
			(block) => block.textContent,
		).join("\n");
		expect(sampleXYGraph(parseXYGraph(source))).toHaveLength(4);
		drawer?.querySelector<HTMLElement>("[data-tp-drawer-close]")?.click();
		expect(drawer?.hasAttribute("open")).toBe(false);
		expect(
			viewer.querySelector<HTMLElement>("tp-drawer[data-language-help]")?.inert,
		).toBe(true);
		viewer.showLanguageHelp();
		expect(drawer?.hasAttribute("open")).toBe(true);
		expect(
			viewer.querySelectorAll("tp-drawer[data-language-help]"),
		).toHaveLength(1);
		expect(viewer.querySelector("tp-xy-plot")).toBe(plot);
		expect(viewer.getValue()).toBe(viewer.value);
	},
);
