import { afterEach, describe, expect, it, vi } from "vitest";
import calloutCatalog from "../../../public/docs/components/callout/examples/examples.html?raw";
import calloutPage from "../../../public/docs/components/callout/index.md?raw";
import metronomeCatalog from "../../../public/docs/components/metronome/examples/examples.html?raw";
import {
	htmlToMarkup,
	markupLanguageFromPath,
	markupToHtml,
} from "../../utilities/markup-conversion.js";
import { chooseSaveTarget, saveBlob } from "../../utilities/save-file.js";
import "./markup-converter.js";
import type { TpHtmlViewer } from "../html-viewer/html-viewer.js";

async function viewerOf(element: HTMLElement) {
	const viewer = element.querySelector<TpHtmlViewer>("[data-converter-viewer]");
	if (!viewer) throw new Error("Missing language viewer");
	await vi.waitFor(() =>
		expect(viewer.hasAttribute("data-tp-viewer-ready")).toBe(true),
	);
	return viewer;
}

vi.mock("@tp/tp-markdown/markdown/renderers/highlight", () => ({
	default: { render: vi.fn() },
}));
vi.mock("../../utilities/save-file.js", () => ({
	chooseSaveTarget: vi.fn(),
	saveBlob: vi.fn(),
}));
afterEach(() => {
	document.body.replaceChildren();
	vi.restoreAllMocks();
	vi.unstubAllGlobals();
});
function create(source: string, language = "html") {
	const element = document.createElement("tp-markup-converter");
	element.setSource(source, language);
	document.body.append(element);
	return element;
}
describe("tp-markup-converter", () => {
	it("converts HTML to native formats and selects the source tab", async () => {
		const element = create(
			"<h1>Workshop</h1><p>A <strong>practical</strong> introduction.</p><ul><li>Compare</li></ul>",
		);
		expect(await element.getMarkup("md")).toContain("**practical**");
		expect(await element.getMarkup("adoc")).toContain("*practical*");
		expect(await element.getMarkup("adoc")).toContain("= Workshop");
		expect(await element.getMarkup("rst")).toContain("Workshop\n========");
		expect(await element.getMarkup("rst")).toContain("**practical**");
		expect(await element.getMarkup("tex")).toContain("\\textbf{practical}");
		expect(
			element
				.querySelector("[data-converter-formats]")
				?.getAttribute("selected"),
		).toBe("0");
		expect(element.querySelectorAll("[data-converter-format]")).toHaveLength(5);
		const tabs = element.querySelector("tp-tabs[data-converter-formats]");
		const toolbar = element.querySelector(":scope > tp-toolbar");
		if (!toolbar || !tabs) throw new Error("Missing converter controls");
		element.setAttribute("lite", "");
		expect(getComputedStyle(toolbar).display).toBe("none");
		expect(getComputedStyle(element).paddingTop).toBe("0px");
		expect(element.querySelector("tp-tabs[data-converter-formats]")).toBe(tabs);
		element.removeAttribute("lite");
		expect(getComputedStyle(toolbar).display).not.toBe("none");
		expect(element.querySelector("tp-tabs[data-converter-formats]")).toBe(tabs);
	});
	it("switches a template collection in lite mode and resets the selected example", async () => {
		const element = document.createElement("tp-markup-converter");
		element.setAttribute("lite", "");
		element.innerHTML =
			'<template><div role="example" label="First"><h1>Hello</h1></div><div role="example" label="Second"><p><strong>World</strong></p></div></template>';
		document.body.append(element);
		expect(await element.getMarkup("md")).toContain("# Hello");
		const selector = () =>
			element.querySelector<HTMLSelectElement>(
				"select[data-converter-example]",
			);
		const select = selector();
		if (!select) throw new Error("Example selector missing");
		expect(select.labels?.[0]?.firstChild?.textContent).toBe("Example");
		expect(Array.from(select.options, (option) => option.text)).toEqual([
			"First",
			"Second",
		]);
		const tabs = element.querySelector("tp-tabs[data-converter-formats]");
		tabs?.setAttribute("selected", "3");
		select.focus();
		select.selectedIndex = 1;
		select.dispatchEvent(new Event("change"));
		expect(await element.getMarkup("md")).toContain("**World**");
		expect(
			element
				.querySelector("tp-tabs[data-converter-formats]")
				?.getAttribute("selected"),
		).toBe("3");
		expect(document.activeElement).toBe(selector());
		expect(await element.getMarkup("adoc")).toContain("*World*");
		expect(await element.getMarkup("tex")).toContain("World");
		expect(await element.getMarkup("rst")).toContain("**World**");
		element
			.querySelector("tp-tabs[data-converter-formats]")
			?.setAttribute("selected", "0");
		const viewer = await viewerOf(element);
		await viewer.setValue("<p>Edited</p>");
		await element.convert("html");
		expect(await element.getMarkup("md")).toContain("Edited");
		element.resetDocument();
		expect(await element.getMarkup("html")).toContain("<strong>World</strong>");
		expect(selector()?.selectedIndex).toBe(1);
		element.setSource("<p>Only</p>", "html");
		expect(await element.getMarkup("md")).toContain("Only");
		expect(selector()).toBeNull();
	});
	it("combines named blocks and individual files, preserving their order and base URLs", async () => {
		const fixtures: Record<string, string> = {
			"start.md":
				'``` example {label="Intro"}\n# Intro\n```\n``` example {label="Notes"}\nSome notes\n```',
			"photo.html": '<img src="photo.svg" alt="Photo">',
			"more.adoc": ".Chapter\n====\nBody\n====",
			"figures.tex": "% !tp-example Figure\nFigure body",
			"notes.rst": ".. example:: Appendix\n\n   Appendix body",
		};
		const fetcher = vi.fn(
			async (input: RequestInfo | URL) =>
				new Response(fixtures[String(input).split("/").pop() ?? ""]),
		);
		vi.stubGlobal("fetch", fetcher);
		const element = document.createElement("tp-markup-converter");
		element.src =
			"/notes/start.md, /art/photo.html, /more.adoc, /figures.tex, /notes.rst";
		document.body.append(element);
		expect(await element.getMarkup("html")).toContain("Intro");
		const select = element.querySelector<HTMLSelectElement>(
			"select[data-converter-example]",
		);
		if (!select) throw new Error("Example selector missing");
		expect(Array.from(select.options, (option) => option.text)).toEqual([
			"Intro",
			"Notes",
			"photo.html",
			"Chapter",
			"Figure",
			"Appendix",
		]);
		select.selectedIndex = 2;
		select.dispatchEvent(new Event("change"));
		expect(await element.getMarkup("html")).toContain('src="photo.svg"');
		element
			.querySelector("tp-tabs[data-converter-formats]")
			?.setAttribute("selected", "0");
		expect(await (await viewerOf(element)).createRenderedDocument()).toContain(
			"/art/",
		);
		expect(
			fetcher.mock.calls.filter(([url]) => String(url).endsWith("start.md")),
		).toHaveLength(1);
	});
	it("renders the metronome Javascript API module in the LaTeX preview", async () => {
		const converter = document.createElement("tp-markup-converter");
		converter.src = "/docs/components/metronome/examples/examples.html";
		converter.setAttribute("lite", "");
		vi.stubGlobal(
			"fetch",
			vi.fn(async () => new Response(metronomeCatalog)),
		);
		document.body.append(converter);
		await converter.getMarkup();
		const select = converter.querySelector<HTMLSelectElement>(
			"select[data-converter-example]",
		);
		if (!select) throw new Error("Missing example selector");
		select.selectedIndex = 1;
		select.dispatchEvent(new Event("change"));
		expect(await converter.getMarkup("latex")).toContain(
			"\\wcScript[type={module}]",
		);
		const viewer = converter.querySelector("tp-latex-viewer");
		if (!viewer) throw new Error("Missing LaTeX viewer");
		const panel = viewer.closest("[data-converter-format]");
		if (!panel) throw new Error("Missing LaTeX panel");
		const panels = Array.from(
			converter.querySelectorAll("[data-converter-format]"),
		);
		converter
			.querySelector("tp-tabs[data-converter-formats]")
			?.setAttribute("selected", String(panels.indexOf(panel)));
		await vi.waitFor(
			() => {
				const doc = new DOMParser().parseFromString(
					viewer.querySelector("iframe")?.srcdoc ?? "",
					"text/html",
				);
				const script = doc.querySelector(
					'.tp-latex-output script[type="module"]',
				);
				expect(script?.textContent).toContain('createElement("tp-metronome")');
				expect(script?.textContent).toContain(
					'setAttribute("signature", "4/4")',
				);
			},
			{ timeout: 2500 },
		);
	});
	it("keeps script execution disabled for ordinary LaTeX input", async () => {
		const converter = create(
			String.raw`\wcScript[type={module}]|console.log(1)|`,
			"latex",
		);
		await converter.getMarkup();
		expect(
			converter.querySelector("tp-latex-viewer")?.hasAttribute("allow-script"),
		).toBe(false);
	});
	it("renders the callout documentation catalog from one HTML source", async () => {
		const section =
			calloutPage.split("## Examples\n")[1]?.split("## Dependencies")[0] ?? "";
		expect(section).not.toContain("::include{examples/examples.");
		const html = await markupToHtml(section, "markdown", document.baseURI);
		const host = document.createElement("div");
		host.innerHTML = html;
		const converter = host.querySelector("tp-markup-converter");
		if (!converter) throw new Error("Missing callout examples converter");
		expect(converter.hasAttribute("lite")).toBe(true);
		const url = "/docs/components/callout/examples/examples.html";
		expect(new URL(converter.src, document.baseURI).pathname).toBe(url);
		const fetcher = vi.fn(
			async (_url: RequestInfo | URL) => new Response(calloutCatalog),
		);
		vi.stubGlobal("fetch", fetcher);
		document.body.append(host);
		await converter.getMarkup();
		const labels = [
			"Basic usage",
			"Javascript API",
			"Dismissible notice",
			"Outlined warning",
		];
		const markers = ["Information", "createElement", "closable", "outlined"];
		for (const [index, marker] of markers.entries()) {
			const select = converter.querySelector<HTMLSelectElement>(
				"select[data-converter-example]",
			);
			if (!select) throw new Error("Missing example selector");
			expect(Array.from(select.options, (option) => option.text)).toEqual(
				labels,
			);
			if (index) {
				select.selectedIndex = index;
				select.dispatchEvent(new Event("change"));
			}
			for (const language of [
				"html",
				"markdown",
				"asciidoc",
				"latex",
				"restructuredtext",
			]) {
				expect(await converter.getMarkup(language)).toContain(marker);
			}
			const htmlSource = await converter.getMarkup("html");
			expect(htmlSource).toMatch(/^</);
			if (index === 0)
				expect(htmlSource.split("\n")).toEqual([
					'<tp-callout variant="info" heading="Information">',
					"  The workshop starts at 9:00.",
					"</tp-callout>",
				]);
			const selector = converter.querySelector(
				"select[data-converter-example]",
			);
			const description = document.getElementById(
				selector?.getAttribute("aria-describedby") ?? "",
			);
			expect(description?.textContent).toContain(
				[
					"Inspect the highlighted workshop notice",
					"Create the Basic usage example",
					"Dismiss the saved confirmation",
					"Compare the outlined warning",
				][index],
			);
			expect(converter.querySelector(":scope > dl")).toBeNull();
		}
		expect(
			fetcher.mock.calls.filter((args) => String(args[0]).endsWith(url)),
		).toHaveLength(1);
	});
	it("shows the comparison source in the center and updates it on conversion and reset", async () => {
		const element = create("<p>Workshop</p>");
		await element.getMarkup();
		const label = element.querySelector("[data-converter-source]");
		expect(label?.getAttribute("section")).toBe("center");
		expect(
			label?.querySelector("[data-converter-source-name]")?.textContent,
		).toBe("HTML");
		expect(label?.querySelector("tp-icon")?.getAttribute("name")).toBe(
			"file_type_html",
		);
		await element.convert("markdown");
		expect(
			label?.querySelector("[data-converter-source-name]")?.textContent,
		).toBe("tp-markdown");
		expect(label?.querySelector("tp-icon")?.getAttribute("name")).toBe(
			"file_type_markdown",
		);
		(await viewerOf(element)).reset();
		expect(
			label?.querySelector("[data-converter-source-name]")?.textContent,
		).toBe("HTML");
		expect(label?.querySelector("tp-icon")?.getAttribute("name")).toBe(
			"file_type_html",
		);
	});
	it("uses inline script language and preserves original whitespace", async () => {
		const element = document.createElement("tp-markup-converter");
		const script = document.createElement("script");
		script.type = "tp/md";
		script.textContent = "# Workshop\n\nHello **world**.\n";
		element.append(script);
		document.body.append(element);
		expect(await element.getMarkup("md")).toBe(
			"# Workshop\n\nHello **world**.",
		);
		expect(await element.getMarkup("html")).toContain("<strong>world</strong>");
		expect(
			element
				.querySelector("[data-converter-formats]")
				?.getAttribute("selected"),
		).toBe("3");
	});
	it("allows an empty value to override script content and updates attributes", async () => {
		const element = create("<p>Old</p>");
		await element.getMarkup("html");
		element.value = "";
		expect(await element.getMarkup("html")).toBe("");
		element.setSource("== Changed\n\n*Bold*", "adoc");
		expect(await element.getMarkup("html")).toContain("<strong>Bold</strong>");
		expect(
			element
				.querySelector("[data-converter-formats]")
				?.getAttribute("selected"),
		).toBe("1");
	});
	it("infers src language, gives it precedence and resolves relative media", async () => {
		const fetcher = vi.fn().mockResolvedValue({
			ok: true,
			text: async () => '<p><img src="image.png"></p>',
		});
		vi.stubGlobal("fetch", fetcher);
		const element = document.createElement("tp-markup-converter");
		element.value = "ignored";
		element.src = "https://example.com/docs/page.html?version=2";
		document.body.append(element);
		expect(await element.getMarkup("html")).toContain('src="image.png"');
		expect(await element.getMarkup("md")).toContain(
			"https://example.com/docs/image.png",
		);
		expect(fetcher).toHaveBeenCalledTimes(1);
	});
	it("discards stale loads", async () => {
		let release: (value: { ok: boolean; text: () => Promise<string> }) => void =
			() => {};
		vi.stubGlobal(
			"fetch",
			vi.fn(
				() =>
					new Promise((resolve) => {
						release = resolve;
					}),
			),
		);
		const element = document.createElement("tp-markup-converter");
		element.src = "/old.html";
		document.body.append(element);
		element.setSource("<p>New</p>", "html");
		await element.getMarkup("html");
		release({ ok: true, text: async () => "<p>Old</p>" });
		await new Promise((resolve) => setTimeout(resolve, 20));
		expect(await element.getMarkup("html")).toBe("<p>New</p>");
	});
	it("reports unknown formats and fetch failures without stale output", async () => {
		expect(() => markupLanguageFromPath("data.xlsx")).toThrow("Unsupported");
		vi.stubGlobal(
			"fetch",
			vi.fn().mockResolvedValue({ ok: false, status: 404 }),
		);
		const element = create("<p>Original</p>");
		await element.getMarkup("html");
		element.src = "/missing.md";
		await expect(element.getMarkup("md")).rejects.toThrow("404");
		expect(element.querySelector('[role="alert"]')?.textContent).toContain(
			"404",
		);
	});
	it("opens the global Files dropdown and offers all five import and export formats", async () => {
		const element = create("<p>Workshop</p>");
		await element.getMarkup();
		element.querySelector<HTMLElement>('[label="Files"]')?.click();
		expect(element.querySelector("tp-dropdown")?.hasAttribute("open")).toBe(
			true,
		);
		expect(element.querySelectorAll("[data-import]")).toHaveLength(5);
		expect(element.querySelectorAll("tp-dropdown [data-save]")).toHaveLength(5);
	});
	it("saves the requested code with the chosen filename", async () => {
		vi.mocked(chooseSaveTarget).mockResolvedValue({ filename: "workshop.md" });
		const element = create("<p><strong>Workshop</strong></p>");
		await element.getMarkup("md");
		element
			.querySelector<HTMLElement>('tp-dropdown [data-save="markdown"]')
			?.click();
		await vi.waitFor(() => expect(saveBlob).toHaveBeenCalled());
		expect(chooseSaveTarget).toHaveBeenCalledWith(
			expect.objectContaining({ extension: ".md" }),
		);
		expect(saveBlob).toHaveBeenCalledWith(expect.any(Blob), {
			filename: "workshop.md",
		});
	});
	it("resolves HTML preview assets against the loaded file", async () => {
		vi.stubGlobal(
			"fetch",
			vi.fn(async () => new Response('<img src="shapes.svg" alt="Shapes">')),
		);
		const element = document.createElement("tp-markup-converter");
		element.src = "https://example.org/examples/images.html";
		document.body.append(element);
		await element.getMarkup("html");
		const viewer = await viewerOf(element);
		expect(await viewer.createRenderedDocument()).toContain(
			'<base href="https://example.org/examples/"',
		);
	});
	it("uses a lite viewer for each language instead of nested tabs", async () => {
		const element = create("<p><strong>Workshop</strong></p>");
		await element.getMarkup();
		const viewer = await viewerOf(element);
		expect(await viewer.createRenderedDocument()).toContain(
			"<strong>Workshop</strong>",
		);
		expect(element.querySelector("[data-converter-views]")).toBeNull();
		for (const language of [
			"html",
			"asciidoc",
			"latex",
			"markdown",
			"restructuredtext",
		]) {
			expect(
				element.querySelector(`tp-${language}-viewer[lite]`),
			).not.toBeNull();
		}
	});
	it("converts edited code without replacing the active editor and updates the other formats", async () => {
		const element = create("<p>Before</p>");
		await element.getMarkup();
		const viewer = await viewerOf(element);
		const editor = viewer;
		expect(editor).not.toBeNull();
		if (!editor) return;
		editor.setValue("<p><strong>After</strong></p>");
		viewer.querySelector<HTMLElement>('[data-role="run"]')?.click();
		await vi.waitFor(() => expect(element.value).toContain("After"));
		expect(element.querySelector("[data-converter-viewer]")).toBe(editor);
		expect(await element.getMarkup("md")).toContain("**After**");
		expect(element.value).toBe("<p><strong>After</strong></p>");
	});
	it("restores the original loaded document after conversion and replaces the baseline on a new load", async () => {
		const element = create("<p>Original</p>");
		await element.getMarkup();
		const viewer = await viewerOf(element);
		const editor = viewer;
		editor?.setValue("<p>Converted</p>");
		await element.convert("html");
		expect(await viewer.createRenderedDocument()).toContain("Converted");
		editor?.setValue("<p>Draft</p>");
		viewer.reset();
		expect(editor?.getValue()).toBe("<p>Original</p>");
		expect(await viewer.createRenderedDocument()).toContain("Original");
		expect(await element.getMarkup("html")).toBe("<p>Original</p>");
		expect(await element.getMarkup("markdown")).toContain("Original");
		expect(element.value).toBe("<p>Original</p>");
		expect(
			viewer.querySelector('[data-role="reset"]')?.getAttribute("name"),
		).toBe("refresh");
		element.setSource("<p>New document</p>", "html");
		await element.getMarkup();
		const nextViewer = await viewerOf(element);
		await nextViewer.setValue("<p>Modified</p>");
		await element.convert("html");
		nextViewer.reset();
		expect(nextViewer.getValue()).toBe("<p>New document</p>");
	});
	it("keeps the global toolbar and lite viewers without redundant local tools", async () => {
		const element = create("<p>Document</p>");
		await element.getMarkup();
		expect(
			element
				.querySelector('tp-toolbar [label="Files"]')
				?.getAttribute("section"),
		).toBe("start");
		for (const tag of ["tp-color", "tp-theme", "tp-fullscreen"])
			expect(
				element.querySelector(`tp-toolbar ${tag}`)?.getAttribute("section"),
			).toBe("end");
		expect(
			element.querySelectorAll("[data-converter-viewer][lite]"),
		).toHaveLength(5);
		expect(element.querySelectorAll("tp-screen, tp-save-image")).toHaveLength(
			0,
		);
		expect(
			element.querySelectorAll("[data-converter-format] [data-save]"),
		).toHaveLength(0);
		expect(element.querySelectorAll("tp-dropdown [data-save]")).toHaveLength(5);
	});

	it("round-trips native LaTeX headings, bold and lists", async () => {
		const source = htmlToMarkup(
			"<h1>Workshop</h1><p><strong>Practical</strong></p><ul><li>Compare</li></ul>",
			"latex",
		);
		const html = await markupToHtml(source, "latex", document.baseURI);
		expect(html).toContain("<strong>Practical</strong>");
		expect(html).toContain("Compare");
		expect(html).toContain("Workshop");
	});
});
