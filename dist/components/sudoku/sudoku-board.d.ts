/**
 * @module components/sudoku/sudoku-board
 */
import type { SudokuLevel, TpSudoku } from "./sudoku.js";
/** A 9 × 9 matrix of digits. Zero denotes an empty cell. */
export type SudokuGrid = readonly (readonly number[])[];
/** Read nine rows of clues, accepting a dot or zero for an empty cell. */
export declare function readSudokuClues(text: string): number[][];
/** Encode fixed clues and hidden solution digits in the component puzzle syntax. */
export declare function encodeSudoku(clues: SudokuGrid, solution: SudokuGrid): string;
/** Display a puzzle, reusing the existing board and its clock when available. */
export declare function showSudokuBoard(container: HTMLElement, clues: SudokuGrid, solution?: SudokuGrid, reveal?: boolean, level?: SudokuLevel, player?: "user" | "prolog", externalPlayback?: boolean): TpSudoku;
