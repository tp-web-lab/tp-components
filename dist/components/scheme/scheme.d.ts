/** @module components/scheme */
/**
 * @tp-dependency tp-base
 * @summary Shared base class for tp-* components.
 */
/**
 * @tp-dependency tp-color
 * @summary Brand color preset controller scoped to the containing element.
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
 * @tp-dependency tp-textfield
 * @summary Single-line and automatically growing multiline text field.
 */
/**
 * @tp-dependency tp-theme
 * @summary Parent-scoped light/dark/auto theme controller with embedded UI.
 */
/**
 * @tp-dependency tp-toolbar
 * @summary Sticky toolbar with start / center / end sections,
 */
/**
 * @credit tp-utilities https://www.npmjs.com/package/@tp/tp-utilities
 * @summary Shared parsers, games and rendering utilities.
 */
/**
 * @credit LIPS https://lips.js.org/
 * @summary Scheme execution in JavaScript with its standard library.
 */
import { TpTraceableInterpreter } from "../interpreter/traceable-interpreter.js";
/**
 * The custom `<tp-scheme>` element provides an interactive Scheme interpreter.
 *
 * @summary Provides an interactive Scheme interpreter.
 * @tagname tp-scheme
 * @accessibility The Scheme query field supports keyboard submission and history navigation without leaving the field.
 * @accessibilityresponsibility Provide a sample query and describe the expected output in text.
 * @cssprop [--tp-scheme-query-rows=1] Initial number of visible rows in a multiline query.
 * @cssprop [--tp-scheme-language-icon-size=1.5em] Size of the language icon in the toolbar.
 * @cssprop [--tp-scheme-trace-drawer-width=75%] Width of the trace drawer.
 * @keyboard {Shift+Enter} Reload changed source, then execute the current query from its input field.
 * @attr {boolean} tracer = false - Enables tracing the current source and query in a drawer initially 75% wide.
 * @attr {string} src = "" - External Scheme source; takes precedence over value and an inline script.
 * @attr {string} value = "" - Initial program, evaluated when the session starts or resets.
 * @attr {string} query = "" - Initial command, restored by Reset.
 * @attr {string} filename = "program.scm" - Source filename displayed in the toolbar and editor.
 * @keyboard {Enter} Reload changed source, then execute the current query from its input field.
 * @keyboard {ArrowUp / ArrowDown} Recalls previous commands.
 * @attr {"default" | "lite" | "simple"} mode = "default" - Presentation mode: default and lite show the normal interface; simple opens the editor and hides the header, welcome information and query action buttons.
 * @example
 * <tp-scheme query="(square 7)">
 *   <script type="tp/scheme">
 *     (define (square x)
 *       (* x x))
 *   </script>
 * </tp-scheme>
 */
export declare class TpScheme extends TpTraceableInterpreter {
    protected readonly language = "scheme";
    protected readonly languageName = "Scheme";
    protected readonly extension = "scm";
    protected loadTracer(): Promise<void>;
    /** Opens the trace drawer when tracer is enabled. */
    openTrace(): Promise<void>;
    /** Executes a command, or the current prompt when omitted. */
    run(code?: string): Promise<void>;
    /** Clears output while preserving variables and history. */
    clear(): void;
    /** Restores the original source and command in a fresh session. */
    reset(): Promise<void>;
    /** Shows or hides the editable source. */
    toggleSource(): Promise<void>;
    /** Starts a fresh session with the edited source. */
    applySource(): Promise<void>;
    protected get eagerEngine(): boolean;
    protected get engineDescription(): string;
    protected createEngine(write: (text: string) => void, host?: HTMLElement): Promise<import("./scheme-runtime.js").SchemeSession>;
}
declare global {
    interface HTMLElementTagNameMap {
        "tp-scheme": TpScheme;
    }
}
