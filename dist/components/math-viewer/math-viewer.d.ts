/**
 * @module components/math-viewer
 * @summary Editable mathematical expressions with a formula preview.
 */
/**
 * @tp-dependency tp-base
 * @summary Shared base class for tp-* components.
 */
/**
 * @tp-dependency tp-button
 * @summary Button component that supports native button and link rendering.
 */
/**
 * @tp-dependency tp-divider
 * @summary Visual separator for menus, dropdowns, toolbars, and layouts.
 */
/**
 * @tp-dependency tp-drawer
 * @summary Drawer overlay component.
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
 * @tp-dependency tp-math
 * @summary Displays mathematical expressions as inline formulas or separate equations.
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
import "../button/button.js";
import { type MarkupViewerExample, TpMarkupViewer } from "../markup-viewer/markup-viewer.js";
import { type TpMathMode } from "../math/math.js";
/**
 * The custom `<tp-math-viewer>` element displays editable LaTeX or AsciiMath source alongside its typeset formula.
 *
 * @summary Displays editable LaTeX or AsciiMath source alongside its typeset formula.
 * @tagname tp-math-viewer
 * @accessibility The formula has an accessible name and the editor and run command are keyboard accessible.
 * @accessibilityresponsibility Provide a readable label for complex mathematical expressions.
 * @cssprop [--tp-math-viewer-language-icon-size=1.5em] Size of the language icon in the toolbar.
 * @cssprop [--tp-math-viewer-language-help-width=min(34rem, 100vw)] Width of the math cheat sheet.
 * @cssprop [--tp-math-viewer-panel-gap=0] Space between the two panels.
 * @cssprop [--tp-math-viewer-panel-threshold=60rem] Width below which the panels stack.
 * @attr {string} value = "" - Initial expression without math delimiters.
 * @attr {string} src = "" - Comma-separated URLs of expression files.
 * @attr {"latexmath" | "asciimath"} notation = "latexmath" - Mathematical input notation.
 * @attr {boolean} displaystyle = false - Centers the formula in display style.
 * @attr {string} label = "" - Accessible description of the formula.
 * @attr {boolean} readonly = false - Prevents source edits while keeping the viewer controls available.
 * @attr {boolean} show-code = false - Initially display the editor alongside the formula.
 * @attr {boolean} lite = false - Compact single-example viewer.
 * @attr {"default" | "lite" | "simple"} mode = "default" - Viewer presentation.
 * @event tp-math-viewer-notation-change Emitted when toggleNotation switches input syntax. Cancel to supply a matching expression instead of running the current source.
 * @eventdetail tp-math-viewer-notation-change { notation: TpMathMode; previousNotation: TpMathMode; source: string }
 * @keyboard {Shift+Enter} Run the current source.
 * @see tp-math - Display a formula without a source editor.
 * @see tp-mathfield - Enter mathematics with a visual formula editor.
 * @see tp-latex-viewer - Edit a complete LaTeX document.
 * @example
 * <tp-math-viewer show-code displaystyle><script type="tp/math">\frac{1}{2}+\frac{1}{3}=\frac{5}{6}</script></tp-math-viewer>
 */
export declare class TpMathViewer extends TpMarkupViewer<"render"> {
    protected readonly viewerClassName = "tp-math-viewer";
    protected readonly outputModes: readonly [{
        readonly value: "render";
        readonly label: "Formula";
    }];
    protected get sourceLanguage(): string;
    protected get sourceLabel(): string;
    static get observedAttributes(): string[];
    /** Initial expression, independent of unsaved edits. */
    get value(): string;
    set value(value: string);
    /** Notation passed to the formula renderer independently of the viewer mode. */
    get notation(): TpMathMode;
    set notation(value: TpMathMode);
    /** Switch between LaTeXMath and AsciiMath and render the current expression. */
    toggleNotation(): Promise<void>;
    /** Open the LaTeXMath and AsciiMath reference alongside the editor. */
    showLanguageHelp(): void;
    protected configureControls(controls: HTMLElement): void;
    private syncNotationButton;
    /** Whether the formula uses display style. */
    get displaystyle(): boolean;
    set displaystyle(value: boolean);
    /** Accessible description of the rendered formula. */
    get label(): string;
    set label(value: string);
    protected attributeChangedCallback(name: string): void;
    protected get initialValue(): string | null;
    protected readInlineSource(): MarkupViewerExample;
    protected createExternalContext(): undefined;
    protected resolveIncludes(source: string): Promise<string>;
    private configure;
    protected renderOutput(source: string, _mode: "render", container: HTMLElement): Promise<void>;
}
declare global {
    interface HTMLElementTagNameMap {
        "tp-math-viewer": TpMathViewer;
    }
}
