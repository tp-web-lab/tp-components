/**
 * @module components/logigram/logigram-model
 */
/** Data and reversible state for one-to-one category matching puzzles. */
export interface LogigramPuzzle {
    /** Title displayed above the puzzle. */
    title: string;
    /** Optional introductory prompt for the puzzle. */
    description?: string;
    /** Named groups of items to associate. */
    categories: {
        name: string;
        items: string[];
    }[];
    /** Statements supplied to the player to infer the associations. */
    clues: string[];
    /** One row per entity, one item per category, in category order. */
    solution: string[][];
}
/** State of an association: unknown (0), excluded (−1) or confirmed (1). */
export type LogigramMark = 0 | -1 | 1;
/** Identifies one pair of items from two categories in the association grid. */
export interface LogigramCell {
    /** Index of the category supplying the row items. */
    a: number;
    /** Index of the category supplying the column items. */
    b: number;
    /** Zero-based row index. */
    row: number;
    /** Zero-based column index. */
    col: number;
}
/** Parses and validates a JSON logic puzzle, throwing for invalid categories or solutions. */
export declare function parseLogigram(source: string): LogigramPuzzle;
/** Tracks editable association marks with undo, redo and solution checking. */
export declare class LogigramModel {
    readonly puzzle: LogigramPuzzle;
    /** Association cells in the same order as the mark array. */
    readonly cells: LogigramCell[];
    private marks;
    private past;
    private future;
    /** Creates one initially unmarked cell for each pair of items from different categories. */
    constructor(puzzle: LogigramPuzzle);
    /** Returns a copy of the current association marks. */
    get value(): LogigramMark[];
    /** Whether an earlier edit is available to restore. */
    get canUndo(): boolean;
    /** Whether an undone edit is available to reapply. */
    get canRedo(): boolean;
    /** Returns the association mark implied by the authored solution at the given cell index. */
    expected(index: number): LogigramMark;
    /** Changes a cell's mark and optionally excludes competing associations. */
    set(index: number, mark: LogigramMark, autoExclude?: boolean): void;
    /** Applies assistance as one undoable move. */
    assist(action: "clear-incorrect" | "show-cell" | "show-block" | "show-solution", index?: number): void;
    /** Restores the marks preceding the last edit. */
    undo(): void;
    /** Reapplies the most recently undone edit. */
    redo(): void;
    /** Clears all marks and records the change for undo. */
    reset(): void;
    /** Compares marks with the solution and reports completion and incorrect cell indices. */
    check(): {
        correct: number;
        total: number;
        errors: number[];
        complete: boolean;
    };
}
/** Reads native markup lists after Markdown, AsciiDoc or RST conversion. */
export declare function readLogigramLists(root: ParentNode, title: string): LogigramPuzzle;
