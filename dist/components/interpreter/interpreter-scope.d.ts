/**
 * @module components/interpreter/interpreter-scope
 */
import type { InterpreterEngine } from "./interpreter.js";
/** Notebook cells share definitions, but route each execution's output to its cell. */
export declare function scopedInterpreterEngine(host: HTMLElement, language: string, write: (text: string) => void, create: (write: (text: string) => void, host: HTMLElement) => Promise<InterpreterEngine>): Promise<InterpreterEngine>;
/** Release realms once no connected cell uses them. */
export declare function releaseInterpreterScope(host: HTMLElement): void;
