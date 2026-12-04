import { readFileSync } from "node:fs";
import { afterEach, expect, it } from "vitest";
import "./logiku.js";
import { readScene } from "./scene.js";

const folder = "public/docs/components/logiku/examples/";
const intro = readFileSync(`${folder}introduction.html`, "utf8");
afterEach(() => document.body.replaceChildren());
it("solves the introductory case and supports keyboard play, undo, redo and reset", async () => {
	document.body.innerHTML = intro;
	await Promise.resolve();
	const game = document.querySelector("tp-logiku");
	if (!game) throw Error("Missing game");
	expect(game.querySelectorAll(".tp-logiku-tile")).toHaveLength(9);
	expect(game.querySelectorAll(".tp-logiku-opening.door")).toHaveLength(2);
	expect(game.place("A", "a2")).toBe(false);
	game
		.querySelector("button[title^='a1,']")
		?.dispatchEvent(new KeyboardEvent("keydown", { key: "a", bubbles: true }));
	expect(game.place("B", "a3")).toBe(false);
	expect(game.place("B", "c3")).toBe(true);
	expect(game.place("V", "b2")).toBe(true);
	const tiles = game.querySelectorAll<HTMLButtonElement>(".tp-logiku-tile");
	const checklist = game.querySelector("tp-checkbox-list");
	const checks = checklist?.querySelectorAll<HTMLInputElement>(
		"input[type=checkbox]",
	);
	expect(checks).toHaveLength(3);
	expect(
		Array.from(
			game.querySelectorAll<HTMLLIElement>(
				"tp-checkbox-list > ol[type=A] > li",
			),
			(item) => item.value,
		),
	).toEqual([1, 2, 22]);
	checks?.[0]?.click();
	expect(checks?.[0]?.checked).toBe(true);
	const notes = game.querySelectorAll<HTMLButtonElement>(".tp-logiku-note");
	expect(notes).toHaveLength(9);
	expect(
		Array.from(notes, (cell) => cell.classList.contains("is-blocked")),
	).toEqual(Array.from(tiles, (cell) => cell.disabled));
	expect(notes[1]?.getAttribute("aria-label")).toContain("Plant (blocked)");
	expect(game.querySelector(":scope > label select")).toBeNull();
	expect(notes[0]?.querySelector("tp-icon")?.getAttribute("name")).toBe("a");
	expect(
		tiles[0]?.querySelector("tp-icon[library=letters][name=a]"),
	).toBeTruthy();
	expect(
		tiles[4]?.querySelector("tp-icon[library=letters][name=v]"),
	).toBeTruthy();
	tiles[0]?.focus();
	tiles[0]?.dispatchEvent(
		new KeyboardEvent("keydown", { key: "ArrowRight", bubbles: true }),
	);
	expect(document.activeElement).toBe(tiles[2]);
	expect(game.querySelector(".tp-logiku-tile.is-selected")).toBe(tiles[2]);
	expect(tiles[0]?.classList.contains("is-selected")).toBe(false);
	for (const grid of [tiles, notes]) {
		grid[0]?.focus();
		for (const [key, index] of [
			["ArrowRight", 2],
			["ArrowRight", 0],
			["ArrowLeft", 2],
			["ArrowDown", 8],
			["ArrowDown", 2],
			["ArrowUp", 8],
			["ArrowUp", 2],
		] as const) {
			document.activeElement?.dispatchEvent(
				new KeyboardEvent("keydown", { key, bubbles: true }),
			);
			expect(document.activeElement).toBe(grid[index]);
		}
	}
	const field = notes[1];
	if (!field) throw Error("Missing notes field");
	expect(field.textContent).toBe("×");
	field.focus();
	field.dispatchEvent(
		new KeyboardEvent("keydown", { key: "ArrowDown", bubbles: true }),
	);
	expect(document.activeElement).toBe(notes[4]);
	const status = game.querySelector("[role=status]");
	expect(status?.textContent).toContain("The murderer is A");
	game.undo();
	expect(status?.textContent).toContain("2 / 3");
	game.redo();
	expect(status?.textContent).toContain("Case solved");
	expect(field.textContent).toBe("×");
	game.reset();
	expect(checks?.[0]?.checked).toBe(false);
	expect(field.textContent).toBe("");
	const mode = game.querySelector<HTMLElement>(".tp-logiku-mode");
	expect(mode?.getAttribute("section")).toBe("start");
	expect(
		Array.from(
			game.querySelectorAll(".tp-logiku-notepad tp-icon-button[section=end]"),
			(button) => button.getAttribute("name"),
		),
	).toEqual(["refresh", "undo", "redo"]);
	mode?.click();
	const first = notes[0];
	if (!first) throw Error("Missing first note cell");
	first.focus();
	expect(game.querySelectorAll(".tp-logiku-note.is-related")).toHaveLength(5);
	for (const key of ["A", "B", "A"])
		first.dispatchEvent(new KeyboardEvent("keydown", { key, bubbles: true }));
	expect(first.querySelectorAll("tp-icon")).toHaveLength(1);
	expect(first.querySelector("tp-icon")?.getAttribute("name")).toBe("b");
	game.enterNoteCell("B", "a1");
	expect(first.querySelector("tp-icon")).toBeNull();
	game.undo();
	expect(first.querySelector("tp-icon")?.getAttribute("name")).toBe("b");
	game.moveSelection("ArrowRight", true);
	expect(document.activeElement).toBe(notes[2]);
	game.selectTile("a1", true);
	expect(document.activeElement).toBe(first);
	mode?.click();
	first.click();
	expect(field.textContent).toBe("");
	first.dispatchEvent(
		new KeyboardEvent("keydown", { key: "v", bubbles: true }),
	);
	expect(first.querySelector("tp-icon")?.getAttribute("name")).toBe("v");
	expect(game.querySelector(".tp-logiku-object.tp-logiku-rug")).toBeTruthy();
	expect(field.textContent).toBe("×");
	expect(notes[3]?.textContent).toBe("×");
	expect(notes[4]?.textContent).toBe("");
	const noteCommand = (name: string) =>
		game.querySelector<HTMLElement>(
			`.tp-logiku-notepad tp-icon-button[name="${name}"]`,
		);
	first.dispatchEvent(
		new KeyboardEvent("keydown", { key: "a", bubbles: true }),
	);
	expect(first.querySelector("tp-icon")?.getAttribute("name")).toBe("a");
	expect(tiles[0]?.querySelector("tp-icon")?.getAttribute("color")).toBe(
		"currentColor",
	);
	noteCommand("undo")?.click();
	expect(first.querySelector("tp-icon")?.getAttribute("name")).toBe("v");
	noteCommand("redo")?.click();
	expect(first.querySelector("tp-icon")?.getAttribute("name")).toBe("a");
	noteCommand("undo")?.click();
	game.undo();
	expect(field.textContent).toBe("");
	expect(first.querySelector("tp-icon")?.getAttribute("name")).toBe("b");
	expect(status?.textContent).toContain("0 / 3");
	noteCommand("refresh")?.click();
	expect(first.querySelector("tp-icon")).toBeNull();
	expect(noteCommand("undo")?.hasAttribute("disabled")).toBe(true);
	const official = tiles[0];
	if (!official) throw Error("Missing official tile");
	official.click();
	expect(document.activeElement).toBe(official);
	expect(game.querySelector(".tp-logiku-tile.is-selected")).toBe(official);
	expect(first.querySelector("tp-icon")).toBeNull();
	for (const key of ["b", "v", "Delete"]) {
		official.dispatchEvent(
			new KeyboardEvent("keydown", { key, bubbles: true }),
		);
		const expected = key === "Delete" ? null : key;
		for (const tile of [first, official])
			expect(tile.querySelector("tp-icon")?.getAttribute("name") ?? null).toBe(
				expected,
			);
	}
	const suspects = [..."ABCDEFGHIJKL"]
		.map((id) => `<dt>${id}</dt><dd>Clue</dd>`)
		.join("");
	document.body.innerHTML = `<tp-logiku><dl><dt>Hall</dt><dd>a1a13m13m1</dd></dl><dl></dl><dl>${suspects}</dl></tp-logiku>`;
	const large = document.querySelector("tp-logiku");
	large?.querySelector<HTMLElement>(".tp-logiku-mode")?.click();
	const cell = large?.querySelector<HTMLButtonElement>(".tp-logiku-note");
	if (!cell) throw Error("Missing 13-person notes grid");
	cell.click();
	for (const key of "ABCDEFGHIJKLV")
		cell.dispatchEvent(new KeyboardEvent("keydown", { key, bubbles: true }));
	expect(cell.querySelectorAll(".tp-logiku-candidates tp-icon")).toHaveLength(
		13,
	);
});
it("reads all 81 cells from the photographed floor plan, including each room boundary", () => {
	const template = document.createElement("template");
	template.innerHTML = readFileSync(`${folder}examples.html`, "utf8");
	const game = template.content
		.querySelector("template")
		?.content.querySelector("tp-logiku[lang=en]");
	if (!(game instanceof HTMLElement)) throw Error("Missing restaurant case");
	const scene = readScene(game);
	expect(scene.extras).toEqual([]);
	expect(scene.requireAllRooms).toBe(false);
	const names = [
		"Restroom",
		"Dining room",
		"Kitchen",
		"Terrace",
		"VIP area",
		"Sea",
	];
	const rows = [
		"000112222",
		"000112222",
		"111111122",
		"111111122",
		"111111133",
		"333333333",
		"333333333",
		"444433355",
		"444455555",
	];
	expect(scene.tiles.map((t) => names.indexOf(t.room)).join("")).toBe(
		rows.join(""),
	);
	expect(scene.tiles.find((t) => t.coord === "a3")?.blocked).toBe(true);
	expect(scene.clues.get("V")).toContain("alone with the murderer");
	expect(scene.clues.size).toBe(9);
	expect(Object.fromEntries(scene.key)).toEqual({
		A: "g9",
		B: "b7",
		C: "d5",
		D: "h4",
		E: "a2",
		F: "i1",
		G: "c8",
		H: "f6",
		V: "e3",
	});
	document.body.append(game);
	expect(game.textContent).not.toContain("No room was empty.");
	for (const [id, coord] of scene.key)
		document.querySelector("tp-logiku")?.place(id, coord);
	expect(game.querySelector("[role=status]")?.textContent).toBe(
		"Case solved. The murderer is C.",
	);
});
it("reads explicit furniture, assertions and optional solutions, rejecting invalid keys", async () => {
	const template = document.createElement("template");
	template.innerHTML = intro;
	const host = template.content.querySelector("tp-logiku");
	if (!host) throw Error("Missing investigation");
	const parse = (text: string) => {
		host.innerHTML = text;
		return readScene(host);
	};
	const source = host.innerHTML
		.replace("Armchair", "Hammock:🏖️")
		.replace("Plant", "Vase:🏺")
		.replace(
			"<dt>Solution</dt>",
			"<dt>Assertions</dt><dd><ul><li>One person was seated.</li></ul></dd><dt>Solution</dt>",
		);
	expect(parse(source).tiles[0]).toMatchObject({
		object: "Hammock",
		icon: "🏖️",
		blocked: false,
	});
	expect(parse(source).tiles[1]).toMatchObject({
		object: "Vase",
		icon: "🏺",
		blocked: true,
	});
	expect(parse(source).extras).toEqual(["One person was seated."]);
	const playable = document.createElement("tp-logiku");
	playable.innerHTML = source;
	document.body.append(playable);
	await Promise.resolve();
	const assertion = Array.from(
		playable.querySelectorAll("tp-checkbox-list label"),
	).find((label) => label.textContent.includes("One person was seated."));
	const check = assertion?.querySelector("input");
	check?.click();
	expect(check?.checked).toBe(true);
	expect(playable.querySelector("[role=status]")?.textContent).toContain(
		"0 / 3",
	);
	const emptyAssertions = source.replace(
		"<ul><li>One person was seated.</li></ul>",
		"",
	);
	host.setAttribute("all-rooms", "");
	expect(parse(emptyAssertions).extras).toEqual([]);
	expect(parse(emptyAssertions).requireAllRooms).toBe(false);
	expect(
		parse(source.replace("One person was seated.", "No room was empty."))
			.requireAllRooms,
	).toBe(true);
	const dashed = source.replace(
		/<ul>\s*<li>a1<\/li>[\s\S]*?<\/ul>/,
		"<ul>\n- a1\n- c3\n- b2 <!-- V -->\n</ul>",
	);
	expect(parse(dashed).key.get("V")).toBe("b2");

	expect(() => parse(source.replace("Vase:🏺", "Vase"))).toThrow(
		/Unknown object/,
	);
	for (const [before, after] of [
		["c3", "c1"],
		["c3", "a3"],
		["b2", "a2"],
		["b2", "b1"],
	]) {
		const invalid = source.replace(`<li>${before}</li>`, `<li>${after}</li>`);
		expect(() => parse(invalid)).toThrow();
	}
	expect(() =>
		parse(
			source
				.replace("<li>a1</li>", "<li>a3</li>")
				.replace("<li>c3</li>", "<li>c1</li>")
				.replace("<li>b2</li>", "<li>b3</li>"),
		),
	).toThrow();
	expect(() =>
		parse(
			source.replace(
				/<ul>\s*<li>a1<\/li>[\s\S]*?<\/ul>/,
				"<ul><li>a1</li><li>b2</li><li>c3</li></ul>",
			),
		),
	).toThrow(/victim/);
	expect(
		parse(source.replace(/<dt>Solution<\/dt>[\s\S]*?<\/ul>\s*<\/dd>/, "")).key
			.size,
	).toBe(0);
});

