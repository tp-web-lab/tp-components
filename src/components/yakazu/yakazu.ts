/**
 * @module components/yakazu
 * @summary Yakazu puzzle web component.
 *
 * Provides interactive Yakazu puzzle solving via the `<tp-yakazu>` custom element.
 * Yakazu is a logic puzzle combining elements of Sudoku with arithmetic constraints.
 *
 * Features:
 * - Interactive grid solving with visual feedback
 * - Dual entry modes: Game (single value) and Note (pencil marks)
 * - Real-time validation with constraint checking
 * - Undo/redo functionality
 * - Assistance options (show cell, show solution, clear errors)
 * - Entry mode toggling
 * - Progress tracking and completion detection
 *
 * Puzzle data is loaded from data attributes or HTML list structures.
 *
 * @example
 * // From data attribute
 * <tp-yakazu data-yakazu-puzzle="puzzle_string"></tp-yakazu>
 *
 * @example
 * // From HTML list
 * <tp-yakazu>
 *   <ol>
 *     <li>row1</li>
 *     <li>row2</li>
 *   </ol>
 * </tp-yakazu>
 */

import { showGameRules, toggleGameHelp } from "../../utilities/game-header.js";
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
/**
 * @credit tp-utilities https://www.npmjs.com/package/@tp/tp-utilities
 * @summary Shared parsers, games and rendering utilities.
 */
// tp-docgen:dependencies:end

import { YakazuEngine } from "@tp/tp-utilities/games/yakazu";
import {
	gameActivity,
	mountLegacyGameHeader,
	resetGameClock,
} from "../../utilities/game-header.js";
import { type TpComponentStyle, TpRenderable } from "../base/base.js";
import "../button/button.js";
import { GamePlayback, playbackMarkup } from "../../utilities/game-playback.js";
import type { TpDropdown } from "../dropdown/dropdown.js";
import type { TpIconButton } from "../icon-button/icon-button.js";
import {
	describeYakazuMove,
	paintYakazuFrame,
	type YakazuMove,
} from "./yakazu-playback.js";
import { levels, type YakazuLevel } from "./yakazu-presets.js";
import {
	evaluateYakazu,
	generateYakazu,
	solveYakazu,
	traceYakazu,
	type YakazuEvaluation,
	type YakazuGrid,
} from "./yakazu-prolog.js";

export {
	describeYakazuMove,
	paintYakazuFrame,
	yakazuTechniques,
} from "./yakazu-playback.js";
export type { YakazuLevel } from "./yakazu-presets.js";
export { createYakazu, levels as yakazuLevels } from "./yakazu-presets.js";
export type { YakazuEvaluation, YakazuGrid } from "./yakazu-prolog.js";

let menuSequence = 0;
function title(word: string) {
	return word.charAt(0).toUpperCase() + word.slice(1);
}

import style from "./yakazu.css?inline";

/**
 * The custom `<tp-yakazu>` element presents a Yakazu number puzzle with pencil marks, validation and undo controls.
 *
 * @summary Presents a Yakazu number puzzle with pencil marks, validation and undo controls.
 * @element tp-yakazu
 * @event tp-yakazu-playback-frame Fires after each Prolog playback frame. Only the final solved frame sets solved to true and lists the deduction techniques in order. Other frames report an empty list.
 * @eventdetail tp-yakazu-playback-frame { solved: boolean; techniques: string[] }
 * @attr {string} level = "basic" - Initial difficulty for puzzle generation. Accepts basic, intermediate, advanced or expert.
 * @attr {boolean} player-disabled = false - Locks the Player menu to the configured player.
 * @attr {boolean} playback-disabled = false - Disables built-in playback for an externally controlled board.
 * @attr {string} player = "user" - Select user for manual play or prolog for automated solving.
 * @tagname tp-yakazu
 * @cssprop [--tp-yakazu-clock-size=0.85rem] Font size of the game chronometer.
 * @cssprop [--tp-yakazu-game-icon-size=2em] Size of the game icon in the header and rules drawer.
 * @cssprop --tp-game-cell-size Size of each game cell.
 * @cssprop --tp-game-symbol-font-size Font size of the symbols inside game cells.
 * @cssprop --tp-game-symbol-font-weight Font weight of the symbols inside game cells.
 * @cssprop --tp-game-columns Number of columns in the game grid.
 * @example
 * <tp-yakazu>
 *       <ol>
 *       <li>25431#9#4!</li>
 *       <li>1#1524673</li>
 *       <li>#13!2#12#2</li>
 *       <li>2#563274!1</li>
 *       <li>12674385!#</li>
 *       <li>34!21!5#1!2#</li>
 *       <li>#1#412563</li>
 *       <li>2!31#2!#312</li>
 *       <li>1#21#2431</li>
 *       </ol>
 *       </tp-yakazu>
 */
