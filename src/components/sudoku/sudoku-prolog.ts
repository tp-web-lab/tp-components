/**
 * @module components/sudoku/sudoku-prolog
 */

import solver from "./sudoku.pl?raw";
import { readSudokuClues, type SudokuGrid } from "./sudoku-board.js";
import { sudokuExamples } from "./sudoku-examples.js";
import ratings from "./sudoku-levels.pl?raw";
import techniques from "./sudoku-steps.pl?raw";

/** Difficulty names accepted by the puzzle generator, in ascending order. */
export const levels = ["basic", "intermediate", "advanced", "expert"] as const;
/** Difficulty rating recognized by the puzzle solver and generator. */
export type SudokuLevel = (typeof levels)[number];

async function loadRules() {
	const { createPrologEngine } = await import("../prolog/prolog-engine.js");
	const { prolog } = await createPrologEngine(() => {});
	await prolog.load_string(solver, "/sudoku.pl");
	await prolog.load_string(techniques, "/sudoku-steps.pl");
	await prolog.load_string(ratings, "/sudoku-levels.pl");
	return prolog;
}
let runtime: ReturnType<typeof loadRules> | undefined;
// SWI queries from different boards share one interpreter and run in order.
let pending = Promise.resolve();
function query(goal: string, failure = "No solution satisfies this Sudoku.") {
	const result = pending.then(async () => {
		runtime ??= loadRules().catch((error) => {
			runtime = undefined;
			throw error;
		});
		const prolog = await runtime;
		const [answer] = await prolog.forEach(`once((${goal}))`);
		if (!answer) throw new Error(failure);
		return answer;
	});
	pending = result.then(
		() => {},
		() => {},
	);
	return result;
}

/** Solves the supplied Sudoku clues using the Prolog solver. */
export async function solveGrid(clues: SudokuGrid): Promise<SudokuGrid> {
	const result = await query(`solve(${JSON.stringify(clues)}, Solution)`);
	return result.Solution as SudokuGrid;
}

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
export async function evaluateGrid(
	clues: SudokuGrid,
): Promise<SudokuEvaluation> {
	const result = await query(
		`evaluate_puzzle(${JSON.stringify(clues)}, Count, First, Level, Steps, Remaining)`,
	);
	return {
		solutionCount: result.Count as 0 | 1 | 2,
		solution: result.Count === 1 ? (result.First as SudokuGrid) : null,
		level: levels.find((level) => level === result.Level) ?? null,
		steps: result.Steps as [SudokuLevel, string][],
		remaining: result.Count === 1 ? Number(result.Remaining) : null,
	};
}

/** Generates a puzzle at the requested difficulty, optionally targeting a clue count. */
export async function generateGrid(
	level: SudokuLevel | "any",
	target?: number,
) {
	if (level !== "any" && !levels.includes(level))
		throw new Error("Unknown Sudoku difficulty.");
	let goal = "random_challenge(Clues, Solution)";
	if (target !== undefined) {
		if (!Number.isInteger(target) || target < 17 || target > 81)
			throw new RangeError("The target must be an integer from 17 to 81.");
		goal = `create_target(${level}, ${target}, Clues, Solution)`;
	} else if (level !== "any") {
		const seed = sudokuExamples[levels.indexOf(level)];
		if (!seed) throw new Error("Missing Sudoku example.");
		goal = `create_rated(${level}, ${JSON.stringify(readSudokuClues(seed))}, Clues, Solution)`;
	}
	const result = await query(
		goal,
		`Could not generate a ${level} puzzle with this clue target. Try again.`,
	);
	return {
		clues: result.Clues as SudokuGrid,
		solution: result.Solution as SudokuGrid,
	};
}

/** Technique, operation and affected cells for one Sudoku replay step. */
export type SudokuMove = [string, "place" | "remove", [number, number][]];
/** Reconstructs the ordered Prolog moves leading from the clues to a supplied solution. */
export async function replaySteps(
	clues: SudokuGrid,
	solution: SudokuGrid,
): Promise<SudokuMove[]> {
	const result = await query(
		`replay_steps(${JSON.stringify(clues)},${JSON.stringify(solution)},Moves)`,
	);
	return result.Moves as SudokuMove[];
}
