import { afterEach, describe, expect, it, vi } from "vitest";
import { TpAsciidocMultiPages } from "../asciidoc-multi-pages/asciidoc-multi-pages.js";
import { TpHtmlMultiPages } from "../html-multi-pages/html-multi-pages.js";
import { TpLatexMultiPages } from "../latex-multi-pages/latex-multi-pages.js";
import { TpMarkdownMultiPages } from "../markdown-multi-pages/markdown-multi-pages.js";
import { TpRestructuredTextMultiPages } from "../restructuredtext-multi-pages/restructuredtext-multi-pages.js";
import { TpMarkupMultiPages } from "./markup-multi-pages.js";

afterEach(() => {
	document.body.replaceChildren();
	vi.restoreAllMocks();
});

for (const Component of [
	TpMarkupMultiPages,
	TpMarkdownMultiPages,
	TpLatexMultiPages,
	TpHtmlMultiPages,
	TpAsciidocMultiPages,
	TpRestructuredTextMultiPages,
]) {
	describe(Component.name, () => {
		it("provides the same left and right toolbar controls with working calculator and annotations", () => {
			vi.spyOn(
				Component.prototype as unknown as { initialize(): Promise<void> },
				"initialize",
			).mockResolvedValue();
			const element = new Component();
			document.body.append(element);
			const toolbar = element.querySelector("tp-toolbar");
			const names = (section: string) =>
				[
					...(toolbar?.querySelectorAll(
						`:scope > [data-toolbar-${section}] > [section="${section}"]`,
					) ?? []),
				].map((node) => node.getAttribute("data-action") || node.localName);
			expect(names("end")).toEqual(["search", "tp-control"]);
			expect(names("start")).toEqual(["home", "menu", "tp-tools"]);
			const tools = toolbar?.querySelector("tp-tools");
			const controls = toolbar?.querySelector("tp-control");
			expect(tools?.value).toBe("");
			expect(controls?.value).toBe("");
			expect(
				toolbar?.querySelector("tp-dropdown[open],tp-drawer[open]"),
			).toBeNull();
			expect(toolbar?.querySelector("tp-post-it-editor")?.hidden).toBe(true);
			tools?.selectTools("calculator,post-it,zip");
			expect(toolbar?.querySelector("tp-post-it-editor")?.hidden).toBe(false);
			expect(
				toolbar?.querySelector("tp-post-it-editor tp-icon-button"),
			).not.toBeNull();
			const button = toolbar?.querySelector<HTMLElement>(
				'tp-tools tp-icon-button[name="calculator"]',
			);
			button?.click();
			const drawer = element.querySelector("tp-tools > tp-drawer");
			expect(drawer?.hasAttribute("open")).toBe(true);
			const calculator = drawer?.querySelector("tp-calculator");
			expect(calculator).not.toBeNull();
			button?.click();
			expect(drawer?.hasAttribute("open")).toBe(false);
			button?.click();
			expect(drawer?.querySelector("tp-calculator")).toBe(calculator);
			const save = vi.spyOn(element, "saveArchive").mockResolvedValue();
			const zip = toolbar?.querySelector<HTMLElement>("tp-zip-archive");
			element.toolbar = "code";
			expect(zip?.hidden).toBe(true);
			element.toolbar = "zip";
			expect(zip?.hidden).toBe(false);
			zip?.querySelector<HTMLElement>("tp-icon-button")?.click();
			expect(save).toHaveBeenCalledOnce();
		});
		it("updates visibility and choices only from distinct declared languages", () => {
			vi.spyOn(
				Component.prototype as unknown as { initialize(): Promise<void> },
				"initialize",
			).mockResolvedValue();
			const element = new Component();
			document.body.append(element);
			element.querySelector("tp-control")?.selectControllers("lang");
			const selector = element.querySelector<HTMLElement>("tp-lang");
			expect(selector).not.toBeNull();
			expect(selector?.hidden).toBe(true);
			expect(element.langs).toBe("");
			for (const [value, expected, hidden] of [
				["fr", "fr", true],
				["fr,en", "fr,en", false],
				[" FR, fr, ,", "fr", true],
				["fr, ar, en", "fr,ar,en", false],
				["", "", true],
				[null, "", true],
			] as const) {
				if (value === null) element.removeAttribute("langs");
				else element.setAttribute("langs", value);
				expect(selector?.hidden).toBe(hidden);
				expect(selector?.getAttribute("langs")).toBe(expected);
			}
		});
	});
}