it("plays a case with two custom objects and a checkable assertion", async () => {
	const template = document.createElement("template");
	template.innerHTML = readFileSync(`${folder}examples.html`, "utf8");
	const example = template.content
		.querySelector("template")
		?.content.querySelector('[role="example"][label="Dock investigation"]')
		?.querySelector("tp-logiku");
	if (!example) throw Error("Missing dock investigation example");
	const game = document.importNode(example, true);
	document.body.append(game);
	await Promise.resolve();

	const tile = (coord: string) =>
		game.querySelector<HTMLButtonElement>(
			`.tp-logiku-tile[title^="${coord},"]`,
		);
	expect(tile("a1")?.querySelector(".tp-logiku-object")?.textContent).toBe(
		"🛶",
	);
	expect(tile("a2")?.querySelector(".tp-logiku-object")?.textContent).toBe(
		"⚓",
	);
	expect(tile("a2")?.disabled).toBe(true);
	expect(game.place("A", "a2")).toBe(false);
	expect(game.place("A", "a1")).toBe(true);

	const assertion = game.querySelector("tp-checkbox-list li:not([value])");
	expect(assertion?.textContent).toBe("The victim was south of the canoe.");
	const checkbox = assertion?.querySelector("input");
	expect(checkbox?.checked).toBe(false);
	checkbox?.click();
	expect(checkbox?.checked).toBe(true);
	expect(game.place("V", "b2")).toBe(true);
	expect(game.querySelector("[role=status]")?.textContent).toBe(
		"Case solved. The murderer is A.",
	);
});

