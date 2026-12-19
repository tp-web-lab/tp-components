/**
 * @module components/typescript/typescript-engine
 */
import type { InterpreterEngine } from "../interpreter/interpreter.js";
/** Erases TypeScript syntax, then delegates execution and session state to JavaScript. */
export declare function createTypescriptEngine(host: HTMLElement, write: (text: string) => void): Promise<InterpreterEngine>;
