/**
 * @module components/asciidoc-viewer
 * @summary Interactive AsciiDoc viewer with editable source and parser outputs.
 */
import type { MarkupViewerExample, MarkupViewerMode } from "../markup-viewer/markup-viewer.js";
import { TpMarkupViewer } from "../markup-viewer/markup-viewer.js";
import "../object-tree/object-tree.js";
/** Supported AsciiDoc output views. */
type AdocViewerMode = "render" | "html" | "ast";
/** Extracts consecutive titled AsciiDoc example blocks. */
export declare function extractTitledExamples(source: string): MarkupViewerExample[];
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
export declare class TpAsciidocViewer extends TpMarkupViewer<AdocViewerMode, URL | undefined> {
    protected readonly sourceLanguage = "asciidoc";
    protected readonly outputModes: readonly MarkupViewerMode<AdocViewerMode>[];
    protected readonly viewerClassName = "tp-asciidoc-viewer";
    protected readInlineSource(): MarkupViewerExample<URL | undefined>;
    protected extractExamples(example: MarkupViewerExample<URL | undefined>): MarkupViewerExample<URL | undefined>[];
    protected createExternalContext(url: URL): URL;
    protected renderOutput(source: string, mode: AdocViewerMode, container: HTMLElement, context: URL | undefined): Promise<void>;
}
export {};
