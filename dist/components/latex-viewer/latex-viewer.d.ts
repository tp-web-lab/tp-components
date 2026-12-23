/**
 * @module components/latex-viewer
 * @summary Editable LaTeX documents with rendered HTML and generated source views.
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
 * @tp-dependency tp-switcher
 * @summary Switches between horizontal and vertical layouts based on available space.
 */
/**
 * @tp-dependency tp-toolbar
 * @summary Sticky toolbar with start / center / end sections,
 */
/**
 * @credit tp-latex https://www.npmjs.com/package/@tp/tp-latex
 * @summary LaTeX.js conversion and patched TikZJax assets.
 */
/**
 * @credit tp-utilities https://www.npmjs.com/package/@tp/tp-utilities
 * @summary Shared parsers, games and rendering utilities.
 */
/**
 * @credit highlight.js https://highlightjs.org/
 * @summary Source-code syntax highlighting.
 */
import { extractLatexExamples } from "@tp/tp-latex";
import { type MarkupViewerExample, type MarkupViewerMode, TpMarkupViewer } from "../markup-viewer/markup-viewer.js";
type LatexMode = "render" | "html";
export { extractLatexExamples };
/**
 * The custom `<tp-latex-viewer>` element presents editable LaTeX examples with rendered and generated HTML views.
 *
 * @summary Presents editable LaTeX examples with rendered and generated HTML views.
 * @tagname tp-latex-viewer
 * @accessibility The source editor provides keyboard access to the LaTeX input and the command to render it.
 * @accessibilityresponsibility Include text alternatives for non-text content in the rendered document.
 * @cssprop [--tp-latex-viewer-language-icon-size=1.5em] Size of the language icon in the viewer toolbar.
 * @cssprop [--tp-latex-viewer-panel-gap=0] Space between viewer panels.
 * @cssprop [--tp-latex-viewer-panel-threshold=60rem] Width below which viewer panels stack.
 * @attr {boolean} readonly = false - Prevents source edits while keeping the viewer controls available.
 * @attr {string} src = "" - Comma-separated URLs of LaTeX example files.
 * @attr {boolean} allow-script = false - Executes scripts in the generated HTML preview.
 * @attr {boolean} lite = false - Compact viewer with rendered output.
 * @see tp-latex-playground - Edit file-based LaTeX projects with a console.
 * @see tp-latex - Render LaTeX directly in a page.
 * @keyboard {Shift+Enter} Run the current source.
 * @attr {"default" | "lite" | "simple"} mode = "default" - Viewer presentation: full controls, compact controls, or only source editor and rendered output.
 * @example
 * <tp-latex-viewer><script type="tp/latex">\section{Hello}A formula $x^2$.</script></tp-latex-viewer>
 */
export declare class TpLatexViewer extends TpMarkupViewer<LatexMode, string | undefined> {
    static get observedAttributes(): string[];
    protected readonly sourceLanguage = "stex";
    protected readonly viewerClassName = "tp-latex-viewer";
    protected readonly outputModes: readonly MarkupViewerMode<LatexMode>[];
    protected readInlineSource(): MarkupViewerExample<string | undefined>;
    protected extractExamples(example: MarkupViewerExample<string | undefined>): MarkupViewerExample<string | undefined>[];
    protected createExternalContext(url: URL): string;
    protected renderOutput(source: string, mode: LatexMode, container: HTMLElement, context: string | undefined): Promise<void>;
}
declare global {
    interface HTMLElementTagNameMap {
        "tp-latex-viewer": TpLatexViewer;
    }
}
