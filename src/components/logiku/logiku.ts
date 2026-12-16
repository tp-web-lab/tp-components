/** @module components/logiku */
// tp-docgen:dependencies:start
/**
 * @tp-dependency tp-base
 * @summary Shared base class for tp-* components.
 */
/**
 * @tp-dependency tp-button
 * @summary Button component that supports native button and link rendering.
 */
/**
 * @tp-dependency tp-checkbox-list
 * @summary Transforms a list into a group of checkboxes.
 */
/**
 * @tp-dependency tp-chronometer
 * @summary Chronometer component with play, pause and stop controls.
 */
/**
 * @tp-dependency tp-color
 * @summary Brand color preset controller scoped to the containing element.
 */
/**
 * @tp-dependency tp-divider
 * @summary Visual separator for menus, dropdowns, toolbars, and layouts.
 */
/**
 * @tp-dependency tp-drawer
 * @summary Drawer overlay component.
 */
/**
 * @tp-dependency tp-dropdown
 * @summary Dropdown menu component.
 */
/**
 * @tp-dependency tp-fullscreen
 * @summary Fullscreen controller button.
 */
/**
 * @tp-dependency tp-icon
 * @summary SVG icon component with inline, URL, and registry sources.
 */
/**
 * @tp-dependency tp-icon-button
 * @summary Accessible icon button component.
 */
/**
 * @tp-dependency tp-theme
 * @summary Parent-scoped light/dark/auto theme controller with embedded UI.
 */
/**
 * @tp-dependency tp-toolbar
 * @summary Sticky toolbar with start / center / end sections,
 */
// tp-docgen:dependencies:end

import {
	gameActivity,
	mountGameHeader,
	resetGameClock,
	showGameRules,
	toggleGameHelp,
	updateGameHeader,
} from "../../utilities/game-header.js";
import "../icon/icon.js";
import "../button/button.js";
import "../checkbox-list/checkbox-list.js";
import "../icon-button/icon-button.js";
import "../toolbar/toolbar.js";
import { TpRenderable } from "../base/base.js";
import style from "./logiku.css?inline";
import { readScene } from "./scene.js";

function letterIcon(id: string) {
	const icon = document.createElement("tp-icon");
	icon.setAttribute("library", "letters");
	icon.setAttribute("color", "currentColor");
	icon.setAttribute("name", id.toLowerCase());
	icon.setAttribute("aria-label", id);
	return icon;
}

const directions: Record<string, readonly [number, number]> = {
	ArrowUp: [-1, 0],
	ArrowDown: [1, 0],
	ArrowLeft: [0, -1],
	ArrowRight: [0, 1],
};

function enableArrowNavigation(
	grid: HTMLElement,
	move: (key: string, index: number) => void,
) {
	const cells = Array.from(grid.children) as (
		| HTMLButtonElement
		| HTMLInputElement
	)[];
	const canNavigate = (cell: HTMLButtonElement | HTMLInputElement) =>
		!cell.disabled && !cell.classList.contains("is-blocked");
	let entry = cells.find(canNavigate);
	for (const cell of cells) cell.tabIndex = cell === entry ? 0 : -1;
	grid.addEventListener("focusin", (event) => {
		const cell = event.target;
		if (
			!(
				cell instanceof HTMLButtonElement || cell instanceof HTMLInputElement
			) ||
			cell.parentElement !== grid
		)
			return;
		if (entry) {
			entry.tabIndex = -1;
			entry.classList.remove("is-selected");
		}
		cell.classList.add("is-selected");
		cell.tabIndex = 0;
		entry = cell;
	});

	grid.addEventListener("keydown", (event) => {
		if (
			!Object.hasOwn(directions, event.key) ||
			event.altKey ||
			event.ctrlKey ||
			event.metaKey ||
			event.shiftKey
		)
			return;
		const target = event.target;
		if (
			!(
				target instanceof HTMLButtonElement ||
				target instanceof HTMLInputElement
			)
		)
			return;
		const index = cells.indexOf(target);
		if (index < 0) return;
		event.preventDefault();
		move(event.key, index);
	});
}

