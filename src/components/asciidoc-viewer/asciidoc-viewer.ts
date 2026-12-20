/**
 * @module components/asciidoc-viewer
 * @summary Interactive AsciiDoc viewer with editable source and parser outputs.
 */

// tp-docgen:dependencies:start
/**
 * @tp-dependency tp-asciidoc
 * @summary Semantic AsciiDoc rendering component.
 */
/**
 * @tp-dependency tp-base
 * @summary Shared base class for tp-* components.
 */
/**
 * @tp-dependency tp-divider
 * @summary Visual separator for menus, dropdowns, toolbars, and layouts.
 */
/**
 * @tp-dependency tp-fullscreen
 * @summary Fullscreen controller button.
 */
/**
 * @tp-dependency tp-html-viewer
 * @summary Interactive HTML viewer with editable source, live rendering, and DOM inspection.
 */
/**
 * @tp-dependency tp-icon
 * @summary SVG icon component with inline, URL, and registry sources.
 */
/**
 * @tp-dependency tp-icon-button
 * @summary Accessible icon button component.
 */
/**
 * @tp-dependency tp-object-tree
 * @summary Specialized tree for inspecting JavaScript values.
 */
/**
 * @tp-dependency tp-switcher
 * @summary Switches between horizontal and vertical layouts based on available space.
 */
/**
 * @tp-dependency tp-toolbar
 * @summary Sticky toolbar with start / center / end sections,
 */
/**
 * @credit tp-utilities https://www.npmjs.com/package/@tp/tp-utilities
 * @summary Shared parsers, games and rendering utilities.
 */
// tp-docgen:dependencies:end

import { componentScriptSelector } from "../../utilities/component-script.js";
import { formatHtmlForDisplay } from "../../utilities/html-code.js";
import { getComponentSourceBaseUrl } from "../../utilities/source-url.js";
import {
	dedentAsciidocSource,
	parseAsciidocToAst,
	renderAsciidocToHtml,
} from "../asciidoc/asciidoc.js";
import type { TpCodeEditor } from "../code-editor/code-editor.js";
import { buildIframeDocument } from "../html-viewer/html-viewer.js";
import type {
	MarkupViewerExample,
	MarkupViewerMode,
} from "../markup-viewer/markup-viewer.js";
import { TpMarkupViewer } from "../markup-viewer/markup-viewer.js";
import type { TpObjectTree } from "../object-tree/object-tree.js";
import "../object-tree/object-tree.js";

/** Supported AsciiDoc output views. */
type AdocViewerMode = "render" | "html" | "ast";

const OUTPUT_MODES: readonly MarkupViewerMode<AdocViewerMode>[] = [
	{ value: "render", label: "Rendered HTML" },
	{ value: "html", label: "HTML code" },
	{ value: "ast", label: "AST JSON" },
];

/** Extracts consecutive titled AsciiDoc example blocks. */
export function extractTitledExamples(source: string): MarkupViewerExample[] {
	const lines = source.split("\n");
	const examples: MarkupViewerExample[] = [];
	let index = 0;

	while (index < lines.length) {
		const title = (lines[index] ?? "").match(/^\.([^.]\S.*)$/)?.[1]?.trim();
		const delimiter = lines[index + 1]?.trim() ?? "";
		if (title === undefined || !/^={4,}$/.test(delimiter)) {
			index += 1;
			continue;
		}

		index += 2;
		const content: string[] = [];
		while (index < lines.length && (lines[index] ?? "").trim() !== delimiter) {
			content.push(lines[index] ?? "");
			index += 1;
		}

		if (index < lines.length) {
			examples.push({
				label: title,
				source: content.join("\n"),
				context: undefined,
			});
			index += 1;
		}
	}

	return examples;
}