export class TpYakazu extends TpRenderable {
	protected static override readonly componentStyle: TpComponentStyle = {
		id: "tp-yakazu-styles",
		cssText: style,
	};

	/**
	 * Core puzzle engine managing game logic and validation.
	 * @private
	 */
	private engine: YakazuEngine | null = null;

	/** Enters a value at zero-based grid coordinates using the current entry mode. */
	enterDigit(row: number, col: number, value: string): void {
		if (this.gridElement?.inert || this.inert) return;
		this.engine?.enterDigit(row, col, value);
	}
	/** Moves focus to the next editable square in the given cardinal direction. */
	moveFocus(row: number, col: number, rowStep: number, colStep: number): void {
		if (this.gridElement?.inert || this.inert) return;
		this.engine?.moveFocus(row, col, rowStep, colStep);
	}
	/** Erases a cell according to the active editing mode. */
	eraseCell(row: number, col: number): void {
		if (this.gridElement?.inert || this.inert) return;
		this.engine?.eraseCell(row, col);
	}

	/** Focuses a grid cell by its zero-based row and column. */
	selectCell(row: number, col: number): void {
		if (this.gridElement?.inert || this.inert) return;
		if (!Number.isInteger(row) || !Number.isInteger(col)) return;
		this.gridElement
			?.querySelector<HTMLInputElement>(
				`input[data-row="${row}"][data-col="${col}"]`,
			)
			?.focus();
	}

	/**
	 * Container element for the interactive game grid.
	 * @private
	 */
	private gridElement: HTMLElement | null = null;

	/**
	 * Element displaying game status and progress information.
	 * @private
	 */
	private statusElement: HTMLElement | null = null;

	/**
	 * Button for toggling between game and note entry modes.
	 * @private
	 */
	private modeButton: HTMLElement | null = null;

	/**
	 * Button for undoing the last move.
	 * @private
	 */
	private undoButton: TpIconButton | null = null;

	/**
	 * Button for redoing the last undone move.
	 * @private
	 */
	private redoButton: TpIconButton | null = null;

	/**
	 * Dropdown menu for game assistance options.
	 * @private
	 */
	private assistSelect: HTMLSelectElement | null = null;

	/**
	 * Currently focused cell position (for assist operations).
	 * @private
	 */
	private focusedCell: { row: number; col: number } | null = null;

	/**
	 * Lifecycle hook: invoked when element is inserted into DOM.
	 * Initializes the puzzle engine and renders the UI.
	 * Puzzle data is loaded from data-yakazu-puzzle attribute or parsed from light DOM.
	 */
	protected override connectedCallback(): void {
		super.connectedCallback();
		this.classList.add("tp-yakazu");
		if (
			this.ownerDocument.readyState === "loading" &&
			!this.firstElementChild &&
			!this.dataset.yakazuPuzzle
		) {
			this.ownerDocument.addEventListener("DOMContentLoaded", this.initialize, {
				once: true,
			});
		} else this.initialize();
	}
	private readonly initialize = (): void => {
		if (this.creating) return;
		const authored =
			this.parsePuzzleFromLists() ?? (this.puzzle || this.dataset.yakazuPuzzle);
		const requested = this.getAttribute("level");
		this.level = levels.find((value) => value === requested) ?? this.level;
		if (
			authored === undefined &&
			!this.puzzle &&
			this.querySelector(":scope > ol,:scope > ul")
		) {
			this.renderError("Empty yakazu puzzle");
			return;
		}
		if (authored !== undefined) this.install(authored);
		else this.requestCreation(this.level);
	};
	private readonly menuId = ++menuSequence;
	private level: YakazuLevel = "basic";
	private puzzle = "";
	private playback?: GamePlayback<YakazuMove>;
	/** Returns playback to the starting clues. */
	restartPlayback(): void {
		this.playback?.activate("restart");
	}
	/** Displays the preceding solution frame. */
	previousFrame(): void {
		this.playback?.activate("previous");
	}
	/** Displays the next solution frame. */
	nextFrame(): void {
		this.playback?.activate("next");
	}
	/** Starts automatic playback from the current frame. */
	play(): void {
		this.playback?.activate("play");
	}
	/** Pauses automatic playback at the current frame. */
	pause(): void {
		this.playback?.activate("pause");
	}
	/** Sets the solution playback rate to 0.8, 1, 2, 4, 8 or 16 times normal speed. */
	setPlaybackSpeed(rate: number): void {
		this.playback?.setSpeed(rate);
	}

