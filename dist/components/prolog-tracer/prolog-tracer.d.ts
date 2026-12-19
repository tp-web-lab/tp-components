/** @module components/prolog-tracer */
import { type TpComponentStyle, TpRenderable } from "../base/base.js";
import "../toolbar/toolbar.js";
import "../textfield/textfield.js";
import "../code-editor/code-editor.js";
import "../icon-button/icon-button.js";
import "../divider/divider.js";
import "../icon/icon.js";
import "../color/color.js";
import "../theme/theme.js";
import "../fullscreen/fullscreen.js";
/**
 * The custom `<tp-prolog-tracer>` element records and replays Prolog execution with the explored resolution tree and backtracking.
 *
 * @summary Records and replays Prolog execution with the explored resolution tree and backtracking.
 * @tagname tp-prolog-tracer
 * @accessibility The Prolog trace controls can be focused and activated from the keyboard.
 * @accessibilityresponsibility Explain significant execution steps in text, including relationships represented by arrows.
 * @keyboard {Enter / Space} Activate the focused trace command.
 * @attr {string} query = "" - Prolog goal whose resolution is recorded.
 * @attr {string} src = "" - Prolog source URL; loaded without executing the program.
 * @attr {string} trace = "" - Complete JSON recording URL; takes precedence over src and inline source without executing Prolog.
 * @attr {string} filename = "" - Display filename override; defaults to the source basename or program.pl.
 * @attr {string} value = "" - Prolog source used when src and trace are absent.
 * @example
 * <tp-prolog-tracer src="/docs/components/prolog-tracer/examples/family.pl" query="ancestor(ann, Who)."></tp-prolog-tracer>
 */
export declare class TpPrologTracer extends TpRenderable {
    protected static readonly componentStyle: TpComponentStyle;
    private runtime?;
    private readonly source;
    static get observedAttributes(): string[];
    /** Goal to resolve; the editable query field is used when recording. */
    get query(): string;
    set query(value: string);
    /** Prolog source URL. */
    get src(): string;
    set src(value: string);
    /** Saved JSON recording URL, taking precedence over the source. */
    get trace(): string;
    set trace(value: string);
    /** Inline Prolog source, when no source URL or trace URL is supplied. */
    get value(): string;
    set value(value: string);
    /** Overrides the filename displayed in the toolbar. */
    get filename(): string;
    set filename(value: string);
    protected connectedCallback(): void;
    protected disconnectedCallback(): void;
    protected attributeChangedCallback(name: string): void;
    /** Reloads the trace or source according to attribute precedence. */
    refresh(): Promise<void>;
    protected render(): Promise<void>;
    /** Shows or hides the Prolog editor without changing the recording. */
    toggleSource(): void;
    /** Records the current editor source in a fresh Prolog Worker. */
    record(): void;
    /** Terminates the current recording Worker. */
    stop(): void;
    /** Opens Save as for the complete recording, including its original source. */
    saveAs(): Promise<void>;
    /** Returns the complete versioned JSON recording as a string. */
    getCode(): string;
    /** Displays a zero-based event index; -1 restores the query root. */
    goTo(index: number): void;
    /** Restores the first displayed step. */
    firstStep(): void;
    /** Displays the preceding step. */
    previousStep(): void;
    /** Displays the following step. */
    nextStep(): void;
    /** Displays the final recorded step. */
    lastStep(): void;
    /** Opens the saved trace file chooser without starting the language engine. */
    loadTrace(): void;
    /** Expands or collapses the trace JSON panel. */
    toggleJson(): void;
}
declare global {
    interface HTMLElementTagNameMap {
        "tp-prolog-tracer": TpPrologTracer;
    }
}
