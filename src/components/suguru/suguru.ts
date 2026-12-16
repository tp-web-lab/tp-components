/** @module components/suguru */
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
import "../button/button.js";
import { TpRenderable } from "../base/base.js";
import { parsePuzzle, rowLabel } from "./puzzle.js";
import style from "./suguru.css?inline";

interface Entry {
	value: string;
	notes: string;
}
interface Square {
	field: HTMLInputElement;
	digit: number;
	row: number;
	col: number;
	entry: Entry;
}
interface Move {
	square: Square;
	before: Entry;
	after: Entry;
}

/**
 * The custom `<tp-suguru>` element displays a rectangular Suguru logic puzzle with irregular regions.
 *
 * @summary Displays a rectangular Suguru logic puzzle with irregular regions.
 * @tagname tp-suguru
 * @accessibility Labels grid inputs, exposes the notes toggle state and marks incorrect entries as invalid.
 * @accessibilityresponsibility Explain the region and adjacency rules in text and identify the initial puzzle.
 * @cssprop [--tp-suguru-cell-size=2.75em] Width and height of a puzzle cell.
 * @cssprop [--tp-suguru-game-icon-size=2em] Size of the game icon.
 * @cssprop [--tp-suguru-clock-size=0.85rem] Size of the game clock.
 * @example
 * <tp-suguru>
 *   <ol>
 *     <li>3!214!3</li>
 *     <li>14321</li>
 *     <li>52!153</li>
 *     <li>1434!2</li>
 *     <li>35!215!</li>
 *     <li>14342</li>
 *     <li>2!5151</li>
 *   </ol>
 *   <p>Regions</p>
 *   <ol>
 *     <li>a1c1c2b2a1</li>
 *     <li>a2a3b3a2</li>
 *     <li>c3c4a4a5</li>
 *     <li>b5</li>
 *     <li>d1d3e3e2d1</li>
 *     <li>d4c5e5e4</li>
 *     <li>e1g1g2f2e1</li>
 *     <li>f3g3g4f5</li>
 *     <li>g5</li>
 *   </ol>
 * </tp-suguru>
 */