	private revision = 0;
	private creating?: Promise<void>;
	private get prologPlayer() {
		return this.getAttribute("player") === "prolog";
	}
	public disconnectedCallback(): void {
		this.ownerDocument.removeEventListener("DOMContentLoaded", this.initialize);
		this.playback?.stop();
		this.revision++;
		this.creating = undefined;
	}
	private install(puzzle: string, preparePlayback = true) {
		this.playback?.stop();
		this.playback = undefined;
		const revision = ++this.revision;
		try {
			this.engine = new YakazuEngine({ onChange: () => this.updateStatus() });
			this.engine.initialize(puzzle);
			this.puzzle = puzzle;
			this.focusedCell = null;
			resetGameClock(this);
			this.render();
			if (
				preparePlayback &&
				this.prologPlayer &&
				!this.hasAttribute("playback-disabled")
			)
				void this.preparePlayback(revision).catch((error) => {
					if (revision === this.revision && this.statusElement)
						this.statusElement.textContent = String(error);
				});
		} catch (error) {
			this.renderError(error instanceof Error ? error.message : String(error));
		}
	}
	private async preparePlayback(revision: number) {
		const { trace, clues, labels } = await traceYakazu(this.puzzle);
		if (revision !== this.revision) return;
		this.attachPlayback({ trace, clues, labels }, true);
	}
	private attachPlayback(
		{ trace, clues, labels }: Awaited<ReturnType<typeof traceYakazu>>,
		fromBeginning: boolean,
	) {
		const draw = (moves: YakazuMove[]) => {
			if (!this.gridElement || !this.engine || !this.statusElement) return;
			this.engine.renderGrid(this.gridElement);
			const inputs =
				this.gridElement.querySelectorAll<HTMLInputElement>("input");
			for (const [, , action, i, digit] of moves) {
				const input = inputs[i];
				if (action === "place" && input) input.value = String(digit);
			}
			paintYakazuFrame(this, clues, trace, moves.length);
			const end = moves.length === trace.Frames.length;
			this.statusElement.textContent = end
				? trace.Status === "solved"
					? moves.some(([technique]) => technique === "search")
						? "Solved with Prolog search."
						: "Solved by deduction."
					: "No further deduction is available."
				: "";
			if (this.undoButton) this.undoButton.disabled = !moves.length;
			if (this.redoButton) this.redoButton.disabled = end;
			gameActivity(this, moves.length > 0, end);
			const solved = end && trace.Status === "solved";
			this.dispatchEvent(
				new CustomEvent("tp-yakazu-playback-frame", {
					bubbles: true,
					detail: {
						solved,
						techniques: solved ? moves.map(([technique]) => technique) : [],
					},
				}),
			);
		};
		this.playback = new GamePlayback(
			this,
			trace.Frames.map(([move]) => move),
			draw,
			(move) => describeYakazuMove(move, labels),
		);
		this.playback.command(fromBeginning ? "restart" : "end");
	}
	/** Generates a unique puzzle with Prolog. Optionally requests an exact count of starting clues. */
	async create(
		level: YakazuLevel | "any" = "basic",
		target?: number,
	): Promise<void> {
		const revision = ++this.revision;
		const task = generateYakazu(level, target).then((result) => {
			if (revision !== this.revision) return;
			this.level = result.level;
			this.setAttribute("level", result.level);
			this.install(result.puzzle);
		});
		this.creating = task;
		try {
			await task;
		} finally {
			if (this.creating === task) this.creating = undefined;
		}
	}
	private requestCreation(level: YakazuLevel): void {
		const task = this.create(level);
		const revision = this.revision;
		void task.catch((error) => {
			if (revision !== this.revision) return;
			const message = error instanceof Error ? error.message : String(error);
			if (this.statusElement) this.statusElement.textContent = message;
			else this.renderError(message);
		});
	}
	private async readyPuzzle(): Promise<string> {
		if (
			!this.puzzle &&
			!this.creating &&
			this.isConnected &&
			this.ownerDocument.readyState === "loading"
		)
			await new Promise<void>((resolve) =>
				this.ownerDocument.addEventListener(
					"DOMContentLoaded",
					() => resolve(),
					{ once: true },
				),
			);
		while (this.creating) await this.creating;
		if (!this.puzzle) throw new Error("No Yakazu puzzle is available.");
		return this.puzzle;
	}
	/** Counts solutions up to two and rates a unique puzzle from its starting clues using Prolog. */
	async evaluate(): Promise<YakazuEvaluation> {
		return evaluateYakazu(await this.readyPuzzle());
	}
	/** Solves the current puzzle with Prolog and displays its completion, or starts playback paused at the clues. */
	async solve(fromBeginning = false): Promise<YakazuGrid> {
		if (this.creating || !this.puzzle) await this.readyPuzzle();
		const puzzle = this.puzzle;
		const revision = ++this.revision;
		const { solution, digits, puzzle: completed } = await solveYakazu(puzzle);
		if (revision !== this.revision) return solution;
		const replay = this.hasAttribute("playback-disabled")
			? null
			: await traceYakazu(puzzle, digits);
		if (revision !== this.revision) return solution;
		this.setAttribute("player", "prolog");
		this.install(completed, false);
		if (replay) this.attachPlayback(replay, fromBeginning);
		else {
			this.engine?.showSolution();
			this.updateStatus();
		}
		return solution;
	}
	/** Switches the current puzzle between user and Prolog play. */
	setPlayer(player: "user" | "prolog"): void {
		if (
			this.inert ||
			this.hasAttribute("player-disabled") ||
			this.prologPlayer === (player === "prolog")
		)
			return;
		this.setAttribute("player", player);
		if (this.puzzle) this.install(this.puzzle);
	}
	private bindMenus() {
		for (const menu of this.querySelectorAll<TpDropdown>(
			".tp-yakazu-menus tp-dropdown",
		)) {
			const trigger = menu.previousElementSibling;
			trigger?.setAttribute("aria-expanded", "false");
			trigger?.addEventListener("click", () => menu.toggle());
			menu.addEventListener("tp-dropdown-toggle", () =>
				trigger?.setAttribute("aria-expanded", String(menu.open)),
			);
			const choose = (event: Event) => {
				const item =
					event.target instanceof Element ? event.target.closest("li") : null;
				const level = levels.find((value) => value === item?.dataset.level);
				if (level) this.requestCreation(level);
				else if (
					item?.dataset.player === "user" ||
					item?.dataset.player === "prolog"
				)
					this.setPlayer(item.dataset.player);
			};
			menu.addEventListener("click", choose);
			menu.addEventListener("keydown", (event) => {
				if (event.key === "Enter" || event.key === " ") choose(event);
			});
		}
	}

