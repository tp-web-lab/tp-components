/** @module components/lsystem-viewer */
/**
 * @tp-dependency tp-base
 * @summary Shared base class for tp-* components.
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
 * @tp-dependency tp-lsystem
 * @summary Renders L-system fractals and explores their successive rewriting iterations.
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
import { TpGraphicViewer } from "../markup-viewer/graphic-viewer.js";
import "../lsystem/lsystem.js";
/**
 * The custom `<tp-lsystem-viewer>` element lets you edit rewriting rules and preview L-system fractals.
 *
 * @summary Lets you edit rewriting rules and preview L-system fractals.
 * @tagname tp-lsystem-viewer
 * @accessibility The editable source provides a text alternative to the preview.
 * @accessibilityresponsibility Explain the significant features of the result in adjacent text.
 * @cssprop [--tp-lsystem-viewer-language-icon-size=1.5em] Toolbar icon size.
 * @cssprop [--tp-lsystem-viewer-language-help-width=min(34rem, 100vw)] Width of the L-system cheat sheet.
 * @cssprop [--tp-lsystem-viewer-panel-gap=0] Space between the editor and preview.
 * @cssprop [--tp-lsystem-viewer-panel-threshold=60rem] Width below which panels stack.
 * @attr {boolean} readonly = false - Prevents source edits while keeping the viewer controls available.
 * @attr {string} src = "" - Comma-separated URLs of source files.
 * @attr {string} value = "" - Initial source text.
 * @attr {boolean} lite = false - Use compact controls.
 * @attr {"default" | "lite" | "simple"} mode = "default" - Viewer presentation.
 * @attr {boolean} show-code = false - Open the source editor on load.
 * @attr {string} iterations = "" - Optional iteration override from 0 to 12; empty uses the source or preset value.
 * @attr {string} angle = "" - Optional turning-angle override in degrees; empty uses the definition.
 * @attr {string} step = "" - Optional positive drawing-step override; empty uses the definition.
 * @attr {number} interval = 1000 - Milliseconds between playback iterations, at least 100.
 * @attr {string} label = "L-system" - Visible caption and accessible SVG name.
 * @keyboard {Shift+Enter} Run the current source.
 * @example
 * <tp-lsystem-viewer show-code value="axiom: F&#10;iterations: 3&#10;angle: 60&#10;rule: F =&gt; F+F--F+F"></tp-lsystem-viewer>
 */
export declare class TpLsystemViewer extends TpGraphicViewer {
    protected readonly viewerClassName = "tp-lsystem-viewer";
    protected readonly rendererTag = "tp-lsystem";
    protected get sourceLabel(): string;
    protected configureControls(): void;
    /** Open the reference for L-system rules, drawing symbols and examples. */
    showLanguageHelp(): void;
    protected readonly options: string[];
    static get observedAttributes(): string[];
}
declare global {
    interface HTMLElementTagNameMap {
        "tp-lsystem-viewer": TpLsystemViewer;
    }
}
