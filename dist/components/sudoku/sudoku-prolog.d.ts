/**
 * @module components/sudoku/sudoku-prolog
 */
import { type SudokuGrid } from "./sudoku-board.js";
/** Difficulty names accepted by the puzzle generator, in ascending order. */
export declare const levels: readonly ["basic", "intermediate", "advanced", "expert"];
/** Difficulty rating recognized by the puzzle solver and generator. */
export type SudokuLevel = (typeof levels)[number];
/** Solves the supplied Sudoku clues using the Prolog solver. */
export declare function solveGrid(clues: SudokuGrid): Promise<SudokuGrid>;
/** Solution multiplicity, difficulty rating and logical solving progress for a puzzle. */
export interface SudokuEvaluation {
    /** Number of solutions found, capped at two to distinguish multiple solutions. */
    solutionCount: 0 | 1 | 2;
    /** Completed grid when the solver identifies a unique solution. */
    solution: SudokuGrid | null;
    /** Computed difficulty, or null when no level is available. */
    level: SudokuLevel | null;
    /** Ordered pairs of difficulty level and solving technique. */
    steps: [SudokuLevel, string][];
    /** Number of cells left unresolved by the logical evaluation, when available. */
    remaining: number | null;
}
/** Analyzes the puzzle's solutions and the techniques needed to complete it. */
export declare function evaluateGrid(clues: SudokuGrid): Promise<SudokuEvaluation>;
/** Generates a puzzle at the requested difficulty, optionally targeting a clue count. */
export declare function generateGrid(level: SudokuLevel | "any", target?: number): Promise<{
    clues: SudokuGrid;
    solution: SudokuGrid;
}>;
/** Technique, operation and affected cells for one Sudoku replay step. */
export type SudokuMove = [string, "place" | "remove", [number, number][]];
/** Reconstructs the ordered Prolog moves leading from the clues to a supplied solution. */
export declare function replaySteps(clues: SudokuGrid, solution: SudokuGrid): Promise<SudokuMove[]>;