	/**
	 * Parses puzzle definition from light DOM list structure.
	 * Extracts row content from <ol> or <ul> and <li> elements.
	 *
	 * @returns Puzzle string with rows joined by newlines, or undefined if no list found.
	 * @private
	 */
	private parsePuzzleFromLists(): string | undefined {
		const list = Array.from(this.children).find((child) => {
			const tagName = child.tagName.toLowerCase();
			return tagName === "ol" || tagName === "ul";
		}) as HTMLOListElement | HTMLUListElement | undefined;

		if (!list) {
			return undefined;
		}

		const rows = Array.from(list.children)
			.filter((child): child is HTMLLIElement => child.tagName === "LI")
			.map((item) => item.textContent?.trim() ?? "")
			.filter((line) => line.length > 0);

		if (rows.length === 0) {
			return undefined;
		}

		return rows.join("\n");
	}

	/**
	 * Renders the complete component UI including grid, controls, and status display.
	 * Generates HTML markup and initializes all DOM element references.
	 * Attaches event listeners and performs initial grid rendering.
	 *
	 * @private
	 */
	protected override render(): void {
		this.innerHTML = `
      <div class="tp-yakazu-container">
        <div class="tp-yakazu-header">
          <div class="tp-yakazu-title">Yakazu</div>
          <div class="tp-yakazu-controls">

            <tp-icon-button class="tp-yakazu-undo" name="undo" label="Undo" disabled></tp-icon-button>
            <tp-icon-button class="tp-yakazu-redo" name="redo" label="Redo" disabled></tp-icon-button>
            <select class="tp-yakazu-assist" aria-label="Assistance actions">
              <option value="">Assist…</option>
              <option value="reset-game">Reset the game</option>
              <option value="show-incorrect">Show all incorrect boxes</option>
              <option value="clear-incorrect">Clear the incorrect boxes</option>
              <option value="show-cell">Show the box</option>
              <option value="show-solution">Show the solution</option>
            </select>
          </div>
        </div>

        <div class="tp-game-entry-board">
          <tp-toolbar class="tp-yakazu-menus tp-toolbar-embedded">
            <tp-button id="create-yakazu-${this.menuId}" size="s" variant="brand" aria-haspopup="menu">Create: ${this.getAttribute("level") === "unrated" ? "Unrated" : title(this.level)}</tp-button>
            <tp-dropdown anchor="#create-yakazu-${this.menuId}" outside-click><ul>${levels.map((l) => `<li data-level="${l}">${title(l)}</li>`).join("")}</ul></tp-dropdown>
            <tp-button id="player-yakazu-${this.menuId}" ${this.hasAttribute("player-disabled") ? "disabled" : ""} size="s" variant="brand" aria-haspopup="menu">Player: ${this.prologPlayer ? "Prolog" : "User"}</tp-button>
            <tp-dropdown anchor="#player-yakazu-${this.menuId}" outside-click><ul><li data-player="user">User</li><li data-player="prolog">Prolog</li></ul></tp-dropdown>
            <tp-button class="tp-yakazu-mode" size="s" section="end" variant="brand" label="Game"><span data-entry-mode-label>Game</span></tp-button>
          </tp-toolbar>
          <div class="tp-yakazu-grid"></div>
          ${this.prologPlayer && !this.hasAttribute("playback-disabled") ? playbackMarkup("yakazu", this.menuId) : ""}
        </div>
        <div class="tp-yakazu-status"></div>
      </div>
    `;

		this.gridElement = this.querySelector(".tp-yakazu-grid");
		this.statusElement = this.querySelector(".tp-yakazu-status");
		this.modeButton = this.querySelector(".tp-yakazu-mode") as HTMLElement;
		this.undoButton = this.querySelector(".tp-yakazu-undo") as TpIconButton;
		this.redoButton = this.querySelector(".tp-yakazu-redo") as TpIconButton;
		this.assistSelect = this.querySelector(
			".tp-yakazu-assist",
		) as HTMLSelectElement;

		if (!this.engine || !this.gridElement) return;

		this.engine.renderGrid(this.gridElement);
		this.bindMenus();
		this.gridElement.inert = this.prologPlayer;
		this.modeButton.toggleAttribute("disabled", this.prologPlayer);
		for (const option of this.assistSelect.options)
			option.disabled =
				this.prologPlayer &&
				!["show-solution", "reset-game"].includes(option.value);
		this.attachEventListeners();
		mountLegacyGameHeader(this, "yakazu");
		this.updateStatus();
	}

