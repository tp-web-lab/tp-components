/** @module components/prolog */
import { type TpComponentStyle, TpRenderable } from "../base/base.js";
import "../toolbar/toolbar.js";
import "../divider/divider.js";
import "../icon/icon.js";
import "../icon-button/icon-button.js";
import "../color/color.js";
import "../theme/theme.js";
import "../fullscreen/fullscreen.js";
import "../textfield/textfield.js";
import "../dropdown/dropdown.js";
import "../menu/menu.js";
/**
 * The custom `<tp-prolog>` element provides an interactive Prolog interpreter.
 *
 * @summary Provides an interactive Prolog interpreter.
 * @tagname tp-prolog
 * @accessibility The Prolog query field supports keyboard submission and history navigation without leaving the field.
 * @accessibilityresponsibility Provide a sample query and describe the expected output in text.
 * @cssprop [--tp-prolog-query-rows=1] Initial number of visible rows in a multiline query.
 * @cssprop [--tp-prolog-check-icon-size=1em] Size of the library selection checkmark.
 * @cssprop [--tp-prolog-language-icon-size=1.5em] Size of the language icon in the toolbar.
 * @cssprop [--tp-prolog-trace-drawer-width=75%] Width of the trace drawer.
 * @keyboard {Shift+Enter} Reload changed source, then execute the current query from its input field.
 * @attr {number} inference-limit = 1000000 - Maximum inference count per query answer.
 * @attr {string} preload = "" - Space-separated Prolog sources consulted before the editable program on session creation.
 * @attr {string} src = "" - External Prolog source file; takes precedence over value and the inline script. Changes take effect on Reset.
 * @attr {boolean} tracer = false - Enables recording the current program and query in a drawer initially 75% wide.
 * @attr {string} query = "" - Initial query shown in the prompt and restored by Reset.
 * @attr {string} value = "" - Prolog program consulted when the interpreter starts or resets; takes precedence over an inline script.
 * @attr {string} filename = "program.pl" - Filename displayed in the toolbar and source editor; defaults to the src basename or the inline script filename when provided.
 * @keyboard {Enter} Reload changed source and submit the query, or accept the current solution when the prompt is empty.
 * @keyboard {ArrowUp / ArrowDown} Recalls previous queries.
 * @keyboard {Escape} Stops requesting further solutions.
 * @attr {"default" | "lite" | "simple"} mode = "default" - Presentation mode: default and lite show the normal interface; simple opens the editor and hides the header and welcome information while retaining all query actions.
 * @example
 * <tp-prolog>
 *   <script type="tp/prolog">
 *     color(red).
 *     color(green).
 *     color(blue).
 *   </script>
 * </tp-prolog>
 */
export declare class TpProlog extends TpRenderable {
    protected static readonly componentStyle: TpComponentStyle;
    private readonly traceController;
    /** Shows the optional trace command. */
    get tracer(): boolean;
    set tracer(value: boolean);
    /** Records the current program and query in a drawer initially 75% wide. */
    openTrace(): Promise<void>;
    protected disconnectedCallback(): void;
    private engine?;
    private editor?;
    private editedSource?;
    private loadedSource?;
    private fileSource?;
    private loading?;
    private output?;
    private lastAnswer?;
    private loadedLibraries;
    private input?;
    private panel?;
    private busy;
    private modePending;
    private pending;
    private draining;
    private stopRequested;
    private history;
    private historyIndex;
    private draft;
    /** Recalls the preceding command, saving the unfinished prompt on first use. */
    previousHistoryEntry(): void;
    /** Recalls the following command, restoring the unfinished prompt after the last entry. */
    nextHistoryEntry(): void;
    private moveInHistory;
    private generation;
    /** Program consulted at startup; changes take effect on reset. */
    get value(): string;
    set value(value: string);
    /** External Prolog file, resolved relative to the containing document. */
    /** Returns the current program, including unsaved editor changes. */
    getSource(): Promise<string>;
    get src(): string;
    set src(value: string);
    private readSource;
    /** Filename displayed in the toolbar and source editor. */
    get filename(): string;
    set filename(value: string);
    /** Initial prompt query, restored by Reset. */
    get query(): string;
    set query(value: string);
    /** Presentation mode; lite retains the default interpreter interface. */
    get mode(): "default" | "lite" | "simple";
    set mode(value: "default" | "lite" | "simple");
    protected render(): void;
    static get observedAttributes(): string[];
    protected attributeChangedCallback(name: string): void;
    private updateFilename;
    protected connectedCallback(): void;
    private writeGreeting;
    private keydown;
    private write;
    private writeAnswerMarker;
    private updateLibraries;
    private syncLibraries;
    /** Loads a supported SWI-Prolog library, as from the libraries dropdown. */
    loadLibrary(name: string): Promise<void>;
    private controls;
    private runtime;
    private closeQuery;
    private advance;
    private perform;
    /** Shows or hides the editable Prolog source without changing the running session. */
    toggleSource(): Promise<void>;
    /** Applies the editor source in a fresh session; Reset restores the authored program. */
    applySource(): Promise<void>;
    /** Reloads changed source, then executes a query and displays its first answer. */
    run(source?: string, reload?: boolean): Promise<void>;
    private runQuery;
    /** Requests the next answer without recomputing earlier solutions. */
    next(): Promise<void>;
    /** Displays remaining answers when the prompt is unchanged or empty; otherwise executes the entered query. */
    all(): Promise<void>;
    /** Accepts the current answer and closes its remaining choice points. */
    accept(): Promise<void>;
    /** Clears the transcript while retaining the program and query history. */
    clear(): void;
    /** Discards session changes and reloads the initial program in a fresh interpreter. */
    reset(): Promise<void>;
}
declare global {
    interface HTMLElementTagNameMap {
        "tp-prolog": TpProlog;
    }
}
