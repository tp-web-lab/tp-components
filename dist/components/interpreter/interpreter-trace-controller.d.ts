/**
 * @module components/interpreter/interpreter-trace-controller
 */
interface TraceHost extends HTMLElement {
    tracer: boolean;
    mode: string;
    filename: string;
    query: string;
    getSource(): Promise<string>;
}
/** Shared optional drawer for interpreters, including Prolog's independent session UI. */
export declare class InterpreterTraceController {
    private readonly host;
    private readonly options;
    private traceDrawer?;
    private executionTrace?;
    private traceRequest;
    /** Connects an interpreter host to its language-specific trace loader and source builder. */
    constructor(host: TraceHost, options: {
        language: string;
        languageName: string;
        loadTracer(): Promise<void>;
        composeSource(source: string, query: string): string;
    });
    private get traceButton();
    /** Invalidates the pending trace request and re-enables the trace command. */
    cancelTrace(): void;
    /** Synchronizes the trace control with the interpreter mode and tracer setting. */
    updateTraceCommand(): void;
    private placeTraceButton;
    /** Records current source and query in a drawer initially 75% wide; requires tracer. */
    openTrace(): Promise<void>;
}
export {};
