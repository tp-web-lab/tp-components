/** @module components/typescript */
import { TpTraceableInterpreter } from "../interpreter/traceable-interpreter.js";
/**
 * The custom `<tp-typescript>` element provides an interactive TypeScript interpreter.
 *
 * @summary Provides an interactive TypeScript interpreter.
 * @tagname tp-typescript
 * @accessibility The TypeScript query field supports keyboard submission and history navigation without leaving the field.
 * @accessibilityresponsibility Provide a sample query and describe the expected output in text.
 * @cssprop [--tp-typescript-query-rows=1] Initial number of visible rows in a multiline query.
 * @cssprop [--tp-typescript-language-icon-size=1.5em] Size of the language icon in the toolbar.
 * @cssprop [--tp-typescript-trace-drawer-width=75%] Width of the trace drawer.
 * @keyboard {Shift+Enter} Reload changed source, then execute the current query from its input field.
 * @attr {boolean} tracer = false - Enables tracing the current source and query in a drawer initially 75% wide.
 * @attr {string} src = "" - External TypeScript source; takes precedence over value and an inline script.
 * @attr {string} value = "" - Initial program, evaluated when the session starts or resets.
 * @attr {string} query = "" - Initial command, restored by Reset.
 * @attr {string} filename = "program.ts" - Source filename displayed in the toolbar and editor.
 * @keyboard {Enter} Reload changed source, then execute the current query from its input field.
 * @keyboard {ArrowUp / ArrowDown} Recalls previous commands.
 * @attr {"default" | "lite" | "simple"} mode = "default" - Presentation mode: default and lite show the normal interface; simple opens the editor and hides the header, welcome information and query action buttons.
 * @example
 * <tp-typescript query="square(7)">
 *   <script type="tp/typescript">
 *     function square(x: number): number {
 *       return x * x;
 *     }
 *   </script>
 * </tp-typescript>
 */
export declare class TpTypescript extends TpTraceableInterpreter {
    protected readonly language = "typescript";
    protected readonly languageName = "TypeScript";
    protected readonly extension = "ts";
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
        "tp-typescript": TpTypescript;
    }
}