/**
 * The custom `<tp-asciidoc-viewer>` element provides an interactive AsciiDoc viewer with editable source and parser outputs.
 *
 * @summary Provides an interactive AsciiDoc viewer with editable source and parser outputs.
 * @tagname tp-asciidoc-viewer
 * @cssprop [--tp-asciidoc-viewer-language-icon-size=1.5em] Size of the language icon in the viewer toolbar.
 * @cssprop [--tp-asciidoc-viewer-panel-gap=0] Space between viewer panels.
 * @cssprop [--tp-asciidoc-viewer-panel-threshold=60rem] Width below which viewer panels stack.
 * @attr {boolean} readonly = false - Prevents source edits while keeping the viewer controls available.
 * @attr {boolean} lite = false - Uses the compact single-example viewer with rendered HTML output.
 * @attr {string} src = "" - Comma-separated URLs of external AsciiDoc example files.
 * @keyboard {Shift+Enter} Run the current source.
 * @attr {"default" | "lite" | "simple"} mode = "default" - Viewer presentation: full controls, compact controls, or only source editor and rendered output.
 * @example
 * <tp-asciidoc-viewer>
 *         <script type="tp/asciidoc">
 *           = Live AsciiDoc
 *           :showtitle:
 *
 *           Edit this source and select *Run*.
 *         </script>
 *       </tp-asciidoc-viewer>
 */
export class TpAsciidocViewer extends TpMarkupViewer<
	AdocViewerMode,
	URL | undefined
> {
	protected readonly sourceLanguage = "asciidoc";
	protected readonly outputModes = OUTPUT_MODES;
	protected readonly viewerClassName = "tp-asciidoc-viewer";

	protected readInlineSource(): MarkupViewerExample<URL | undefined> {
		const script = this.querySelector(
			componentScriptSelector(this, "tp/asciidoc", "tp/asciidoc-viewer"),
		);
		if (script instanceof HTMLScriptElement && script.textContent !== null) {
			return {
				label: "Example",
				source: dedentAsciidocSource(script.textContent),
				context: undefined,
			};
		}

		const template = this.querySelector(":scope > template");
		const source =
			template instanceof HTMLTemplateElement
				? template.innerHTML
				: (this.textContent ?? "");
		return {
			label: "Example",
			source: dedentAsciidocSource(source),
			context: undefined,
		};
	}

	protected override extractExamples(
		example: MarkupViewerExample<URL | undefined>,
	): MarkupViewerExample<URL | undefined>[] {
		const titled = extractTitledExamples(example.source);
		return titled.length > 0
			? titled.map((item) => ({ ...item, context: example.context }))
			: [example];
	}

	protected createExternalContext(url: URL): URL {
		return url;
	}

	protected async renderOutput(
		source: string,
		mode: AdocViewerMode,
		container: HTMLElement,
		context: URL | undefined,
	): Promise<void> {
		const sourceUrl = context ?? new URL(getComponentSourceBaseUrl(this));
		if (mode === "render") {
			container.classList.add("tp-asciidoc-output");
			const iframe = document.createElement("iframe");
			iframe.title = "AsciiDoc preview";
			// The preview has its own custom element registry. Initialize nested
			// viewers there so their source and output panes are populated.
			const needsRuntimeRenderer =
				/(?:stem:|latexmath:|\[stem(?:,|\]))/i.test(source) ||
				/^\s*\[adocviewer(?:[,.%#\s]|\])/im.test(source);
			const renderedSource = needsRuntimeRenderer
				? `<tp-asciidoc><script type="tp/asciidoc">${source.replace(/<\/script/gi, "<\\/script")}</script></tp-asciidoc>`
				: await renderAsciidocToHtml(source, sourceUrl);
			iframe.srcdoc = buildIframeDocument(
				renderedSource,
				getComponentSourceBaseUrl(this),
			);
			container.replaceChildren(iframe);
			return;
		}

		if (mode === "ast") {
			const tree = document.createElement("tp-object-tree") as TpObjectTree;
			tree.setValue(await parseAsciidocToAst(source, sourceUrl));
			container.replaceChildren(tree);
			return;
		}

		await import("../code-editor/code-editor.js");
		const editor = document.createElement("tp-code-editor") as TpCodeEditor;
		editor.language = "html";
		editor.lineNumbers = false;
		editor.wordWrap = true;
		editor.readonly = true;
		editor.setValue(
			formatHtmlForDisplay(await renderAsciidocToHtml(source, sourceUrl)),
		);
		container.replaceChildren(editor);
		this.resyncEditorHeight(editor);
	}
}

if (!customElements.get("tp-asciidoc-viewer")) {
	customElements.define("tp-asciidoc-viewer", TpAsciidocViewer);
}
