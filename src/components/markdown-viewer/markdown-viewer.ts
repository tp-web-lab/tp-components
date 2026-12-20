/**
 * @module components/markdown-viewer
 * @summary Interactive Markdown viewer with editable source and parser outputs.
 */

// tp-docgen:dependencies:start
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
 * @tp-dependency tp-markdown
 * @summary Markdown rendering component.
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

import { dedent } from "../../utilities/code.js";
import { componentScriptSelector } from "../../utilities/component-script.js";
import { formatHtmlForDisplay } from "../../utilities/html-code.js";
import {
	getComponentSourceBaseUrl,
	resolveComponentSourceUrl,
} from "../../utilities/source-url.js";
import type { TpCodeEditor } from "../code-editor/code-editor.js";
import { buildIframeDocument } from "../html-viewer/html-viewer.js";
import {
	parseMarkdownToTokens,
	renderMarkdownToHtml,
} from "../markdown/markdown.js";
import type {
	MarkupViewerExample,
	MarkupViewerMode,
} from "../markup-viewer/markup-viewer.js";
import { TpMarkupViewer } from "../markup-viewer/markup-viewer.js";
import type { TpObjectTree } from "../object-tree/object-tree.js";
import "../object-tree/object-tree.js";

/** Supported Markdown output views. */
type MdViewerMode = "render" | "html" | "ast";

const OUTPUT_MODES: readonly MarkupViewerMode<MdViewerMode>[] = [
	{ value: "render", label: "Rendered HTML" },
	{ value: "html", label: "HTML code" },
	{ value: "ast", label: "AST JSON" },
];

/** Extracts fenced `example` blocks from Markdown source. */
export function extractFencedExamples(source: string): MarkupViewerExample[] {
	const lines = source.split("\n");
	const examples: MarkupViewerExample[] = [];
	let index = 0;

	while (index < lines.length) {
		const open = (lines[index] ?? "").match(/^(`{3,}|~{3,})\s*(\S+)?\s*(.*)$/);
		if (open === null) {
			index += 1;
			continue;
		}

		const fence = open[1] ?? "```";
		const language = (open[2] ?? "").trim().toLowerCase();
		const args = open[3] ?? "";
		const labelMatch = args.match(
			/(?:^|[\s{])label\s*=\s*("[^"]*"|'[^']*'|[^\s}]+)/,
		);
		const label =
			labelMatch?.[1]?.replace(/^["']|["']$/g, "") ||
			`Example ${String(examples.length + 1)}`;

		index += 1;
		const content: string[] = [];
		while (index < lines.length && (lines[index] ?? "").trim() !== fence) {
			content.push(lines[index] ?? "");
			index += 1;
		}

		if (language === "example") {
			examples.push({ label, source: content.join("\n"), context: undefined });
		}
		index += 1;
	}

	return examples;
}

/**
 * The custom `<tp-markdown-viewer>` element provides an interactive Markdown viewer with editable source and parser outputs.
 *
 * @summary Provides an interactive Markdown viewer with editable source and parser outputs.
 * @tagname tp-markdown-viewer
 * @cssprop [--tp-markdown-viewer-language-icon-size=1.5em] Size of the language icon in the viewer toolbar.
 * @cssprop [--tp-markdown-viewer-panel-gap=0] Space between viewer panels.
 * @cssprop [--tp-markdown-viewer-panel-threshold=60rem] Width below which viewer panels stack.
 * @attr {boolean} readonly = false - Prevents source edits while keeping the viewer controls available.
 * @attr {boolean} lite = false - Uses the compact single-example viewer with rendered HTML output.
 * @attr {string} src = "" - Comma-separated URLs of external Markdown example files.
 * @keyboard {Shift+Enter} Run the current source.
 * @attr {"default" | "lite" | "simple"} mode = "default" - Viewer presentation: full controls, compact controls, or only source editor and rendered output.
 * @example
 * <tp-markdown-viewer>
 *       <script type="tp/markdown">
 *         # Live Markdown
 *
 *         Edit this source and select **Run**.
 *       </script>
 *     </tp-markdown-viewer>
 */
export class TpMarkdownViewer extends TpMarkupViewer<MdViewerMode> {
	protected readonly sourceLanguage = "markdown";
	protected readonly outputModes = OUTPUT_MODES;
	protected readonly viewerClassName = "tp-markdown-viewer";

	protected readInlineSource(): MarkupViewerExample {
		const script = this.querySelector(
			componentScriptSelector(this, "tp/markdown", "tp/markdown-viewer"),
		);
		if (script instanceof HTMLScriptElement && script.textContent !== null) {
			return {
				label: "Example",
				source: dedent(script.textContent),
				context: undefined,
			};
		}

		const template = this.querySelector(":scope > template");
		const source =
			template instanceof HTMLTemplateElement
				? template.innerHTML
				: (this.textContent ?? "");
		return { label: "Example", source: dedent(source), context: undefined };
	}

	protected override extractExamples(
		example: MarkupViewerExample,
	): MarkupViewerExample[] {
		const fenced = extractFencedExamples(example.source);
		return fenced.length > 0 ? fenced : [example];
	}

	protected createExternalContext(_url: URL): undefined {
		return undefined;
	}

	protected async renderOutput(
		source: string,
		mode: MdViewerMode,
		container: HTMLElement,
	): Promise<void> {
		const base = this.src
			? resolveComponentSourceUrl(this, this.src).href
			: getComponentSourceBaseUrl(this);
		if (mode === "render") {
			container.classList.add("tp-markdown-output");
			const iframe = document.createElement("iframe");
			iframe.title = "Markdown preview";
			let needsRuntimeRenderer =
				/^---[\s\S]*?^extensions:\s*[\s\S]*?^---/m.test(source) ||
				// Reference tooltips need their styles and runtime in the iframe.
				/\[[@%^][^\]\n]+\]/.test(source);
			const html = needsRuntimeRenderer
				? ""
				: await renderMarkdownToHtml(source, base);
			// Highlighting, native widgets and layout styles initialize in the preview frame.
			needsRuntimeRenderer ||=
				/\bdata-mathjax-(?:tex|asciimath)=|<pre\b[^>]*>\s*<code\b|\bdata-md-renderer=|\bdata-tabs\b|class="[^"]*\b(?:tp-md-mdviewer|tp-htmlviewer|tp-md-example|stack|cluster|switcher|sidebar|cover|center|grid|reel|card)\b/.test(
					html,
				);
			const renderedSource = needsRuntimeRenderer
				? `<tp-markdown><script type="tp/markdown">${source.replace(/<\/script/gi, "<\\/script")}</script></tp-markdown>`
				: html;
			iframe.srcdoc = buildIframeDocument(renderedSource, base);
			container.replaceChildren(iframe);
			return;
		}

		if (mode === "ast") {
			const tree = document.createElement("tp-object-tree") as TpObjectTree;
			tree.setValue(await parseMarkdownToTokens(source, base));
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
			formatHtmlForDisplay(await renderMarkdownToHtml(source, base)),
		);
		container.replaceChildren(editor);
		this.resyncEditorHeight(editor);
	}
}

if (!customElements.get("tp-markdown-viewer")) {
	customElements.define("tp-markdown-viewer", TpMarkdownViewer);
}
