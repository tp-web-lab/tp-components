/**
 * @module components/interpreter/traceable-interpreter
 */
import { TpInterpreter } from "./interpreter.js";
/** Optional trace drawer shared by interpreters with a matching recorder. */
export declare abstract class TpTraceableInterpreter extends TpInterpreter {
    private traceController?;
    private get controller();
    /** Loads the trace component for this interpreter's language. */
    protected abstract loadTracer(): Promise<void>;
    /** Enables the trace command; absent by default. */
    get tracer(): boolean;
    /** Reflects whether the trace command is enabled. */
    set tracer(value: boolean);
    /** Includes tracer configuration in the inherited interpreter attributes. */
    static get observedAttributes(): string[];
    /** Updates the trace command when tracer availability or interpreter mode changes. */
    protected attributeChangedCallback(name: string): void;
    /** Initializes the trace command after the interpreter connects. */
    protected connectedCallback(): void;
    /** Cancels pending trace work when the interpreter disconnects. */
    protected disconnectedCallback(): void;
    /** Appends the query to the program, separating nonempty parts by a blank line. */
    protected composeTraceSource(source: string, query: string): string;
    /** Records current source and query in a drawer initially 75% wide; requires tracer. */
    openTrace(): Promise<void>;
}
