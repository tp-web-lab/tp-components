/**
 * @module components/tikz-viewer
 * @summary Editable TikZ examples with an isolated drawing preview.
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
 * @tp-dependency tp-tikz
 * @summary Compiles TikZ drawings into SVG with Unicode text, colors and directional fading.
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
import { type MarkupViewerExample, TpMarkupViewer } from "../markup-viewer/markup-viewer.js";
import "../tikz/tikz.js";
/**
 * The custom `<tp-tikz-viewer>` element displays editable TikZ source alongside its drawing.
 *
 * @summary Displays editable TikZ source alongside its drawing.
 * @tagname tp-tikz-viewer
 * @accessibility The source editor and its run command are keyboard accessible.
 * @accessibilityresponsibility Give the drawing a descriptive label and explain its essential information nearby.
 * @cssprop [--tp-tikz-viewer-language-icon-size=1.5em] Size of the language icon in the viewer toolbar.
 * @cssprop [--tp-tikz-viewer-panel-gap=0] Space between viewer panels.
 * @cssprop [--tp-tikz-viewer-panel-threshold=60rem] Width below which viewer panels stack.
 * @attr {boolean} readonly = false - Prevents source edits while keeping the viewer controls available.
 * @attr {string} src = "" - Comma-separated URLs of TikZ example files.
 * @attr {string} value = "" - Initial TikZ source.
 * @attr {string} label = "TikZ drawing" - Accessible drawing title.
 * @attr {string} libraries = "" - Comma-separated TikZ library names.
 * @attr {number} scale = "1" - Positive display scale of the drawing.
 * @attr {boolean} show-code = false - Initially display the editable source beside the drawing.
 * @attr {boolean} lite = false - Compact single-example viewer.
 * @attr {"default" | "lite" | "simple"} mode = "default" - Viewer presentation.
 * @keyboard {Shift+Enter} Run the current source.
 * @see tp-tikz - Render a drawing without an editor.
 * @see tp-latex-viewer - Edit a complete LaTeX document.
 * @example
 * <tp-tikz-viewer><script type="tp/tikz">\draw[blue,thick] (0,0) -- (3,0) -- (1,2) -- cycle;</script></tp-tikz-viewer>
 */
export declare class TpTikzViewer extends TpMarkupViewer<"render"> {
    protected readonly sourceLanguage = "stex";
    protected get sourceLabel(): string;
    protected readonly viewerClassName = "tp-tikz-viewer";
    protected readonly outputModes: readonly [{
        readonly value: "render";
        readonly label: "Drawing";
    }];
    static get observedAttributes(): string[];
    get value(): string;
    set value(value: string);
    get libraries(): string;
    set libraries(value: string);
    get label(): string;
    set label(value: string);
    get scale(): number;
    set scale(value: number);
    protected attributeChangedCallback(name: string): void;
    protected get initialValue(): string | null;
    protected readInlineSource(): MarkupViewerExample;
    protected extractExamples(example: MarkupViewerExample): MarkupViewerExample[];
    protected createExternalContext(): undefined;
    protected resolveIncludes(source: string): Promise<string>;
    protected renderOutput(source: string, _mode: "render", container: HTMLElement): Promise<void>;
}
declare global {
    interface HTMLElementTagNameMap {
        "tp-tikz-viewer": TpTikzViewer;
    }
}
