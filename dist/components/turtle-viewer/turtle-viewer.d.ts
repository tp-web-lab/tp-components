/**
 * @module components/turtle-viewer
 * @summary Editable Turtle programs with a drawing preview.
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
 * @tp-dependency tp-toolbar
 * @summary Sticky toolbar with start / center / end sections,
 */
/**
 * @tp-dependency tp-turtle
 * @summary Turtle DSL rendering component.
 */
import { TpMarkupViewer } from "../markup-viewer/markup-viewer.js";
import "../turtle/turtle.js";
type Output = "render" | "html";
/**
 * The custom `<tp-turtle-viewer>` element lets you edit Turtle programs and preview their drawings.
 *
 * @summary Lets you edit Turtle programs and preview their drawings.
 * @tagname tp-turtle-viewer
 * @accessibility Provides a source editor so the drawing instructions can be read independently of the rendered picture.
 * @accessibilityresponsibility Describe the resulting drawing and its relevant spatial features.
 * @cssprop [--tp-turtle-viewer-language-icon-size=1.5em] Size of the viewer icon.
 * @cssprop [--tp-turtle-viewer-panel-gap=0] Space between the editor and drawing.
 * @cssprop [--tp-turtle-viewer-panel-threshold=60rem] Width below which panels stack.
 * @attr {string} src = "" - Comma-separated URLs of Turtle programs.
 * @attr {string} value = "" - Initial Turtle program.
 * @attr {boolean} lite = false - Use compact controls.
 * @attr {"default" | "lite" | "simple"} mode = "default" - Viewer presentation.
 * @attr {boolean} show-code = false - Open the source editor on load.
 * @attr {number} width = 900 - Drawing width in SVG units.
 * @attr {number} height = 420 - Drawing height in SVG units.
 * @attr {string} background = "transparent" - Drawing background color.
 * @attr {string} label = "" - Drawing caption.
 * @attr {string} replay-label = "Replay" - Replay button label.
 * @attr {string} save-label = "Save image" - Image export menu label.
 * @attr {string} download-name = "" - Base filename for image downloads.
 * @keyboard {Shift+Enter} Run the current Turtle program.
 * @example
 * <tp-turtle-viewer show-code value="repeat(3) {&#10;  forward 100&#10;  right 120&#10;}"></tp-turtle-viewer>
 */
export declare class TpTurtleViewer extends TpMarkupViewer<Output> {
    protected readonly sourceLanguage = "tp-turtle";
    protected readonly viewerClassName = "tp-turtle-viewer";
    protected readonly outputModes: readonly [{
        readonly value: "render";
        readonly label: "Drawing";
    }, {
        readonly value: "html";
        readonly label: "Generated HTML";
    }];
    private preview?;
    static get observedAttributes(): string[];
    /** Initial program. Use getValue() for the current editor contents. */
    get value(): string;
    set value(source: string);
    protected attributeChangedCallback(name: string): void;
    protected readInlineSource(): {
        label: string;
        source: string;
        context: undefined;
    };
    protected loadExamples(): Promise<import("../markup-viewer/markup-viewer.js").MarkupViewerExample<undefined>[]>;
    protected createExternalContext(): undefined;
    protected disposeViewer(): void;
    protected renderOutput(source: string, mode: Output, container: HTMLElement): Promise<void>;
}
declare global {
    interface HTMLElementTagNameMap {
        "tp-turtle-viewer": TpTurtleViewer;
    }
}
export {};
