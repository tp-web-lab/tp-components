import { afterEach, describe, expect, it, vi } from "vitest";
import { gameHelp } from "../../utilities/game-header-test-helpers.js";
import "./yakazu.js";
import { TpYakazu } from "./yakazu.js";
import * as prolog from "./yakazu-prolog.js";

afterEach(() => document.body.replaceChildren());

const rows = [
	"25431#9#4!",
	"1#1524673",
	"#13!2#12#2",
	"2#563274!1",
	"12674385!#",
	"34!21!5#1!2#",
	"#1#412563",
	"2!31#2!#312",
	"1#21#2431",
];

describe("<tp-yakazu>", () => {
	it("creates a basic puzzle when no rows are supplied", async () => {
		const generate = vi
			.spyOn(prolog, "generateYakazu")
			.mockResolvedValueOnce({ level: "basic", puzzle: rows.join("\n") });
		const element = document.createElement("tp-yakazu");
		document.body.append(element);
		expect(element).toBeInstanceOf(TpYakazu);
		await vi.waitFor(() =>
			expect(element.textContent).toContain("Create: Basic"),
		);
		expect(generate).toHaveBeenCalledWith("basic", undefined);
		generate.mockRestore();
		expect(element.querySelectorAll(".tp-yakazu-cell")).toHaveLength(81);
		expect(element.querySelector(".tp-yakazu-playback")).toBeNull();
	});

	it("renders a data-authored grid with labelled controls", () => {
		const element = document.createElement("tp-yakazu");
		element.dataset.yakazuPuzzle = rows.join("\n");
		document.body.append(element);
		expect(element.querySelector(".tp-yakazu-grid")).not.toBeNull();
		expect(
			element
				.querySelector('[data-game-command="help"]')
				?.getAttribute("label"),
		).toBe("Help");
	});

	it("keeps the brand variant when switching between Game and Note", () => {
		const element = document.createElement("tp-yakazu");
		element.dataset.yakazuPuzzle = rows.join("\n");
		document.body.append(element);
		const mode = element.querySelector<HTMLElement>("tp-button.tp-yakazu-mode");
		const button = mode?.querySelector("button");
		expect(button).toBeTruthy();
		for (const [label, pressed] of [
			["Game", "false"],
			["Note", "true"],
			["Game", "false"],
		]) {
			expect(mode?.getAttribute("size")).toBe("s");
			expect(mode?.getAttribute("variant")).toBe("brand");
			expect(mode?.querySelector("[data-entry-mode-label]")?.textContent).toBe(
				label,
			);
			expect(mode?.querySelector("button")).toBe(button);
			expect(button?.getAttribute("aria-pressed")).toBe(pressed);
			button?.click();
		}
	});

	it("accepts list-authored rows", () => {
		document.body.innerHTML = `<tp-yakazu><ol>${rows.map((row) => `<li>${row}</li>`).join("")}</ol></tp-yakazu>`;
		expect(document.querySelector("tp-yakazu .tp-yakazu-grid")).not.toBeNull();
	});

	it("rejects empty list rows and invalid puzzle data", () => {
		document.body.innerHTML =
			"<tp-yakazu><ul><span>ignored</span><li> </li></ul></tp-yakazu>";
		expect(document.querySelector(".tp-yakazu-error")?.textContent).toContain(
			"Empty",
		);
		document.body.innerHTML =
			'<tp-yakazu data-yakazu-puzzle="invalid"></tp-yakazu>';
		expect(document.querySelector(".tp-yakazu-error")?.textContent).toContain(
			"Error",
		);
	});

	it("executes mode, focus, history, and every assistance action", () => {
		const element = document.createElement("tp-yakazu");
		element.dataset.yakazuPuzzle = rows.join("\n");
		document.body.append(element);
		element.querySelector<HTMLButtonElement>(".tp-yakazu-mode")?.click();
		element.querySelector<HTMLInputElement>(".tp-yakazu-grid input")?.focus();
		element
			.querySelector<HTMLButtonElement>(".tp-yakazu-undo")
			?.dispatchEvent(new Event("click"));
		element
			.querySelector<HTMLButtonElement>(".tp-yakazu-redo")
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
		expect(element.querySelector(".tp-yakazu-status")?.textContent).toContain(
			"Solved",
		);
		const mode = element.querySelector<HTMLButtonElement>(".tp-yakazu-mode");
		expect(
			mode?.dispatchEvent(new MouseEvent("mousedown", { cancelable: true })),
		).toBe(false);
		expect(mode?.getAttribute("aria-label")).toContain("entry mode");
	});

	it.each([
		[true, "game", false, 0, 0, "Solved"],
		[false, "note", true, 1, 0, "1 incorrect box shown"],
		[false, "note", true, 2, 0, "2 incorrect boxes shown"],
		[false, "game", false, 0, 2, "2 empty cells"],
	])(
		"renders every status state",
		(complete, mode, showing, incorrect, empty, expected) => {
			const element = document.createElement("tp-yakazu");
			element.dataset.yakazuPuzzle = rows.join("\n");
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
			expect(element.querySelector(".tp-yakazu-status")?.textContent).toContain(
				expected,
			);
		},
	);
});
