import { readFileSync } from "node:fs";
import { afterEach, expect, it } from "vitest";
import "./suguru.js";
import { parsePuzzle, rowLabel } from "./puzzle.js";

afterEach(() => document.body.replaceChildren());
it("plays the documented seven-by-five puzzle, preserving its seven givens through reset, undo and redo", () => {
	document.body.innerHTML = readFileSync(
		"public/docs/components/suguru/examples/introduction.html",
		"utf8",
	);
	const game = document.querySelector("tp-suguru");
	if (!game) throw Error("Missing board");
	const fields = Array.from(
		game.querySelectorAll(".tp-suguru-board input"),
	) as HTMLInputElement[];
	expect(fields).toHaveLength(35);
	expect(new Set(fields.map((f) => f.dataset.regionColor))).toEqual(
		new Set(["success", "danger", "warning", "info"]),
	);
	for (const [i, field] of fields.entries()) {
		for (const [neighbour, boundary] of [
			[i % 5 ? fields[i - 1] : undefined, "left"],
			[fields[i - 5], "top"],
		] as const) {
			if (neighbour)
				expect(
					field.dataset.regionColor !== neighbour.dataset.regionColor,
				).toBe(field.classList.contains(boundary));
		}
	}
	expect(fields.filter((f) => f.readOnly)).toHaveLength(7);
	const enter = (field: HTMLInputElement, value: string) => {
		field.value = value;
		field.dispatchEvent(new Event("input"));
	};
	const editable = fields[1];
	if (!editable) throw Error("Missing editable cell");
	enter(editable, "5");
	expect(editable.getAttribute("aria-invalid")).toBe("true");
	enter(editable, "2");
	expect(editable.getAttribute("aria-invalid")).toBe("false");
	game.querySelector<HTMLElement>('[data-game-command="undo"]')?.click();
	expect(editable.value).toBe("5");
	game.redo();
	expect(editable.value).toBe("2");
	game.undo();
	enter(editable, "1");
	game.redo();
	expect(editable.value).toBe("1");
	const solution = "32143143215215314342352151434225151";
	for (const [index, field] of fields.entries())
		if (!field.readOnly) enter(field, solution.charAt(index));
	expect(game.querySelector("[role=status]")?.textContent).toBe(
		"Puzzle solved.",
	);
	game.reset();
	expect(fields.filter((f) => !!f.value)).toHaveLength(7);
});
it("closes a rectangle and includes the intermediate cells on each segment", () => {
	const { sizes } = parsePuzzle(["1234!5"], ["a1a5"]);
	expect(sizes).toEqual([5]);
});
it.each([
	[["1.", "21"], ["a1b2"], "digits"],
	[["1", "12"], ["a1"], "width"],
	[["12"], ["a1a3"], "outside"],
	[["12"], ["a1a2", "a1"], "overlap"],
	[["12"], ["a1"], "Every cell"],
	[["12", "21"], ["a1b2", "a2b1"], "connected"],
	[["12", "21"], ["a1a2", "b1b2"], "Touching"],
	[["11"], ["a1a2"], "through its size"],
	[["123451"], ["a1a6"], "five"],
] as const)("rejects invalid puzzles %j", (rows, blocks, error) =>
	expect(() => parsePuzzle([...rows], [...blocks])).toThrow(error),
);
it("supports multi-letter row names and independently mounted board dimensions", async () => {
	expect(rowLabel(26)).toBe("aa");
	const game = document.createElement("tp-suguru");
	document.body.append(game);
	game.insertAdjacentHTML(
		"beforeend",
		"<ol><li>1!2</li></ol><ol><li>a1a2</li></ol>",
	);
	await Promise.resolve();
	expect(game.querySelectorAll(".tp-suguru-board input")).toHaveLength(2);
	expect(parsePuzzle(["1!2"], ["a1a2"]).sizes).toEqual([2]);
});

it("wraps around clues, toggles notes and undoes grouped assistance", () => {
	document.body.innerHTML = readFileSync(
		"public/docs/components/suguru/examples/introduction.html",
		"utf8",
	);
	const game = document.querySelector("tp-suguru");
	if (!game) throw Error("Missing Suguru");
	const cell = (coord: string) => {
		const field = game.querySelector<HTMLInputElement>(
			`input[aria-label^="${coord},"]`,
		);
		if (!field) throw Error(`Missing cell ${coord}`);
		return field;
	};
	const press = (key: string) =>
		document.activeElement?.dispatchEvent(
			new KeyboardEvent("keydown", { key, bubbles: true, cancelable: true }),
		);
	const neighbors = () =>
		Array.from(
			game.querySelectorAll("input.current-neighbor"),
			(field) => field.getAttribute("aria-label")?.split(",")[0],
		);
	cell("b2").focus();
	expect(neighbors()).toEqual(["a1", "a2", "a3", "b1", "b3", "c1", "c2", "c3"]);
	cell("a2").focus();
	expect(neighbors()).toEqual(["a1", "a3", "b1", "b2", "b3"]);
	press("ArrowLeft");
	expect(document.activeElement).toBe(cell("a5"));
	expect(neighbors()).toEqual(["a4", "b4", "b5"]);
	press("ArrowDown");
	expect(document.activeElement).toBe(cell("b5"));
	press("ArrowRight");
	expect(document.activeElement).toBe(cell("b1"));
	const mode = game.querySelector<HTMLButtonElement>("tp-button button");
	mode?.click();
	expect(mode?.textContent).toContain("Note");
	press("2");
	press("3");
	press("2");
	expect(cell("b1").placeholder).toBe("3");
	expect(cell("b1").value).toBe("");
	press("Backspace");
	expect(cell("b1").placeholder).toBe("");
	game.undo();
	expect(cell("b1").placeholder).toBe("3");
	mode?.click();
	press("5");
	cell("a2").focus();
	press("5");
	game.toggleHelp();
	const assist = (id: string) =>
		game.querySelector<HTMLElement>(`[data-game-help="${id}"]`)?.click();
	assist("show-incorrect");
	expect(game.querySelectorAll("input.incorrect")).toHaveLength(2);
	game.toggleHelp();
	assist("clear-incorrect");
	expect(cell("b1").value).toBe("");
	game.undo();
	expect(cell("a2").value).toBe("5");
	expect(cell("b1").value).toBe("5");
	game.toggleHelp();
	assist("show-cell");
	expect(cell("a2").value).toBe("2");
	game.toggleHelp();
	assist("show-solution");
	expect(game.querySelector("[role=status]")?.textContent).toBe(
		"Puzzle solved.",
	);
	game.undo();
	expect(cell("b1").value).toBe("5");
});