	/**
	 * Attaches event listeners to interactive elements.
	 * Handles mode button, undo/redo, assists menu, and cell focus tracking.
	 *
	 * @private
	 */
	private attachEventListeners(): void {
		if (
			!this.modeButton ||
			!this.undoButton ||
			!this.redoButton ||
			!this.assistSelect ||
			!this.gridElement
		)
			return;

		this.modeButton.addEventListener("click", () => {
			this.toggleEntryMode();
		});

		this.undoButton.addEventListener("click", () => {
			this.undo();
		});

		this.redoButton.addEventListener("click", () => {
			this.redo();
		});

		this.assistSelect.addEventListener("change", () => {
			if (!this.assistSelect) return;
			this.applyAssistance(this.assistSelect.value);
			this.assistSelect.value = "";
		});

		for (const button of [this.modeButton, this.undoButton, this.redoButton]) {
			button.addEventListener("mousedown", (e) => {
				e.preventDefault();
			});
		}

		this.gridElement.addEventListener(
			"focus",
			(e) => {
				if (e.target instanceof HTMLInputElement) {
					const row = Number.parseInt(e.target.dataset.row ?? "0", 10);
					const col = Number.parseInt(e.target.dataset.col ?? "0", 10);
					this.focusedCell = { row, col };
				}
			},
			true,
		);
	}

