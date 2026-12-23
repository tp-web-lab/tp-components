/**
 * @module components/markdown-viewer
 * @summary Interactive Markdown viewer with editable source and parser outputs.
 */
import type { MarkupViewerExample, MarkupViewerMode } from "../markup-viewer/markup-viewer.js";
import { TpMarkupViewer } from "../markup-viewer/markup-viewer.js";
import "../object-tree/object-tree.js";
/** Supported Markdown output views. */
type MdViewerMode = "render" | "html" | "ast";
/** Extracts fenced `example` blocks from Markdown source. */
export declare function extractFencedExamples(source: string): MarkupViewerExample[];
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
export declare class TpMarkdownViewer extends TpMarkupViewer<MdViewerMode> {
    protected readonly sourceLanguage = "markdown";
    protected readonly outputModes: readonly MarkupViewerMode<MdViewerMode>[];
    protected readonly viewerClassName = "tp-markdown-viewer";
    protected readInlineSource(): MarkupViewerExample;
    protected extractExamples(example: MarkupViewerExample): MarkupViewerExample[];
    protected createExternalContext(_url: URL): undefined;
    protected renderOutput(source: string, mode: MdViewerMode, container: HTMLElement): Promise<void>;
}
export {};
