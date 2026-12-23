/**
 * @module components/restructuredtext-viewer
 * @summary Interactive reStructuredText viewer with editable source and parser outputs.
 */
import type { MarkupViewerExample, MarkupViewerMode } from "../markup-viewer/markup-viewer.js";
import { TpMarkupViewer } from "../markup-viewer/markup-viewer.js";
import "../object-tree/object-tree.js";
/** Supported reStructuredText output views. */
type RstViewerMode = "render" | "html" | "ast";
type RstViewerExample = MarkupViewerExample<URL>;
/**
 * The custom `<tp-restructuredtext-viewer>` element provides an interactive reStructuredText viewer with editable source and parser outputs.
 *
 * Consecutive examples can be declared with `.. example:: Label` blocks.
 *
 * @summary Provides an interactive reStructuredText viewer with editable source and parser outputs.
 * @tagname tp-restructuredtext-viewer
 * @cssprop [--tp-restructuredtext-viewer-language-icon-size=1.5em] Size of the language icon in the viewer toolbar.
 * @cssprop [--tp-restructuredtext-viewer-panel-gap=0] Space between viewer panels.
 * @cssprop [--tp-restructuredtext-viewer-panel-threshold=60rem] Width below which viewer panels stack.
 * @attr {boolean} readonly = false - Prevents source edits while keeping the viewer controls available.
 * @attr {boolean} lite = false - Uses the compact single-example viewer with rendered HTML output.
 * @attr {boolean} doctest = false - Runs standard Python doctest blocks in rendered output.
 * @attr {string} src = "" - Comma-separated URLs of external reStructuredText example files.
 * @keyboard {Shift+Enter} Run the current source.
 * @attr {"default" | "lite" | "simple"} mode = "default" - Viewer presentation: full controls, compact controls, or only source editor and rendered output.
 * @example
 * <tp-restructuredtext-viewer>
 *         <script type="tp/restructuredtext">
 *           Live reStructuredText
 *           =====================
 *
 *           Edit this source and select **Run**.
 *
 *           * First item
 *           * Second item
 *         </script>
 *       </tp-restructuredtext-viewer>
 */
export declare class TpRestructuredTextViewer extends TpMarkupViewer<RstViewerMode, URL> {
    static get observedAttributes(): string[];
    protected readonly sourceLanguage = "restructuredtext";
    protected readonly outputModes: readonly MarkupViewerMode<RstViewerMode>[];
    protected readonly viewerClassName = "tp-restructuredtext-viewer";
    /** Whether rendered standard Python doctest blocks are executed. */
    get doctest(): boolean;
    set doctest(value: boolean);
    protected readInlineSource(): RstViewerExample;
    protected extractExamples(example: RstViewerExample): RstViewerExample[];
    protected createExternalContext(url: URL): URL;
    protected renderOutput(source: string, mode: RstViewerMode, container: HTMLElement, context: URL): Promise<void>;
}
declare global {
    interface HTMLElementTagNameMap {
        "tp-restructuredtext-viewer": TpRestructuredTextViewer;
    }
}
export {};
