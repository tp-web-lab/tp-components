/** @module components/javascript */
import { TpTraceableInterpreter } from "../interpreter/traceable-interpreter.js";
/**
 * The custom `<tp-javascript>` element provides an interactive JavaScript interpreter.
 *
 * @summary Provides an interactive JavaScript interpreter.
 * @tagname tp-javascript
 * @accessibility The JavaScript query field supports keyboard submission and history navigation without leaving the field.
 * @accessibilityresponsibility Provide a sample query and describe the expected output in text.
 * @cssprop [--tp-javascript-query-rows=1] Initial number of visible rows in a multiline query.
 * @cssprop [--tp-javascript-language-icon-size=1.5em] Size of the language icon in the toolbar.
 * @cssprop [--tp-javascript-trace-drawer-width=75%] Width of the trace drawer.
 * @keyboard {Shift+Enter} Reload changed source, then execute the current query from its input field.
 * @attr {boolean} tracer = false - Enables tracing the current source and query in a drawer initially 75% wide.
 * @attr {string} src = "" - External JavaScript source; takes precedence over value and an inline script.
 * @attr {string} value = "" - Initial program, evaluated when the session starts or resets.
 * @attr {string} query = "" - Initial command, restored by Reset.
 * @attr {string} filename = "program.js" - Source filename displayed in the toolbar and editor.
 * @keyboard {Enter} Reload changed source, then execute the current query from its input field.
 * @keyboard {ArrowUp / ArrowDown} Recalls previous commands.
 * @attr {"default" | "lite" | "simple"} mode = "default" - Presentation mode: default and lite show the normal interface; simple opens the editor and hides the header, welcome information and query action buttons.
 * @example
 * <tp-javascript query="square(7)">
 *   <script type="tp/javascript">
 *     function square(x) {
 *       return x * x;
 *     }
 *   </script>
 * </tp-javascript>
 */
export declare class TpJavascript extends TpTraceableInterpreter {
    protected readonly language = "javascript";
    protected readonly languageName = "JavaScript";
    protected readonly extension = "js";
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
    protected get engineDescription(): string;
    protected createEngine(write: (text: string) => void, host?: HTMLElement): Promise<import("../interpreter/interpreter.js").InterpreterEngine>;
}
declare global {
    interface HTMLElementTagNameMap {
        "tp-javascript": TpJavascript;
    }
}