it("assists from either grid and keeps assisted moves undoable", async () => {
	document.body.innerHTML = intro;
	await Promise.resolve();
	const game = document.querySelector("tp-logiku");
	if (!game) throw Error("Missing game");
	const assist = (id: string) => {
		game.querySelector<HTMLElement>('[data-game-command="help"]')?.click();
		const item = game.querySelector<HTMLElement>(`[data-game-help="${id}"]`);
		expect(item?.getAttribute("aria-disabled")).toBe("false");
		item?.click();
	};
	game.place("B", "a1");
	assist("show-incorrect");
	expect(game.querySelectorAll("[aria-invalid=true]")).toHaveLength(2);
	assist("clear-incorrect");
	expect(game.querySelector("[role=status]")?.textContent).toContain("0 / 3");
	game.undo();
	game
		.querySelector<HTMLButtonElement>('.tp-logiku-tile[title^="a1,"]')
		?.focus();
	assist("show-cell");
	expect(game.querySelector('.tp-logiku-tile [data-person="A"]')).toBeTruthy();
	game.querySelector("details")?.setAttribute("open", "");
	game
		.querySelector<HTMLButtonElement>('.tp-logiku-note[title^="b1,"]')
		?.focus();
	assist("show-cell");
	expect(game.querySelector("[role=status]")?.textContent).toContain("empty");
	assist("show-solution");
	expect(game.querySelector("[role=status]")?.textContent).toContain(
		"Case solved.",
	);
	game.undo();
	expect(game.querySelector("[role=status]")?.textContent).toContain("1 / 3");
	game.redo();
	expect(game.querySelector("[role=status]")?.textContent).toContain(
		"Case solved.",
	);
	game.querySelector<HTMLElement>('[data-game-command="help"]')?.click();
	game.querySelector<HTMLElement>('[data-game-help="rules"]')?.click();
	const sections = game.querySelectorAll(
		".tp-game-rules [data-tp-drawer-content] > section",
	);
	expect(
		Array.from(sections, (section) => section.querySelector("h3")?.textContent),
	).toEqual(["Objectives", "Rules"]);
	expect(sections[0]?.querySelector("p")?.textContent).toContain(
		"Identify the murderer",
	);
	expect(sections[1]?.querySelectorAll("li")).toHaveLength(3);
});
