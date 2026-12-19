/**
 * @module components/notebook/notebook-interpreters
 */
/** Languages with an interactive prompt; SQL retains its specialized viewer. */
export declare const NOTEBOOK_INTERPRETERS: Set<string>;
/** Language, query and source files supplied to an interactive notebook cell. */
export interface InterpreterCell {
    /** Language used to execute this cell. */
    language: string;
    /** Optional expression or goal to evaluate after loading the source. */
    query?: string;
    /** Inline source files available to the cell. */
    files?: Array<{
        filename?: string;
        content: string;
    }>;
}
/** Recognizes query files from the basename used in a notebook project. */
export declare function isQueryFile(filename?: string): boolean;
/** Keep the prompt separate from the consulted program, including legacy query files. */
export declare function createNotebookInterpreter(cell: InterpreterCell, scope: string, index: number): HTMLElement;
/** A single execution entry point for notebook toolbar actions and keyboard shortcuts. */
export declare function runNotebookCell(container: Element): Promise<void>;