	/**
	 * Updates the UI with current game status.
	 * Refreshes undo/redo button states, mode button label, and progress display.
	 * Shows either empty cell count or incorrect cells if visible.
	 *
	 * @private
	 */
	private updateStatus(): void {
		if (
			!this.statusElement ||
			!this.engine ||
			!this.modeButton ||
			!this.undoButton ||
			!this.redoButton
		)
			return;

		const validation = this.engine.getValidation();
		gameActivity(this, this.engine.canUndo(), validation.isComplete);
		const noteMode = this.engine.getEntryMode() === "note";
		const modeLabel = noteMode ? "Note" : "Game";
		const modeText = this.modeButton.querySelector("[data-entry-mode-label]");
		if (modeText) modeText.textContent = modeLabel;
		this.modeButton.setAttribute("label", modeLabel);
		this.modeButton
			.querySelector("button")
			?.setAttribute("aria-pressed", String(noteMode));
		this.modeButton.setAttribute(
			"aria-label",
			`Current entry mode: ${this.engine.getEntryMode()}`,
		);
		this.undoButton.disabled = !this.engine.canUndo();
		this.redoButton.disabled = !this.engine.canRedo();
		this.statusElement.className = "tp-yakazu-status";

		if (validation.isComplete) {
			this.statusElement.textContent = "✓ Solved!";
			this.statusElement.classList.add("success");
		} else {
			const incorrectCount = this.engine.countIncorrectCells();
			const emptyCount = this.engine.countEmptyCells();

			if (this.engine.isShowingIncorrectCells() && incorrectCount > 0) {
				this.statusElement.textContent = `${incorrectCount} incorrect box${incorrectCount !== 1 ? "es" : ""} shown`;
			} else {
				this.statusElement.textContent = `${emptyCount} empty cell${emptyCount !== 1 ? "s" : ""}`;
			}

			this.statusElement.classList.add("info");
		}
	}

	/**
	 * Renders an error message when puzzle initialization fails.
	 * Replaces entire component content with error display.
	 *
	 * @param message - Error description to display.
	 * @private
	 */
	private renderError(message: string): void {
		this.innerHTML = `<div class="tp-yakazu-error">Error: ${message}</div>`;
	}

	/** Applies the reset game assistance action and updates the grid status. */
	reset(): void {
		this.applyAssistance("reset-game");
	}

	/** Applies the show incorrect assistance action and updates the grid status. */
	showIncorrect(): void {
		this.applyAssistance("show-incorrect");
	}

	/** Applies the clear incorrect assistance action and updates the grid status. */
	clearIncorrect(): void {
		this.applyAssistance("clear-incorrect");
	}

	/** Applies the show cell assistance action and updates the grid status. */
	revealCell(): void {
		this.applyAssistance("show-cell");
	}

	/** Applies the show solution assistance action and updates the grid status. */
	revealSolution(): void {
		this.applyAssistance("show-solution");
	}

	/** Restores the preceding grid state and updates the controls. */
	undo(): void {
		if (this.prologPlayer) {
			this.playback?.command("previous");
			return;
		}
		this.engine?.undo();
		this.updateStatus();
	}

	/** Restores the next grid state and updates the controls. */
	redo(): void {
		if (this.prologPlayer) {
			this.playback?.command("next");
			return;
		}
		this.engine?.redo();
		this.updateStatus();
	}

	/** Switches between entering a value and entering notes. */
	toggleEntryMode(): void {
		if (this.prologPlayer) return;
		this.engine?.toggleEntryMode();
		this.updateStatus();
	}
	private applyAssistance(action: string): void {
		if (this.prologPlayer) {
			if (action === "reset-game") this.playback?.command("restart");
			if (action === "show-solution") this.playback?.command("end");
			return;
		}
		if (!this.engine) return;
		switch (action) {
			case "reset-game":
				this.engine.resetGame();
				this.focusedCell = null;
				break;
			case "show-incorrect":
				this.engine.showIncorrectCells();
				break;
			case "clear-incorrect":
				this.engine.clearIncorrectCells();
				break;
			case "show-cell":
				if (this.focusedCell) {
					this.engine.showCell(this.focusedCell.row, this.focusedCell.col);
				}
				break;
			case "show-solution":
				this.engine.showSolution();
				break;
			default:
				break;
		}

		this.updateStatus();
	}

	/** Opens or closes the game assistance menu. */
	toggleHelp(): void {
		toggleGameHelp(this);
	}

	/** Opens the rules of this game in its drawer. */
	showRules(): void {
		showGameRules(this);
	}
}

/**
 * Registers `<tp-yakazu>` custom element once.
 */
if (!customElements.get("tp-yakazu")) {
	customElements.define("tp-yakazu", TpYakazu);
}

declare global {
	interface HTMLElementTagNameMap {
		"tp-yakazu": TpYakazu;
	}
}