/**
 * The custom `<tp-logiku>` element displays a room-based detective puzzle in which players place suspects and identify the murderer.
 *
 * @summary Displays a room-based detective puzzle in which players place suspects and identify the murderer.
 * @tagname tp-logiku
 * @accessibility Labels placement controls, exposes the notes mode as a pressed state and marks incorrect placements as invalid.
 * @accessibilityresponsibility Give each character a distinct identifier and explain the clues in text.
 * @attr {boolean} all-rooms = false - Requires an occupant in each room when using legacy positional lists.
 * @cssprop [--tp-logiku-cell-size=4em] Preferred side length of a floor tile.
 * @cssprop [--tp-logiku-clue-icon-size=1.5em] Character icon size in the clue list.
 * @cssprop [--tp-logiku-clock-size=0.85rem] Game clock size.
 * @cssprop [--tp-logiku-game-icon-size=2em] Game header icon size.
 * @keyboard {Arrow keys} Move to the next available cell, wrapping within the row or column in either grid.
 * @keyboard {A–L/V} Place the corresponding person on the focused tile.
 * @keyboard {Backspace/Delete} Clear the focused tile.
 * @example
 * <tp-logiku>
 *   <dl>
 *     <dt>Zones</dt>
 *     <dd>
 *       <dl>
 *         <dt>Study</dt>
 *         <dd>a1a2c2c1</dd>
 *         <dt>Gallery</dt>
 *         <dd>a3c3</dd>
 *       </dl>
 *     </dd>
 *     <dt>Permitted</dt>
 *     <dd>
 *       <dl>
 *         <dt>Armchair</dt>
 *         <dd>a1</dd>
 *         <dt>Rug</dt>
 *         <dd>b2</dd>
 *       </dl>
 *     </dd>
 *     <dt>Blocked</dt>
 *     <dd>
 *       <dl>
 *         <dt>Plant</dt>
 *         <dd>a2</dd>
 *         <dt>Table</dt>
 *         <dd>b3</dd>
 *       </dl>
 *     </dd>
 *     <dt>Clues</dt>
 *     <dd>
 *       <dl>
 *         <dt>A</dt>
 *         <dd>I was sitting in the armchair.</dd>
 *         <dt>B</dt>
 *         <dd>I was in the gallery.</dd>
 *       </dl>
 *     </dd>
 *     <dt>Openings</dt>
 *     <dd>
 *       <dl>
 *         <dt>Door</dt>
 *         <dd>b2:E</dd>
 *         <dt>Window</dt>
 *         <dd>a1:N</dd>
 *       </dl>
 *     </dd>
 *     <dt>Solution</dt>
 *     <dd>
 *       <ul>
 *         <li>a1</li>
 *         <li>c3</li>
 *         <li>b2</li>
 *       </ul>
 *     </dd>
 *   </dl>
 * </tp-logiku>
 */
