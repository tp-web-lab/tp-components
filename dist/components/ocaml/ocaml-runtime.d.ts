/**
 * @module components/ocaml/ocaml-runtime
 */
/** Sessions expose the real OCaml toplevel, with isolated bindings and a virtual filesystem. */
export interface OCamlSession {
    /** Display information identifying the loaded language runtime. */
    readonly description: string;
    /** Evaluates source in this session and returns the textual result. */
    execute(code: string): Promise<string>;
    /** Exposes a named value to programs running in this session. */
    set(name: string, value: unknown): void;
    /** Writes text into a named file in the session's virtual filesystem. */
    file(name: string, content: string): void;
    /** Associates the session with a browser window and an output callback. */
    bind(scope: Window, output: (text: string) => void): void;
    /** Releases the session and its associated runtime resources. */
    dispose(): void;
}
/** URL of the bundled browser OCaml toplevel. */
export declare const OCAML_RUNTIME_URL: string;
/** Self-contained: also embedded in project previews and exported notebooks. */
export declare function createOCamlSession(host: HTMLElement, write: (text: string) => void, runtimeUrl: string, runtimeConsole?: Console): Promise<OCamlSession>;