export class TpSuguru extends TpRenderable {
	protected static override readonly componentStyle = {
		id: "tp-suguru-styles",
		cssText: style,
	};
	private puzzle?: ReturnType<typeof parsePuzzle>;
	private fields: Square[] = [];
	private active?: Square;
	private noteMode = false;
	private showingErrors = false;
	private readonly modeLabel = document.createElement("span");
	private readonly mode = document.createElement("tp-button");
	private readonly status = document.createElement("p");
	private readonly history: Move[][] = [];
	private cursor = 0;
	// A registered element may connect before the HTML parser appends its lists.
	private readonly sourceObserver = new MutationObserver(() => this.render());
	protected disconnectedCallback(): void {
		this.sourceObserver.disconnect();
	}
	protected override connectedCallback(): void {
		super.connectedCallback();
		if (!this.puzzle) this.render();
	}
	protected override render(): void {
		this.sourceObserver.disconnect();
		const lists = Array.from(this.querySelectorAll(":scope > ol"), (list) =>
			Array.from(list.querySelectorAll(":scope > li"), (li) =>
				li.textContent.trim(),
			),
		);
		try {
			if (lists.length !== 2)
				throw Error(
					"Provide two ordered lists: solution rows and region outlines.",
				);
			this.puzzle = parsePuzzle(lists[0] ?? [], lists[1] ?? []);
		} catch (error) {
			this.status.textContent =
				error instanceof Error ? error.message : String(error);
			this.append(this.status);
			this.sourceObserver.observe(this, {
				childList: true,
				subtree: true,
				characterData: true,
			});
			return;
		}
		const { cells, sizes, width, colors } = this.puzzle;
		const header = document.createElement("div");
		const board = document.createElement("div");
		board.className = "tp-suguru-board";
		this.fields = [];
		for (const [r, row] of cells.entries())
			for (const [c, cell] of row.entries()) {
				const field = document.createElement("input");

				field.dataset.regionColor = colors[cell.region];
				field.type = "text";
				field.inputMode = "numeric";
				field.autocomplete = "off";
				field.readOnly = cell.given;
				field.value = cell.given ? String(cell.digit) : "";
				field.setAttribute(
					"aria-label",
					`${rowLabel(r)}${c + 1}, region ${cell.region + 1}, digits 1 to ${sizes[cell.region]}${cell.given ? ", given" : ""}`,
				);
				field.classList.toggle(
					"top",
					cells[r - 1]?.[c]?.region !== cell.region,
				);
				field.classList.toggle("left", row[c - 1]?.region !== cell.region);
				field.classList.toggle("bottom", r === cells.length - 1);
				field.classList.toggle("right", c === row.length - 1);
				const square: Square = {
					field,
					digit: cell.digit,
					row: r,
					col: c,
					entry: { value: field.value, notes: "" },
				};
				field.addEventListener("focus", () => {
					this.active = square;
					field.select();
					this.highlightSelection();
				});
				field.addEventListener("keydown", (event) =>
					this.handleKey(event, square),
				);
				field.addEventListener("input", () => {
					const value = field.value.slice(-1);
					field.value = square.entry.value;
					if (value === "" || /^[1-5]$/.test(value)) this.enter(square, value);
				});
				this.fields.push(square);
				board.append(field);
			}
		this.status.setAttribute("role", "status");
		const entryBoard = document.createElement("div");
		entryBoard.className = "tp-game-entry-board";
		entryBoard.style.setProperty("--tp-game-columns", String(width));
		this.mode.setAttribute("size", "s");
		this.mode.dataset.helpDescription =
			"Switch between answers and candidate notes.";
		this.mode.addEventListener("mousedown", (event) => event.preventDefault());
		this.mode.addEventListener("click", () => this.toggleEntryMode());
		this.mode.append(this.modeLabel);
		entryBoard.append(this.mode, board);
		this.replaceChildren(header, entryBoard, this.status);
		mountGameHeader(this, {
			name: "Suguru",
			icon: "suguru",
			target: header,
			reset: () => this.reset(),
			undo: () => this.undo(),
			redo: () => this.redo(),
			canUndo: () => this.cursor > 0,
			canRedo: () => this.cursor < this.history.length,
			help: () => [
				{
					id: "show-incorrect",
					label: "Show all incorrect boxes",
					run: () => this.showIncorrect(),
				},
				{
					id: "clear-incorrect",
					label: "Clear the incorrect boxes",
					run: () => this.clearIncorrect(),
				},
				{
					id: "show-cell",
					label: "Show the box",
					run: () => this.revealCell(),
					disabled: () => !this.active || this.active.field.readOnly,
				},
				{
					id: "show-solution",
					label: "Show the solution",
					run: () => this.revealSolution(),
				},
			],
		});
		this.update();
	}
	private highlightSelection(): void {
		for (const { field, row, col } of this.fields) {
			field.classList.toggle(
				"current-neighbor",
				this.active !== undefined &&
					Math.max(
						Math.abs(row - this.active.row),
						Math.abs(col - this.active.col),
					) === 1,
			);
			field.classList.toggle("current-cell", field === this.active?.field);
		}
	}
	private handleKey(event: KeyboardEvent, square: Square): void {
		if (event.ctrlKey || event.metaKey || event.altKey || event.isComposing)
			return;
		const directions: Record<string, readonly [number, number]> = {
			ArrowUp: [-1, 0],
			ArrowDown: [1, 0],
			ArrowLeft: [0, -1],
			ArrowRight: [0, 1],
		};
		const direction = directions[event.key];
		if (direction && this.puzzle) {
			event.preventDefault();
			this.moveFocus(square.row, square.col, direction[0], direction[1]);
		} else if (
			event.key === "Backspace" ||
			event.key === "Delete" ||
			/^[1-5]$/.test(event.key)
		) {
			event.preventDefault();
			this.enterDigit(
				square.row,
				square.col,
				event.key.length === 1 ? event.key : "",
			);
		}
	}
	/** Focuses the next editable square, wrapping along the chosen row or column. */
	moveFocus(row: number, col: number, dr: number, dc: number): void {
		if (!this.puzzle) return;
		const { width, cells } = this.puzzle;
		for (let step = 1; step <= (dr ? cells.length : width); step++) {
			const nextRow = (row + dr * step + cells.length) % cells.length;
			const nextCol = (col + dc * step + width) % width;
			const next = this.fields[nextRow * width + nextCol];
			if (next && !next.field.readOnly) {
				next.field.focus();
				return;
			}
		}
	}
	/** Enters a digit at zero-based row and column coordinates, or clears the cell with an empty string. */
	public enterDigit(row: number, col: number, value: string): void {
		const square = this.fields.find(
			(cell) => cell.row === row && cell.col === col,
		);
		if (square && (value === "" || /^[1-5]$/.test(value)))
			this.enter(square, value);
	}
	private enter(square: Square, value: string): void {
		if (square.field.readOnly) return;
		const before = square.entry;
		let notes = "";
		if (this.noteMode) {
			if (before.value) return;
			if (value)
				notes = before.notes.includes(value)
					? before.notes.replace(value, "")
					: [...before.notes, value].sort().join("");
			value = "";
		}
		this.commit([{ square, before, after: { value, notes } }]);
	}
	private commit(changes: Move[]): void {
		const moves = changes.filter(
			({ before, after }) =>
				before.value !== after.value || before.notes !== after.notes,
		);
		if (!moves.length) return;
		this.history.splice(this.cursor);
		this.history.push(moves);
		this.redo();
	}
	private update(): void {
		if (!this.puzzle) return;
		let filled = 0,
			errors = 0;
		for (const { field, digit, entry } of this.fields) {
			field.value = entry.value;
			field.placeholder = entry.notes;
			if (entry.notes)
				field.setAttribute(
					"aria-description",
					`Candidate notes: ${[...entry.notes].join(", ")}`,
				);
			else field.removeAttribute("aria-description");
			const wrong = !!entry.value && Number(entry.value) !== digit;
			field.setAttribute("aria-invalid", String(wrong));
			field.classList.toggle("incorrect", this.showingErrors && wrong);
			if (entry.value) filled++;
			if (wrong) errors++;
		}
		const label = this.noteMode ? "Note" : "Game";
		this.modeLabel.textContent = label;
		this.mode.setAttribute("label", label);
		this.mode.setAttribute("variant", this.noteMode ? "brand" : "neutral");
		this.mode
			.querySelector("button")
			?.setAttribute("aria-pressed", String(this.noteMode));
		const complete = filled === this.fields.length && !errors;
		this.status.classList.toggle("success", complete);
		this.status.textContent = complete
			? "Puzzle solved."
			: this.showingErrors && errors
				? `${errors} incorrect.`
				: `${filled} / ${this.fields.length} cells filled.`;
		updateGameHeader(this);
		gameActivity(this, this.cursor > 0, complete);
	}
	/** @summary Switches between answers and candidate notes. */
	public toggleEntryMode(): void {
		this.noteMode = !this.noteMode;
		this.update();
	}
	/** @summary Highlights the incorrect answers. */
	public showIncorrect(): void {
		this.showingErrors = true;
		this.update();
	}
	/** @summary Clears incorrect answers as a single undoable move. */
	public clearIncorrect(): void {
		this.commit(
			this.fields
				.filter((s) => s.entry.value && Number(s.entry.value) !== s.digit)
				.map((square) => ({
					square,
					before: square.entry,
					after: { value: "", notes: "" },
				})),
		);
	}
	private reveal(squares: Square[]): void {
		this.commit(
			squares
				.filter((s) => !s.field.readOnly)
				.map((square) => ({
					square,
					before: square.entry,
					after: { value: String(square.digit), notes: "" },
				})),
		);
	}
	/** @summary Reveals the last selected editable cell. */
	public revealCell(): void {
		if (this.active) this.reveal([this.active]);
	}
	/** @summary Reveals the full solution as a single undoable move. */
	public revealSolution(): void {
		this.reveal(this.fields);
	}
	/** @summary Restores the given digits and restarts the puzzle. */
	public reset(): void {
		for (const square of this.fields)
			if (!square.field.readOnly) square.entry = { value: "", notes: "" };
		this.history.length = 0;
		this.cursor = 0;
		this.active = undefined;
		this.noteMode = false;
		this.showingErrors = false;
		this.highlightSelection();
		resetGameClock(this);
		this.update();
	}
	/** @summary Reverts the last move, including its notes. */
	public undo(): void {
		const moves = this.history[this.cursor - 1];
		if (!moves) return;
		for (const move of moves) move.square.entry = move.before;
		this.cursor--;
		this.showingErrors = false;
		this.update();
	}
	/** @summary Reapplies the next undone move. */
	public redo(): void {
		const moves = this.history[this.cursor];
		if (!moves) return;
		for (const move of moves) move.square.entry = move.after;
		this.cursor++;
		this.showingErrors = false;
		this.update();
	}
	/** @summary Opens or closes the assistance menu. */
	public toggleHelp(): void {
		toggleGameHelp(this);
	}
	/** @summary Opens the game rules. */
	public showRules(): void {
		showGameRules(this);
	}
}
if (!customElements.get("tp-suguru"))
	customElements.define("tp-suguru", TpSuguru);
declare global {
	interface HTMLElementTagNameMap {
		"tp-suguru": TpSuguru;
	}
}
