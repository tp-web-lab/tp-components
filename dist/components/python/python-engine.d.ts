/**
 * @module components/python/python-engine
 */
import type { InterpreterEngine } from "../interpreter/interpreter.js";
/** Uses the existing Pyodide loader in an isolated realm for each interactive session. */
export declare function createPythonEngine(host: HTMLElement, write: (text: string) => void): Promise<InterpreterEngine>;
