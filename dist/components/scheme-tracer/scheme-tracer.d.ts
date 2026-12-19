/** @module components/scheme-tracer */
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
 * The custom `<tp-scheme-tracer>` element records and replays Scheme execution with variables, call frames and object references.
 *
 * @summary Records and replays Scheme execution with variables, call frames and object references.
 * @tagname tp-scheme-tracer
 * @accessibility The Scheme trace controls can be focused and activated from the keyboard.
 * @accessibilityresponsibility Explain significant execution steps in text, including relationships represented by arrows.
 * @keyboard {Enter / Space} Activate the focused trace command.
 * @attr {string} src = "" - Scheme source URL; loaded without executing the program.
 * @attr {string} trace = "" - Complete JSON recording URL; takes precedence over src and inline source without executing Scheme.
 * @attr {string} filename = "" - Display filename override; defaults to the loaded source or trace basename, or program.scm.
 * @attr {string | undefined} query = undefined - Optional query executed after loading source; only query results are echoed.
 * @attr {string} value = "" - Scheme source used when src and trace are absent.
 * @example
 * <tp-scheme-tracer src="/docs/components/scheme-tracer/examples/recursion.scm"></tp-scheme-tracer>
 */
export declare class TpSchemeTracer extends TpRenderable {
    protected static readonly componentStyle: TpComponentStyle;
    private runtime?;
    private readonly source;
    static get observedAttributes(): string[];
    /** Scheme source URL. */
    get src(): string;
    set src(value: string);
    /** Saved JSON recording URL, taking precedence over the source. */
    get trace(): string;
    set trace(value: string);
    /** Inline Scheme source, when no source URL or trace URL is supplied. */
    get value(): string;
    set value(value: string);
    /** Optional query; source return values stay silent, explicit output is retained. */
    get query(): string | undefined;
    set query(value: string | undefined);
    /** Overrides the filename displayed in the toolbar. */
    get filename(): string;
    set filename(value: string);
    protected connectedCallback(): void;
    protected disconnectedCallback(): void;
    protected attributeChangedCallback(name: string): void;
    /** Reloads the trace or source according to attribute precedence. */
    refresh(): Promise<void>;
    protected render(): Promise<void>;
    /** Shows or hides the Scheme editor without changing the recording. */
    toggleSource(): void;
    /** Records the current editor source in a fresh Scheme Worker. */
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
        "tp-scheme-tracer": TpSchemeTracer;
    }
}