export class TpLogiku extends TpRenderable {
	protected static override readonly componentStyle = {
		id: "tp-logiku-styles",
		cssText: style,
	};
	private scene?: ReturnType<typeof readScene>;
	private readonly checklist = document.createElement("tp-checkbox-list");
	private readonly feedback = document.createElement("p");
	private readonly markers = new Map<string, HTMLElement>();
	private readonly noteCells = new Map<string, HTMLButtonElement>();
	private readonly modeButton = document.createElement("tp-button");
	private readonly modeText = document.createElement("span");
	private readonly noteUndo = document.createElement("tp-icon-button");
	private readonly noteRedo = document.createElement("tp-icon-button");
	private noteMode = false;
	private selectedCoord?: string;
	private states = [
		{
			placements: new Map<string, string>(),
			candidates: new Map<string, string>(),
		},
	];
	private turn = 0;
	private readonly observer = new MutationObserver(() => this.render());
	protected override connectedCallback(): void {
		super.connectedCallback();
		if (!this.scene) this.render();
	}
	protected disconnectedCallback(): void {
		this.observer.disconnect();
	}
	protected override render(): void {
		this.observer.disconnect();
		try {
			this.scene = readScene(this);
		} catch (error) {
			this.feedback.setAttribute("data-tp-generated", "");
			this.feedback.textContent =
				error instanceof Error ? error.message : String(error);
			this.append(this.feedback);
			this.observer.observe(this, {
				childList: true,
				subtree: true,
				characterData: true,
			});
			return;
		}
		const scene = this.scene;
		const header = document.createElement("div"),
			board = document.createElement("div");
		board.className = "tp-logiku-board";
		board.style.setProperty("--tp-logiku-columns", String(scene.width));
		const notes = document.createElement("details");
		const summary = document.createElement("summary");
		summary.textContent = "Notes grid";
		const notesGrid = board.cloneNode(false) as HTMLElement;
		notesGrid.classList.add("tp-logiku-notes");
		this.modeButton.append(this.modeText);
		this.modeButton.className = "tp-logiku-mode";
		this.modeButton.setAttribute("size", "s");
		this.modeButton.addEventListener("click", () =>
			this.setNoteMode(!this.noteMode),
		);
		notes.className = "tp-logiku-notepad";
		notes.style.setProperty("--tp-logiku-columns", String(scene.width));
		const toolbar = document.createElement("tp-toolbar");
		toolbar.setAttribute("aria-label", "Notes grid controls");
		toolbar.dataset.helpGroup = "Notes grid";
		this.modeButton.setAttribute("section", "start");
		toolbar.append(this.modeButton);
		for (const [control, name, label, action] of [
			[
				document.createElement("tp-icon-button"),
				"refresh",
				"Reset",
				() => this.reset(),
			],
			[this.noteUndo, "undo", "Undo", () => this.undo()],
			[this.noteRedo, "redo", "Redo", () => this.redo()],
		] as const) {
			control.name = name;
			control.label = label;
			control.setAttribute("section", "end");
			control.addEventListener("click", action);
			toolbar.append(control);
		}
		notes.append(summary, toolbar, notesGrid);
		const colors = ["info", "success", "warning", "danger"];
		for (const [index, tile] of scene.tiles.entries()) {
			const button = document.createElement("button");
			button.type = "button";
			button.className = "tp-logiku-tile";
			button.dataset.tone =
				colors[scene.rooms.indexOf(tile.room) % colors.length];
			button.setAttribute(
				"aria-label",
				[
					tile.coord,
					tile.room,
					tile.object,
					tile.blocked ? "blocked" : "",
					...[...tile.walls].map(([edge, kind]) => `${kind} ${edge}`),
				]
					.filter(Boolean)
					.join(", "),
			);
			button.title = button.getAttribute("aria-label") ?? "";
			button.disabled = tile.blocked;
			const first = scene.tiles.find((t) => t.room === tile.room) === tile;
			if (first) {
				const label = document.createElement("small");
				label.textContent = tile.room;
				button.append(label);
			}
			const symbol = document.createElement("span");
			symbol.className = "tp-logiku-object";
			symbol.textContent = tile.icon;
			if (tile.icon === "▧") symbol.classList.add("tp-logiku-rug");
			symbol.setAttribute("aria-hidden", "true");
			button.append(symbol);
			for (const [edge, other] of [
				["N", scene.tiles[index - scene.width]],
				["S", scene.tiles[index + scene.width]],
				["W", tile.col > 0 ? scene.tiles[index - 1] : undefined],
				["E", tile.col + 1 < scene.width ? scene.tiles[index + 1] : undefined],
			] as const) {
				if (other?.room !== tile.room) button.classList.add(`wall-${edge}`);
				const kind = tile.walls.get(edge);
				if (kind) {
					const mark = document.createElement("i");
					mark.className = `tp-logiku-opening ${kind} edge-${edge}`;
					button.append(mark);
				}
			}
			const note = document.createElement("button");
			note.type = "button";
			note.className = button.className.replace(
				"tp-logiku-tile",
				"tp-logiku-note",
			);
			note.classList.toggle("is-blocked", tile.blocked);
			note.title = [
				tile.coord,
				tile.room,
				tile.blocked ? `${tile.object} (blocked)` : "",
			]
				.filter(Boolean)
				.join(", ");
			this.noteCells.set(tile.coord, note);
			const highlight = () => {
				for (const other of scene.tiles) {
					const cell = this.noteCells.get(other.coord);
					cell?.classList.toggle(
						"is-related",
						other.row === tile.row || other.col === tile.col,
					);
				}
			};
			note.addEventListener("focus", () => {
				this.selectedCoord = tile.coord;
				highlight();
			});
			button.addEventListener("focus", () => {
				this.selectedCoord = tile.coord;
			});
			note.addEventListener("click", () => {
				this.selectTile(tile.coord, true);
			});
			notesGrid.append(note);
			const marker = document.createElement("strong");
			this.markers.set(tile.coord, marker);
			button.append(marker);
			button.addEventListener("click", () => this.selectTile(tile.coord));
			const onEntryKey = (event: KeyboardEvent) => {
				if (event.altKey || event.ctrlKey || event.metaKey) return;
				const id = event.key.toUpperCase();
				if (
					!scene.clues.has(id) &&
					!["Delete", "Backspace"].includes(event.key)
				)
					return;
				event.preventDefault();
				const person = scene.clues.has(id) ? id : "";
				if (event.currentTarget === note)
					this.enterNoteCell(person, tile.coord);
				else this.place(person, tile.coord, true);
			};
			button.addEventListener("keydown", onEntryKey);
			note.addEventListener("keydown", onEntryKey);
			board.append(button);
		}
		enableArrowNavigation(board, (key, index) =>
			this.moveSelection(key, false, index),
		);
		enableArrowNavigation(notesGrid, (key, index) =>
			this.moveSelection(key, true, index),
		);
		this.checklist.className = "tp-logiku-clues";
		this.checklist.setAttribute("label", "Clues and assertions");
		const itemsList = document.createElement("ol");
		itemsList.type = "A";
		for (const [id, text] of scene.clues) {
			const item = document.createElement("li");
			item.value = id.charCodeAt(0) - "A".charCodeAt(0) + 1;
			item.append(letterIcon(id), text);
			itemsList.append(item);
		}
		for (const text of scene.extras) {
			const item = document.createElement("li");
			item.textContent = text;
			itemsList.append(item);
		}
		this.checklist.replaceChildren(itemsList);
		const legend = document.createElement("p");
		legend.className = "tp-logiku-legend";
		const items = new Map(
			scene.tiles.filter((t) => t.object).map((t) => [t.object, t]),
		);
		for (const tile of items.values()) {
			if (legend.childElementCount) legend.append(" · ");
			const symbol = document.createElement("span");
			symbol.setAttribute("aria-hidden", "true");
			symbol.textContent = tile.icon;
			if (tile.icon === "▧") symbol.className = "tp-logiku-rug";
			legend.append(
				symbol,
				` ${tile.object}${tile.blocked ? " (blocked)" : ""}`,
			);
		}
		this.feedback.setAttribute("role", "status");
		const stage = document.createElement("div");
		stage.className = "tp-logiku-stage";
		stage.append(board);
		const clues = document.createElement("div");
		clues.className = "tp-logiku-information";
		clues.append(this.feedback, legend, this.checklist);
		for (const control of [header, stage, notes, clues])
			control.setAttribute("data-tp-generated", "");
		this.replaceChildren(header, stage, notes, clues);
		this.setNoteMode(false);
		mountGameHeader(this, {
			name: "Logiku",
			icon: "logiku",
			target: header,
			reset: () => this.reset(),
			undo: () => this.undo(),
			redo: () => this.redo(),
			canUndo: () => this.turn > 0,
			canRedo: () => this.turn < this.states.length - 1,
			help: () => [
				{
					id: "show-incorrect",
					label: "Show all incorrect placements",
					disabled: () => !scene.key.size,
					run: () => this.showIncorrect(),
				},
				{
					id: "clear-incorrect",
					label: "Clear incorrect placements",
					disabled: () => !scene.key.size,
					run: () => this.clearIncorrect(),
				},
				{
					id: "show-cell",
					label: "Reveal the selected tile",
					disabled: () => !scene.key.size || !this.selectedCoord,
					run: () => this.revealTile(),
				},
				{
					id: "show-solution",
					label: "Show the solution",
					disabled: () => !scene.key.size,
					run: () => this.revealSolution(),
				},
			],
		});
		this.refresh();
	}
	/** Moves focus one square in either grid, wrapping past blocked squares. */
	moveSelection(key: string, notes = false, index?: number): void {
		const direction = directions[key];
		const width = this.scene?.width;
		if (!width || !Object.hasOwn(directions, key) || !direction) return;
		const cells = Array.from(
			this.querySelectorAll<HTMLButtonElement>(
				notes ? ".tp-logiku-note" : ".tp-logiku-tile",
			),
		);
		index ??= cells.findIndex((cell) => cell.tabIndex === 0);
		if (index < 0 || index >= cells.length) return;
		const row = Math.floor(index / width);
		const col = index % width;
		const height = cells.length / width;
		const [dr, dc] = direction;
		const count = dr === 0 ? width : height;
		for (let step = 1; step < count; step++) {
			const nextRow = (row + dr * step + height) % height;
			const nextCol = (col + dc * step + width) % width;
			const next = cells[nextRow * width + nextCol];
			if (next && !next.disabled && !next.classList.contains("is-blocked")) {
				next.focus();
				return;
			}
		}
	}
	/** Focuses a tile on the board or in the notes grid. */
	selectTile(coord: string, notes = false): void {
		const cell = notes
			? this.noteCells.get(coord)
			: this.markers.get(coord)?.parentElement;
		cell?.focus();
	}
	/** Switches between confirmed placements and candidate notes. */
	setNoteMode(enabled: boolean) {
		this.noteMode = enabled;
		const label = enabled ? "Note" : "Game";
		this.modeText.textContent = label;
		this.modeButton.setAttribute("label", label);
		this.modeButton.setAttribute("variant", enabled ? "brand" : "neutral");
		this.modeButton
			.querySelector("button")
			?.setAttribute("aria-pressed", String(enabled));
	}
	/** Enters or erases a letter in the notes grid using its current mode. */
	enterNoteCell(id: string, coord: string): void {
		if (!this.noteCells.has(coord) || (id && !this.scene?.clues.has(id)))
			return;
		if (!this.noteMode) {
			this.place(id, coord, true);
			return;
		}
		const state = this.states[this.turn];
		if (
			!state ||
			this.noteCells.get(coord)?.classList.contains("is-excluded") ||
			Array.from(state.placements.values()).includes(coord)
		)
			return;
		const candidates = new Map(state.candidates);
		const old = candidates.get(coord) ?? "";
		const letters = !id
			? ""
			: old.includes(id)
				? old.replace(id, "")
				: [...old, id].sort().join("");
		if (old === letters) return;
		if (letters) candidates.set(coord, letters);
		else candidates.delete(coord);
		this.record(state.placements, candidates);
	}
	private record(
		placements: Map<string, string>,
		candidates: Map<string, string>,
	) {
		this.states.splice(this.turn + 1, Infinity, { placements, candidates });
		this.turn++;
		this.refresh();
	}
	/** @summary Places or moves one person onto an available tile. Pass an empty ID to erase. */
	public place(id: string, coord: string, replace = false): boolean {
		const scene = this.scene,
			old = this.states[this.turn]?.placements;
		if (!scene || !old) return false;
		const tile = scene.tiles.find((t) => t.coord === coord);
		if (!tile || tile.blocked || (id && !scene.clues.has(id))) return false;
		const next = new Map(old);
		const current = [...old].find(([, at]) => at === coord)?.[0];
		if (id === current || (!id && !current)) return false;
		if (id && current && !replace) {
			this.feedback.textContent =
				"Erase the person already on this tile first.";
			return false;
		}
		if (current) next.delete(current);
		if (id) {
			for (const other of scene.tiles)
				if (
					[...next].some(
						([person, at]) => person !== id && at === other.coord,
					) &&
					(other.row === tile.row || other.col === tile.col)
				) {
					this.feedback.textContent =
						"Another person already occupies this row or column.";
					return false;
				}
			next.set(id, coord);
		}
		this.record(next, this.states[this.turn]?.candidates ?? new Map());
		return true;
	}
	/** Highlights incorrect placements. */
	showIncorrect(): void {
		if (!this.scene?.key.size) return;
		this.markIncorrect(true);
	}
	/** Removes incorrect placements. */
	clearIncorrect(): void {
		this.applySolution("clear");
	}
	/** Reveals the occupant of the selected tile. */
	revealTile(): void {
		this.applySolution("tile");
	}
	/** Places everyone according to the solution. */
	revealSolution(): void {
		this.applySolution("all");
	}
	/** Opens the game rules. */
	showRules(): void {
		showGameRules(this);
	}
	/** Opens or closes the assistance menu. */
	toggleHelp(): void {
		toggleGameHelp(this);
	}
	private markIncorrect(show: boolean): void {
		const placements = this.states[this.turn]?.placements;
		const wrong = new Set<string>();
		if (show && placements && this.scene?.key.size) {
			for (const [id, at] of placements)
				if (this.scene.key.get(id) !== at) wrong.add(at);
		}
		for (const [at, cell] of this.noteCells) {
			for (const tile of [cell, this.markers.get(at)?.parentElement]) {
				if (wrong.has(at)) tile?.setAttribute("aria-invalid", "true");
				else tile?.removeAttribute("aria-invalid");
			}
		}
		if (show)
			this.feedback.textContent = wrong.size
				? `Incorrect placements: ${wrong.size}.`
				: "All current placements agree with the solution.";
	}

