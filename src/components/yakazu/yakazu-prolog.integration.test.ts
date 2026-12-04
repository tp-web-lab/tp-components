import { createRequire } from "node:module";
import { resolve } from "node:path";
import { afterEach, expect, it, vi } from "vitest";
import { TpYakazu } from "./yakazu.js";

const distribution = resolve(process.env.SWIPL_DIST ?? ".");
vi.mock("../prolog/prolog-engine.js", () => ({
	createPrologEngine: () =>
		createRequire(import.meta.url)(resolve(distribution, "swipl-web.js"))({
			arguments: ["-q"],
			locateFile: (name: string) => resolve(distribution, name),
		}),
}));
afterEach(() => document.body.replaceChildren());
const runtimeTest = it.skipIf(!process.env.SWIPL_DIST);
runtimeTest(
	"generates unique puzzles at each difficulty and targets an exact clue count",
	async () => {
		const board = new TpYakazu();
		document.body.append(board);
		for (const level of [
			"basic",
			"intermediate",
			"advanced",
			"expert",
		] as const) {
			await board.create(level);
			const evaluation = await board.evaluate();
			expect(evaluation.level).toBe(level);
			expect(evaluation.solutionCount).toBe(1);
			expect(await board.solve()).toEqual(evaluation.solution);
			expect(board.querySelector(".tp-yakazu-status")?.textContent).toContain(
				"Solved",
			);
		}
		await board.create("any", 60);
		expect(board.querySelectorAll(".tp-yakazu-cell.initial")).toHaveLength(60);
	},
);
runtimeTest("solves a custom layout and replays its moves", async () => {
	const custom = new TpYakazu();
	custom.dataset.yakazuPuzzle = "1!.#";
	document.body.append(custom);
	expect((await custom.evaluate()).solution).toEqual([[1, 2, null]]);
	expect(await custom.solve(true)).toEqual([[1, 2, null]]);
	expect(custom.querySelectorAll("input.tp-yakazu-input")[1]).toHaveProperty(
		"value",
		"",
	);
	custom.nextFrame();
	expect(custom.querySelectorAll("input.tp-yakazu-input")[1]).toHaveProperty(
		"value",
		"2",
	);
	custom.setAttribute("playback-disabled", "");
	await custom.solve();
	expect(custom.querySelector(".tp-yakazu-status")?.textContent).toContain(
		"Solved",
	);
});
runtimeTest("distinguishes ambiguous and inconsistent puzzles", async () => {
	const ambiguous = new TpYakazu();
	ambiguous.dataset.yakazuPuzzle = "..";
	document.body.append(ambiguous);
	expect((await ambiguous.evaluate()).solutionCount).toBe(2);
	await ambiguous.solve();
	expect(ambiguous.querySelector(".tp-yakazu-status")?.textContent).toContain(
		"search",
	);
	const authored = new TpYakazu();
	authored.dataset.yakazuPuzzle = "21";
	document.body.append(authored);
	expect((await authored.evaluate()).solutionCount).toBe(2);
	expect(await authored.solve()).toEqual([[2, 1]]);
	const inconsistent = new TpYakazu();
	inconsistent.dataset.yakazuPuzzle = "1!1!";
	document.body.append(inconsistent);
	expect((await inconsistent.evaluate()).solutionCount).toBe(0);
	await expect(inconsistent.solve()).rejects.toThrow("No solution");
});
