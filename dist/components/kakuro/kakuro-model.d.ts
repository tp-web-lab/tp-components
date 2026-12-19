/**
 * @module components/kakuro/kakuro-model
 */
/** Pure Kakuro parsing, constraint validation and bounded solution search. */
export interface KakuroCell {
    /** Zero-based row index. */
    row: number;
    /** Zero-based column index. */
    col: number;
    /** Whether this cell accepts a digit. */
    white: boolean;
    /** Fixed digit, or zero for a cell without an authored digit. */
    given: number;
    /** Target sum for the run extending from this clue in the indicated direction. */
    down: number;
    /** Target sum for the run extending from this clue in the indicated direction. */
    across: number;
    /** Indices of the runs containing this cell. */
    runs: number[];
}
/** An ordered sequence of white cells sharing a sum clue. */
export interface KakuroRun {
    /** Sum required across the cells of this run. */
    total: number;
    /** Indices into the grid's flat cell array, in run order. */
    cells: number[];
    /** Whether the run proceeds across a row or down a column. */
    direction: "across" | "down";
}
/** Parsed board dimensions, cells and sum constraints. */
export interface KakuroGrid {
    /** Number of rows in the board. */
    rows: number;
    /** Number of columns in the board. */
    columns: number;
    /** Board cells stored in row-major order. */
    cells: KakuroCell[];
    /** Sum constraints extracted from the board's clues. */
    runs: KakuroRun[];
}
/** Parses whitespace-separated rows: #, ., fixed digits, or down/across clues. */
export declare function parseKakuro(source: string): KakuroGrid;
/** Returns cells in runs whose current digits cannot meet the sum without repetition. */
export declare function kakuroConflicts(grid: KakuroGrid, values: readonly number[]): Set<number>;
/** Finds a completion consistent with values, or null. Caps search to protect the browser. */
export declare function solveKakuro(grid: KakuroGrid, initial: readonly number[], limit?: number): number[] | null;