	private applySolution(action: "clear" | "tile" | "all"): void {
		const scene = this.scene;
		const state = this.states[this.turn];
		if (!scene?.key.size || !state) return;
		const placements = new Map(state.placements);
		const candidates = new Map(state.candidates);
		if (action === "tile") {
			const tile = scene.tiles.find((t) => t.coord === this.selectedCoord);
			if (!tile) return;
			const person = [...scene.key].find(([, at]) => at === tile.coord)?.[0];
			for (const other of scene.tiles) {
				if (
					other.coord === tile.coord ||
					(person && (other.row === tile.row || other.col === tile.col))
				) {
					for (const [id, at] of placements)
						if (at === other.coord) placements.delete(id);
				}
			}
			if (person) placements.set(person, tile.coord);
			candidates.delete(tile.coord);
		} else {
			for (const [id, at] of placements)
				if (scene.key.get(id) !== at) placements.delete(id);
			if (action === "all") {
				for (const [id, at] of scene.key) placements.set(id, at);
				candidates.clear();
			}
		}
		if (
			placements.size !== state.placements.size ||
			candidates.size !== state.candidates.size ||
			[...placements].some(([id, at]) => state.placements.get(id) !== at)
		)
			this.record(placements, candidates);
		if (
			action === "tile" &&
			![...placements.values()].includes(this.selectedCoord ?? "")
		)
			this.feedback.textContent = "This tile is empty in the solution.";
	}

