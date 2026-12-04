import { afterEach, describe, expect, it, vi } from "vitest";
import { gameHelp } from "../../utilities/game-header-test-helpers.js";
import "./sudoku.js";
import { TpSudoku } from "./sudoku.js";

const { forEach } = vi.hoisted(() => ({ forEach: vi.fn() }));
vi.mock("../prolog/prolog-engine.js", () => ({
	createPrologEngine: async () => ({
		prolog: { load_string: async () => {}, forEach },
	}),
}));
afterEach(() => {
	document.body.replaceChildren();
	forEach.mockReset();
});

const puzzle = [
	"123456789",
	"456789123",
	"789123456",
	"214365897",
	"365897214",
	"897214365",
	"531642978",
	"642978531",
	"978531642",
].join("\n");

describe("<tp-sudoku>", () => {
	it("generates by level, rates the clues and switches between User and Prolog", async () => {
		const solution = puzzle.split("\n").map((row) => Array.from(row, Number));
		const clues = solution.map((row) => [0, ...row.slice(1)]);
		forEach.mockImplementation(async (goal: string) => {
			if (goal.includes("create_rated(") || goal.includes("create_target("))
				return [{ Clues: clues, Solution: solution }];
			if (goal.includes("replay_steps("))
				return [
					{
						Moves: solution.map((row, r) => [
							"naked_single",
							"place",
							[[r * 9 + 1, row[0]]],
						]),
					},
				];
			if (goal.includes("evaluate_puzzle("))
				return [
					{
						Count: 1,
						Level: "basic",
						First: solution,
						Steps: [],
						Remaining: 0,
					},
				];
			return [{ Solution: solution }];
		});
		const element = document.createElement("tp-sudoku");
		element.setAttribute("level", "intermediate");
		document.body.append(element);
		expect(element).toBeInstanceOf(TpSudoku);
		await vi.waitFor(() =>
			expect(element.querySelectorAll(".tp-sudoku-input")).toHaveLength(81),
		);
		expect(forEach.mock.calls[0]?.[0]).toContain("create_rated(intermediate,");
		expect(element.clues).toEqual(clues);
		expect(await element.evaluate()).toEqual({
			solutionCount: 1,
			level: "basic",
			solution,
			steps: [],
			remaining: 0,
		});
		expect(await element.estimate()).toBe("basic");
		expect(forEach.mock.lastCall?.[0]).toContain(JSON.stringify(clues));
		element.querySelector<HTMLElement>("[data-player=prolog]")?.click();
		await vi.waitFor(() =>
			expect(
				element.querySelector(".tp-sudoku-grid")?.hasAttribute("inert") ||
					element.querySelector<HTMLElement>(".tp-sudoku-grid")?.inert,
			).toBe(true),
		);
		expect(
			element.querySelector<HTMLInputElement>(".tp-sudoku-input")?.value,
		).toBe("");
		element.querySelector<HTMLElement>("[data-playback=next]")?.click();
		expect(
			element.querySelector<HTMLInputElement>(".tp-sudoku-input")?.value,
		).toBe("1");
		element.previousFrame();
		expect(
			element.querySelector<HTMLInputElement>(".tp-sudoku-input")?.value,
		).toBe("");
		element.nextFrame();
		expect(
			element.querySelector<HTMLInputElement>(".tp-sudoku-input")?.value,
		).toBe("1");
		element.setPlaybackSpeed(16);
		expect(element.querySelector("[data-rate]")?.textContent).toBe("16×");
		const controls = element.querySelector<HTMLElement>(
			".tp-game-header-actions",
		);
		expect(controls).toBeTruthy();
		expect(controls?.hasAttribute("inert")).toBe(false);
		const command = (name: string) =>
			controls?.querySelector<HTMLButtonElement>(
				`[data-game-command="${name}"] button`,
			);
		expect(command("redo")?.disabled).toBe(false);
		command("undo")?.click();
		expect(
			element.querySelector<HTMLInputElement>(".tp-sudoku-input")?.value,
		).toBe("");
		command("redo")?.click();
		expect(
			element.querySelector<HTMLInputElement>(".tp-sudoku-input")?.value,
		).toBe("1");
		expect(command("help")?.disabled).toBe(false);
		command("reset")?.click();
		expect(
			element.querySelector<HTMLInputElement>(".tp-sudoku-input")?.value,
		).toBe("");
		element.querySelector<HTMLElement>("[data-player=user]")?.click();
		expect(
			element.querySelector<HTMLInputElement>(".tp-sudoku-input")?.value,
		).toBe("");
		element.querySelector<HTMLElement>("[data-level=expert]")?.click();
		await vi.waitFor(() =>
			expect(forEach.mock.lastCall?.[0]).toContain("create_rated(expert,"),
		);
		expect(
			element.querySelector(".tp-sudoku-menus [data-toolbar-start] tp-button")
				?.textContent,
		).toBe("Create: Expert");
		await element.create("any", 34);
		expect(forEach.mock.lastCall?.[0]).toContain("create_target(any, 34,");
		await expect(element.create("any", 82)).rejects.toThrow(RangeError);
	});

	it("renders an attribute-authored grid and its controls", () => {
		const element = document.createElement("tp-sudoku");
		element.setAttribute("puzzle", puzzle);
		document.body.append(element);
		expect(element.querySelector(".tp-sudoku-grid")).not.toBeNull();
		expect(element.querySelector(".tp-sudoku-mode")?.textContent).toBe("Game");
		expect(
			element
				.querySelector('[data-game-command="help"]')
				?.getAttribute("label"),
		).toBe("Help");
	});

	it("keeps the entry button functional when switching Game/Note styles", () => {
		const element = document.createElement("tp-sudoku");
		element.setAttribute("puzzle", puzzle);
		document.body.append(element);
		const mode = element.querySelector<HTMLElement>("tp-button.tp-sudoku-mode");
		const button = mode?.querySelector("button");
		expect(button).toBeTruthy();
		expect(
			mode?.closest("[data-toolbar-end]")?.parentElement?.nextElementSibling,
		).toBe(element.querySelector(".tp-sudoku-grid"));
		for (const [label, variant, pressed] of [
			["Game", "brand", "false"],
			["Note", "brand", "true"],
			["Game", "brand", "false"],
		]) {
			expect(mode?.getAttribute("size")).toBe("s");
			expect(mode?.getAttribute("variant")).toBe(variant);
			expect(mode?.querySelector("[data-entry-mode-label]")?.textContent).toBe(
				label,
			);
			expect(mode?.querySelector("button")).toBe(button);
			expect(button?.getAttribute("aria-pressed")).toBe(pressed);
			button?.click();
		}
		// The last click above puts the board in Note mode.
		const firstCell = () =>
			element.querySelector<HTMLInputElement>(".tp-sudoku-input");
		const enter = (digit: string) => {
			const input = firstCell();
			if (!input) throw Error("Missing Sudoku input");
			input.value = digit;
			input.dispatchEvent(new Event("input", { bubbles: true }));
		};
		enter("2");
		expect(
			element.querySelector(".tp-sudoku-notes span:nth-child(2)")?.textContent,
		).toBe("2");
		element.querySelector<HTMLElement>('[data-game-command="reset"]')?.click();
		expect(element.querySelector(".tp-sudoku-notes")).toBeNull();
		expect(mode?.textContent).toBe("Game");
		expect(button?.getAttribute("aria-pressed")).toBe("false");
		enter("2");
		expect(firstCell()?.value).toBe("2");
		expect(element.querySelector(".tp-sudoku-notes")).toBeNull();
	});

	it("accepts list-authored rows", () => {
		const rows = puzzle
			.split("\n")
			.map((row) => `<li>${row}</li>`)
			.join("");
		document.body.innerHTML = `<tp-sudoku puzzle="invalid"><ol>${rows}</ol></tp-sudoku>`;
		expect(forEach).not.toHaveBeenCalled();
		expect(document.querySelector("tp-sudoku .tp-sudoku-grid")).not.toBeNull();
	});

	it("supports the legacy data attribute and rejects empty list rows", () => {
		const legacy = document.createElement("tp-sudoku");
		legacy.dataset.sudokuPuzzle = puzzle;
		document.body.append(legacy);
		expect(legacy.querySelector(".tp-sudoku-grid")).not.toBeNull();
		document.body.innerHTML =
			"<tp-sudoku><ul><span>ignored</span><li> </li></ul></tp-sudoku>";
		expect(document.querySelector(".tp-sudoku-error")?.textContent).toContain(
			"Empty",
		);
	});

	it("renders invalid puzzle errors", () => {
		document.body.innerHTML = '<tp-sudoku puzzle="invalid"></tp-sudoku>';
		expect(document.querySelector(".tp-sudoku-error")?.textContent).toContain(
			"Error",
		);
	});

	it("executes mode, focus, history, and every assistance action", () => {
		const element = document.createElement("tp-sudoku");
		element.setAttribute("puzzle", puzzle);
		document.body.append(element);
		element.querySelector<HTMLButtonElement>(".tp-sudoku-mode")?.click();
		element.querySelector<HTMLInputElement>(".tp-sudoku-grid input")?.focus();
		element
			.querySelector<HTMLButtonElement>(".tp-sudoku-undo")
			?.dispatchEvent(new Event("click"));
		element
			.querySelector<HTMLButtonElement>(".tp-sudoku-redo")
			?.dispatchEvent(new Event("click"));
		for (const action of [
			"show-cell",
			"show-incorrect",
			"clear-incorrect",
			"reset-game",
			"show-solution",
		]) {
			gameHelp(element, action);
		}
		const mode = element.querySelector<HTMLButtonElement>(".tp-sudoku-mode");
		expect(
			mode?.dispatchEvent(new MouseEvent("mousedown", { cancelable: true })),
		).toBe(false);
		expect(mode?.getAttribute("aria-label")).toContain("entry mode");
	});

	it.each([
		[true, "game", false, 0, 0, "Solved"],
		[false, "note", true, 2, 0, "2 incorrect boxes shown"],
		[false, "note", true, 1, 0, "1 incorrect box shown"],
		[false, "game", false, 0, 1, "1 empty cell"],
	])(
		"renders every status state",
		(complete, mode, showing, incorrect, empty, expected) => {
			const element = document.createElement("tp-sudoku");
			element.setAttribute("puzzle", puzzle);
			document.body.append(element);
			const internal = element as unknown as {
				engine: unknown;
				updateStatus(): void;
			};
			internal.engine = {
				getValidation: () => ({ isComplete: complete }),
				getEntryMode: () => mode,
				canUndo: () => true,
				canRedo: () => false,
				countIncorrectCells: () => incorrect,
				countEmptyCells: () => empty,
				isShowingIncorrectCells: () => showing,
			};
			internal.updateStatus();
			expect(element.querySelector(".tp-sudoku-status")?.textContent).toContain(
				expected,
			);
		},
	);
});
