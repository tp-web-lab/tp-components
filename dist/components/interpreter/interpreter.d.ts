/**
 * @module components/interpreter
 */
import { type TpComponentStyle, TpRenderable } from "../base/base.js";
import "../toolbar/toolbar.js";
import "../divider/divider.js";
import "../icon/icon.js";
import "../icon-button/icon-button.js";
import "../color/color.js";
import "../theme/theme.js";
import "../fullscreen/fullscreen.js";
import "../textfield/textfield.js";
export interface InterpreterEngine {
    readonly description?: string;
    /** Optional output owner for rich results from a shared notebook session. */
    execute(code: string, outputHost?: HTMLElement): Promise<string>;
    dispose(): void;
}
/** Shared light-DOM interface and lifecycle for imperative language interpreters. */
export declare abstract class TpInterpreter extends TpRenderable {
    protected static readonly componentStyle: TpComponentStyle;
    protected abstract readonly language: string;
    protected abstract readonly languageName: string;
    protected abstract readonly extension: string;
    protected abstract createEngine(write: (text: string) => void, host?: HTMLElement): Promise<InterpreterEngine>;
    private panel?;
    private output?;
    private input?;
    private editor?;
    private engine?;
    private engineLabel?;
    private busy;
    private modePending;
    private generation;
    private editedSource?;
    private loadedSource?;
    private history;
    private cursor;
    private draft;
    /** Recalls the preceding command, saving the unfinished prompt on first use. */
    previousHistoryEntry(): void;
    /** Recalls the following command, restoring the unfinished prompt after the last entry. */
    nextHistoryEntry(): void;
    private moveInHistory;
    get value(): string;
    set value(value: string);
    /** Returns the current program, including unsaved editor changes. */
    getSource(): Promise<string>;
    get src(): string;
    set src(value: string);
    get query(): string;
    set query(value: string);
    get filename(): string;
    set filename(value: string);
    /** Presentation mode; lite retains the default interpreter interface. */
    get mode(): "default" | "lite" | "simple";
    set mode(value: "default" | "lite" | "simple");
    protected render(): void;
    static get observedAttributes(): string[];
    protected attributeChangedCallback(name: string): void;
    protected connectedCallback(): void;
    protected disconnectedCallback(): void;
    protected get engineDescription(): string;
    protected get eagerEngine(): boolean;
    private greeting;
    private write;
    private runtime;
    private updateBusyControls;
    private perform;
    /** Reloads changed source, then executes a command, retaining its text. */
    run(code?: string): Promise<void>;
    private runQuery;
    /** Clears the transcript without changing variables or command history. */
    clear(): void;
    /** Restores the authored source and initial command in a fresh session. */
    reset(): Promise<void>;
    /** Opens or closes the source editor. */
    toggleSource(): Promise<void>;
    /** Applies edited source in a fresh session; Reset still restores the original document. */
    applySource(): Promise<void>;
}