	private refresh(): void {
		this.markIncorrect(false);
		const scene = this.scene,
			state = this.states[this.turn]?.placements;
		if (!scene || !state) return;
		const occupants = new Map(
			[...state].map(([person, coord]) => [coord, person]),
		);
		const occupiedTiles = scene.tiles.filter((tile) =>
			occupants.has(tile.coord),
		);
		for (const tile of scene.tiles) {
			const cell = this.noteCells.get(tile.coord);
			if (!cell) continue;
			const person = occupants.get(tile.coord);
			const crossed =
				!person &&
				occupiedTiles.some(
					(other) => other.row === tile.row || other.col === tile.col,
				);
			const candidates =
				this.states[this.turn]?.candidates.get(tile.coord) ?? "";
			cell.replaceChildren();
			cell.classList.toggle("is-excluded", crossed);
			cell.classList.toggle(
				"has-candidates",
				!crossed && !person && !!candidates,
			);
			cell.setAttribute(
				"aria-label",
				[cell.title, person || (crossed ? "excluded" : candidates)]
					.filter(Boolean)
					.join(", "),
			);
			if (person) cell.append(letterIcon(person));
			else if (crossed) cell.textContent = "×";
			else if (candidates) {
				const list = document.createElement("span");
				list.className = "tp-logiku-candidates";
				for (const id of candidates) list.append(letterIcon(id));
				cell.append(list);
			}
		}
		for (const [coord, marker] of this.markers) {
			const person = occupants.get(coord) ?? "";
			if (marker.dataset.person !== person) {
				marker.dataset.person = person;
				marker.replaceChildren();
				if (person) marker.append(letterIcon(person));
			}
			const button = marker.parentElement;
			if (button)
				button.setAttribute(
					"aria-label",
					[button.title, person].filter(Boolean).join(", "),
				);
		}
		let message = `${state.size} / ${scene.clues.size} people placed.`,
			solved = false;
		if (state.size === scene.clues.size) {
			const victim = scene.tiles.find((t) => occupants.get(t.coord) === "V");
			const occupied = scene.tiles.filter((t) => occupants.has(t.coord));
			const company = occupied.filter(
				(t) => t.room === victim?.room && t !== victim,
			);
			if (
				scene.requireAllRooms &&
				new Set(occupied.map((tile) => tile.room)).size !== scene.rooms.length
			)
				message = "At least one room is empty.";
			else if (company.length !== 1 || !company[0])
				message = "The victim must share a room with exactly one suspect.";
			else if (
				scene.key.size &&
				[...scene.key].some(([id, coord]) => state.get(id) !== coord)
			)
				message = "Check the placements against the clues.";
			else {
				solved = scene.key.size > 0;
				const killer = occupants.get(company[0].coord);
				message = solved
					? `Case solved. The murderer is ${killer}.`
					: `Suspect ${killer} is alone with V. Verify the written clues to confirm your deduction.`;
			}
		}
		this.noteUndo.disabled = this.turn === 0;
		this.noteRedo.disabled = this.turn === this.states.length - 1;
		this.feedback.textContent = message;
		updateGameHeader(this);
		gameActivity(this, this.turn > 0, solved);
	}
	/** @summary Clears placements and notes and resets the game clock. */
	public reset(): void {
		this.states = [{ placements: new Map(), candidates: new Map() }];
		this.turn = 0;
		this.selectedCoord = undefined;
		this.checklist.reset();
		this.setNoteMode(false);
		for (const cell of this.querySelectorAll(
			".tp-logiku-board > .is-selected, .tp-logiku-note.is-related, .tp-logiku-note.is-selected",
		))
			cell.classList.remove("is-selected", "is-related");
		resetGameClock(this);
		this.refresh();
	}
	/** @summary Reverses the last placement or candidate change. */
	public undo(): void {
		if (this.turn) {
			this.turn--;
			this.refresh();
		}
	}
	/** @summary Restores the next undone placement or candidate change. */
	public redo(): void {
		if (this.turn < this.states.length - 1) {
			this.turn++;
			this.refresh();
		}
	}
}
if (!customElements.get("tp-logiku"))
	customElements.define("tp-logiku", TpLogiku);
declare global {
	interface HTMLElementTagNameMap {
		"tp-logiku": TpLogiku;
	}
}
