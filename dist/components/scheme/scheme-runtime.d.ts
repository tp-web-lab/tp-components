/**
 * @module components/scheme/scheme-runtime
 */
/** Pinned LIPS distribution, shared by interpreters and generated execution documents. */
export interface SchemeSession {
    /** Display information identifying the loaded language runtime. */
    readonly description: string;
    /** Evaluates source in this session and returns the textual result. */
    execute(code: string): Promise<string>;
    /** Give submitted code its own scope beneath protected test-framework bindings. */
    isolateProgram(): void;
    /** Evaluates definitions in the session without returning a display result. */
    load(code: string): Promise<void>;
    /** Exposes a named value to programs running in this session. */
    set(name: string, value: unknown): void;
    /** Associates the session with a browser window and an output callback. */
    bind(scope: Window, output: (text: string) => void): void;
    /** Releases the session and its associated runtime resources. */
    dispose(): void;
}
/** Self-contained so the same implementation can run in exported documents. */
export declare function createSchemeSession(host: HTMLElement, write: (text: string) => void): Promise<SchemeSession>;
