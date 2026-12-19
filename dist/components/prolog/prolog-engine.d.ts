/**
 * @module components/prolog/prolog-engine
 */
/** Minimal asynchronous API of the pinned SWI-Prolog WASM distribution. */
export interface PrologEngine {
    /** Prolog runtime interface used to enumerate solutions to a goal. */
    prolog: {
        forEach(goal: string, input?: Record<string, unknown>): Promise<Record<string, unknown>[]>;
        load_string(source: string, filename: string): Promise<unknown>;
    };
}
/** Loads one shared script, then creates an independent interpreter per component. */
export declare function createPrologEngine(output: (text: string) => void, captureConsole?: boolean): Promise<PrologEngine>;
