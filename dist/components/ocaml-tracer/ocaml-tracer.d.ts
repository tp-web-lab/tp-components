/** @module components/ocaml-tracer */
import { type TpComponentStyle, TpRenderable } from "../base/base.js";
import "../toolbar/toolbar.js";
import "../code-editor/code-editor.js";
import "../icon-button/icon-button.js";
import "../divider/divider.js";
import "../icon/icon.js";
import "../color/color.js";
import "../theme/theme.js";
import "../fullscreen/fullscreen.js";
/**
 * The custom `<tp-ocaml-tracer>` element records and replays OCaml execution with variables, call frames and object references.
 *
 * @summary Records and replays OCaml execution with variables, call frames and object references.
 * @tagname tp-ocaml-tracer
 * @accessibility The OCaml trace controls can be focused and activated from the keyboard.
 * @accessibilityresponsibility Explain significant execution steps in text, including relationships represented by arrows.
 * @keyboard {Enter / Space} Activate the focused trace command.
 * @attr {string} src = "" - OCaml source URL; loaded without executing the program.
 * @attr {string} trace = "" - Complete JSON recording URL; takes precedence over src and inline source without executing OCaml.
 * @attr {string} filename = "" - Display filename override; defaults to the loaded source or trace basename, or program.ml.
 * @attr {string} query = "" - Optional query recorded after source initialization.
 * @attr {string} value = "" - OCaml source used when src and trace are absent.
 * @example
 * <tp-ocaml-tracer src="/docs/components/ocaml-tracer/examples/recursion.ml"></tp-ocaml-tracer>
 */
export declare class TpOCamlTracer extends TpRenderable {
    protected static readonly componentStyle: TpComponentStyle;
    private runtime?;
    private readonly source;
    static get observedAttributes(): string[];
    /** OCaml source URL. */
    get src(): string;
    set src(value: string);
    /** Saved JSON recording URL, taking precedence over the source. */
    get trace(): string;
    set trace(value: string);
    /** Inline OCaml source, when no source URL or trace URL is supplied. */
    get value(): string;
    set value(value: string);
    /** Overrides the filename displayed in the toolbar. */
    get filename(): string;
    set filename(value: string);
    /** Optional query evaluated after the source in the same recording. */
    get query(): string;
    set query(value: string);
    protected connectedCallback(): void;
    protected disconnectedCallback(): void;
    protected attributeChangedCallback(name: string): void;
    /** Reloads the trace or source according to attribute precedence. */
    refresh(): Promise<void>;
    protected render(): Promise<void>;
    /** Shows or hides the OCaml editor without changing the recording. */
    toggleSource(): void;
    /** Records the current editor source in a fresh OCaml Worker. */
    record(): void;
    /** Terminates the current recording Worker. */
    stop(): void;
    /** Opens Save as for the complete recording, including its original source. */
    saveAs(): Promise<void>;
    /** Returns the complete versioned JSON recording as a string. */
    getCode(): string;
    /** Displays a zero-based snapshot index, clamped to the available steps. */
    goTo(index: number): void;
    /** Restores the first displayed step. */
    firstStep(): void;
    /** Displays the preceding step. */
    previousStep(): void;
    /** Displays the following step. */
    nextStep(): void;
    /** Advances past an invocation without deleting its recorded steps. */
    stepOver(): void;
    /** Advances until the current invocation returns to its caller. */
    stepOut(): void;
    /** Displays the first recorded query step, retaining initialization steps. */
    startQuery(): void;
    /** Displays the final recorded step. */
    lastStep(): void;
    /** Opens the saved trace file chooser without starting the language engine. */
    loadTrace(): void;
    /** Expands or collapses the trace JSON panel. */
    toggleJson(): void;
}
declare global {
    interface HTMLElementTagNameMap {
        "tp-ocaml-tracer": TpOCamlTracer;
    }
}
