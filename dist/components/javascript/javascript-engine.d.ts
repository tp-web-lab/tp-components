/**
 * @module components/javascript/javascript-engine
 */
import type { InterpreterEngine } from "../interpreter/interpreter.js";
/** A separate browser realm preserves declarations without rewriting let or const. */
export declare function createJavascriptEngine(host: HTMLElement, write: (text: string) => void): Promise<InterpreterEngine>;
