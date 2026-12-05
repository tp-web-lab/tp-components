/**
 * @module components/sudoku/sudoku-board
 */

import type { SudokuLevel, TpSudoku } from "./sudoku.js";

/** A 9 × 9 matrix of digits. Zero denotes an empty cell. */
export type SudokuGrid = readonly (readonly number[])[];

/** Read nine rows of clues, accepting a dot or zero for an empty cell. */
export function readSudokuClues(text: string): number[][] {
	const rows = text
		.trim()
		.split(/\r?\n/)
		.map((row) => row.trim());
	if (rows.length !== 9 || rows.some((row) => !/^[0-9.]{9}$/.test(row))) {
		throw new Error("Enter nine rows of nine digits, dots or zeros.");
	}
	return rows.map((row) =>
		Array.from(row, (digit) => (digit === "." ? 0 : Number(digit))),
	);
}

/** Encode fixed clues and hidden solution digits in the component puzzle syntax. */
export function encodeSudoku(clues: SudokuGrid, solution: SudokuGrid): string {
	if (clues.length !== 9 || solution.length !== 9) {
		throw new Error("A Sudoku grid must have nine rows.");
	}
	return solution
		.map((row, r) => {
			const givens = clues[r];
			if (row.length !== 9 || givens?.length !== 9) {
				throw new Error("Each Sudoku row must have nine cells.");
			}
			return row
				.map((digit, c) => (givens[c] ? `${digit}!` : digit || "."))
				.join("");
		})
		.join("\n");
}

/** Display a puzzle, reusing the existing board and its clock when available. */
export function showSudokuBoard(
	container: HTMLElement,
	clues: SudokuGrid,
	solution: SudokuGrid = clues,
	reveal = false,
	level?: SudokuLevel,
	player?: "user" | "prolog",
	externalPlayback = false,
): TpSudoku {
	const board =
		container.querySelector<TpSudoku>("tp-sudoku") ??
		(document.createElement("tp-sudoku") as TpSudoku);
	const puzzle = encodeSudoku(clues, solution);
	board.remove();
	board.toggleAttribute("playback-disabled", externalPlayback);
	if (level !== undefined) board.setAttribute("level", level);
	if (player !== undefined) board.setAttribute("player", player);
	board.setAttribute("puzzle", puzzle);
	container.replaceChildren(board);
	if (reveal) board.revealSolution();
	return board;
}
