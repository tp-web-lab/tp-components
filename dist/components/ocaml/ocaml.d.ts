/** @module components/ocaml */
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
 * @credit es-module-lexer https://github.com/guybedford/es-module-lexer
 * @summary ECMAScript module import analysis.
 */
/**
 * @credit Alcotest https://github.com/mirage/alcotest
 * @summary Typed OCaml tests, compiled for the browser and loaded on demand.
 */
/**
 * @credit Lit https://lit.dev/
 * @summary Web-component examples and import maps.
 */
/**
 * @credit Js_of_ocaml https://ocsigen.org/js_of_ocaml/
 * @summary OCaml toplevel compiled to JavaScript, including the standard library and browser bindings.
 */
import { TpTraceableInterpreter } from "../interpreter/traceable-interpreter.js";
/**
 * The custom `<tp-ocaml>` element provides an interactive OCaml interpreter.
 *
 * @summary Provides an interactive OCaml interpreter.
 * @tagname tp-ocaml
 * @accessibility The OCaml query field supports keyboard submission and history navigation without leaving the field.
 * @accessibilityresponsibility Provide a sample query and describe the expected output in text.
 * @cssprop [--tp-ocaml-query-rows=1] Initial number of visible rows in a multiline query.
 * @cssprop [--tp-ocaml-language-icon-size=1.5em] Size of the language icon in the toolbar.
 * @cssprop [--tp-ocaml-trace-drawer-width=75%] Width of the trace drawer.
 * @keyboard {Shift+Enter} Reload changed source, then execute the current query from its input field.
 * @attr {boolean} tracer = false - Enables tracing the current source and query in a drawer initially 75% wide.
 * @attr {string} src = "" - External OCaml source; takes precedence over value and an inline script.
 * @attr {string} value = "" - Initial program, evaluated when the session starts or resets.
 * @attr {string} query = "" - Initial command, restored by Reset.
 * @attr {string} filename = "program.ml" - Source filename displayed in the toolbar and editor.
 * @keyboard {Enter} Reload changed source, then execute the current query from its input field.
 * @keyboard {ArrowUp / ArrowDown} Recalls previous commands.
 * @attr {"default" | "lite" | "simple"} mode = "default" - Presentation mode: default and lite show the normal interface; simple opens the editor and hides the header, welcome information and query action buttons.
 * @example
 * <tp-ocaml query="square 7;;">
 *   <script type="tp/ocaml">
 *     let square x = x * x;;
 *   </script>
 * </tp-ocaml>
 */
export declare class TpOCaml extends TpTraceableInterpreter {
    protected readonly language = "ocaml";
    protected readonly languageName = "OCaml";
    protected readonly extension = "ml";
    protected loadTracer(): Promise<void>;
    protected composeTraceSource(source: string, query: string): string;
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
    protected createEngine(write: (text: string) => void, host?: HTMLElement): Promise<{
        execute: (code: string) => Promise<string>;
        description: string;
        set(name: string, value: unknown): void;
        file(name: string, content: string): void;
        bind(scope: Window, output: (text: string) => void): void;
        dispose(): void;
    }>;
}
declare global {
    interface HTMLElementTagNameMap {
        "tp-ocaml": TpOCaml;
    }
}
