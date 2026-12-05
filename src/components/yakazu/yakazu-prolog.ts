/**
 * @module components/yakazu/yakazu-prolog
 */

import { parseYakazu } from "@tp/tp-utilities/games/yakazu";
import solver from "./yakazu.pl?raw";
import type { YakazuTrace } from "./yakazu-playback.js";
import { levels, type YakazuLevel } from "./yakazu-presets.js";

import techniques from "./yakazu-steps.pl?raw";

async function load() {
	const { createPrologEngine } = await import("../prolog/prolog-engine.js");
	const { prolog } = await createPrologEngine(() => {});
	await prolog.load_string(solver, "/yakazu.pl");
	await prolog.load_string(techniques, "/yakazu-steps.pl");
	return prolog;
}
let runtime: ReturnType<typeof load> | undefined;
let pending = Promise.resolve();
function readBoard(puzzle: string) {
	const cells = parseYakazu(puzzle);
	const layout = cells.map((row) =>
		row.map((cell) => (cell.isBlack ? "#" : ".")).join(""),
	);
	const white = cells.flat().filter((cell) => !cell.isBlack);
	const clues = white.map((cell) => Number(cell.value));
	const labels = cells.flatMap((row, r) =>
		row.flatMap((cell, c) => (cell.isBlack ? [] : [`R${r + 1}C${c + 1}`])),
	);
	const authored = white.map((cell) => Number(cell.solution ?? 0));
	return { layout, clues, labels, authored };
}
function query(goal: string, failure: string) {
	const result = pending.then(async () => {
		runtime ??= load().catch((error) => {
			runtime = undefined;
			throw error;
		});
		const [answer] = await (await runtime).forEach(`once((${goal}))`);
		if (!answer) throw new Error(failure);
		return answer;
	});
	pending = result.then(
		() => {},
		() => {},
	);
	return result;
}

/** A solved board in row order, with null for each black square. */
export type YakazuGrid = (number | null)[][];
/** Solution multiplicity, difficulty rating and logical solving progress for a puzzle. */
export interface YakazuEvaluation {
	/** Number of solutions found, capped at two to distinguish multiple solutions. */
	solutionCount: 0 | 1 | 2;
	/** Completed grid when the solver identifies a unique solution. */
	solution: YakazuGrid | null;
	/** Computed difficulty, or null when no level is available. */
	level: YakazuLevel | null;
	/** Ordered pairs of difficulty level and solving technique. */
	steps: [YakazuLevel, string][];
	/** Number of cells left unresolved by the logical evaluation, when available. */
	remaining: number | null;
}

function grid(layout: string[], digits: number[]): YakazuGrid {
	let index = 0;
	return layout.map((row) =>
		Array.from(row, (cell) =>
			cell === "#" ? null : (digits[index++] as number),
		),
	);
}
function encodeBoard(
	layout: string[],
	clues: number[],
	digits: number[],
): string {
	let index = 0;
	return layout
		.map((row) =>
			Array.from(row, (cell) => {
				if (cell === "#") return "#";
				const value = digits[index];
				return clues[index++] ? `${value}!` : String(value);
			}).join(""),
		)
		.join("\n");
}

/** Generates a puzzle at the requested difficulty, optionally targeting a clue count. */
export async function generateYakazu(
	level: YakazuLevel | "any",
	target?: number,
) {
	if (level !== "any" && !levels.includes(level))
		throw new RangeError("Unknown Yakazu difficulty.");
	if (
		target !== undefined &&
		(!Number.isInteger(target) || target < 1 || target > 65)
	)
		throw new RangeError("The clue target must be an integer from 1 to 65.");
	const answer = await query(
		`create_yakazu(${level},${target ?? "default"},Layout,Clues,Digits,Level)`,
		"Could not generate a unique Yakazu with the requested difficulty and clue count.",
	);
	return {
		level: answer.Level as YakazuLevel,
		puzzle: encodeBoard(
			(answer.Layout as unknown[]).map(String),
			answer.Clues as number[],
			answer.Digits as number[],
		),
	};
}
/** Analyzes the puzzle's solutions and the techniques needed to complete it. */
export async function evaluateYakazu(
	puzzle: string,
): Promise<YakazuEvaluation> {
	const { layout, clues } = readBoard(puzzle);
	const answer = await query(
		`evaluate_puzzle(${JSON.stringify(layout)},${JSON.stringify(clues)},Count,First,Level,Steps,Remaining)`,
		"Could not evaluate this Yakazu.",
	);
	return {
		solutionCount: answer.Count as 0 | 1 | 2,
		solution:
			answer.Count === 1 ? grid(layout, answer.First as number[]) : null,
		level: levels.find((level) => level === answer.Level) ?? null,
		steps: answer.Steps as [YakazuLevel, string][],
		remaining: answer.Count === 1 ? Number(answer.Remaining) : null,
	};
}
/** Returns the completed grid, encoded puzzle and solution digits satisfying the authored clues. */
export async function solveYakazu(puzzle: string) {
	const { layout, clues, authored } = readBoard(puzzle);
	// Hidden author digits constrain the chosen completion, but never its difficulty rating.
	const answer = await query(
		`solve(${JSON.stringify(layout)},${JSON.stringify(clues)},${JSON.stringify(authored)},Digits)`,
		"No solution satisfies this Yakazu.",
	);
	const digits = answer.Digits as number[];
	return {
		solution: grid(layout, digits),
		puzzle: encodeBoard(layout, clues, digits),
		digits,
	};
}
/** Builds a playback trace from the clues, optionally replaying a supplied completion. */
export async function traceYakazu(puzzle: string, completion?: number[]) {
	const { layout, clues, labels } = readBoard(puzzle);
	const args = `${JSON.stringify(layout)},${JSON.stringify(clues)}`;
	const goal = completion
		? `yakazu_replay(${args},${JSON.stringify(completion)},Initial,Frames,Status)`
		: `yakazu_frames(${args},Initial,Frames,Status)`;
	const answer = await query(goal, "Could not prepare Yakazu playback.");
	return { trace: answer as unknown as YakazuTrace, clues, labels };
}
