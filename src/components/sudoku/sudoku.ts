/**
 * @module components/sudoku
 * @summary Sudoku game web component.
 *
 * Provides interactive Sudoku puzzle solving via the `<tp-sudoku>` custom element.
 * Features dual entry modes (game/note) and complete game mechanics.
 *
 * Features:
 * - Interactive 9x9 grid with automatic zone marking
 * - Dual entry modes: Game (single digit) and Note (pencil marks)
 * - Real-time validation with visual highlighting of errors
 * - Undo/redo functionality
 * - Assistance options (show cell, show solution, clear errors)
 * - Entry mode toggling with mode button
 * - Progress tracking and completion detection
 *
 * @example
 * // From attribute
 * <tp-sudoku puzzle="row1&#10;row2&#10;..."></tp-sudoku>
 *
 * @example
 * // From HTML list
 * <tp-sudoku>
 *   <ol>
 *     <li>row1</li>
 *     <li>row2</li>
 *   </ol>
 * </tp-sudoku>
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

import { parseSudoku, SudokuEngine } from "@tp/tp-utilities/games/sudoku";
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
import style from "./sudoku.css?inline";
import { encodeSudoku, type SudokuGrid } from "./sudoku-board.js";
import {
	evaluateGrid,
	generateGrid,
	levels,
	replaySteps,
	type SudokuEvaluation,
	type SudokuLevel,
	type SudokuMove,
	solveGrid,
} from "./sudoku-prolog.js";

let menuSequence = 0;

export {
	encodeSudoku,
	readSudokuClues,
	type SudokuGrid,
	showSudokuBoard,
} from "./sudoku-board.js";
export { sudokuExamples } from "./sudoku-examples.js";
export type { SudokuEvaluation, SudokuLevel } from "./sudoku-prolog.js";
export { levels as sudokuLevels } from "./sudoku-prolog.js";

/**
 * The custom `<tp-sudoku>` element displays an interactive Sudoku puzzle.
 *
 * The component supports both game mode (single entries) and note mode (pencil marks).
 *
 * @summary Displays an interactive Sudoku puzzle.
 * @tagname tp-sudoku
 * @cssprop [--tp-sudoku-clock-size=0.85rem] Font size of the game chronometer.
 * @cssprop [--tp-sudoku-game-icon-size=2em] Size of the game icon in the header and rules drawer.
 * @cssprop --tp-game-cell-size Size of each game cell.
 * @cssprop --tp-game-symbol-font-size Font size of the symbols inside game cells.
 * @cssprop --tp-game-symbol-font-weight Font weight of the symbols inside game cells.
 * @cssprop --tp-game-columns Number of columns in the game grid.
 *
 * @attr {"user" | "prolog"} player = "user" - Player selected when a puzzle is installed.
 * @attr {boolean} playback-disabled = false - Disables built-in Prolog playback for externally controlled boards.
 * @attr {boolean} player-disabled = false - Disables the Player menu.
 * @attr {"basic" | "intermediate" | "advanced" | "expert"} level = "basic" - Difficulty of an authored puzzle (use "unrated" until evaluated) or requested generation level.
 * @attr {string} puzzle = "" - Puzzle rows separated by newlines.
 *
 * @example
 * <tp-sudoku>
 *         <ol>
 *           <li>36!518927!4!</li>
 *           <li>18472!36!59</li>
 *           <li>729!65!43!18</li>
 *           <li>93281!7546!</li>
 *           <li>5!4!1936827!</li>
 *           <li>876245!9!31</li>
 *           <li>2!1!7368!495!</li>
 *           <li>4!98!57!2163</li>
 *           <li>6534!9!1782</li>
 *         </ol>
 *       </tp-sudoku>
 */
export class TpSudoku extends TpRenderable {
	protected static override readonly componentStyle: TpComponentStyle = {
		id: "tp-sudoku-styles",
		cssText: style,
	};

	/**
	 * Core puzzle engine managing game logic and validation.
	 * @private
	 */
	private engine: SudokuEngine | null = null;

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
	 * Container element for the interactive 9x9 game grid.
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

	private playback?: Pick<
		GamePlayback<SudokuMove>,
		"stop" | "command" | "activate" | "setSpeed" | "canPrevious" | "canNext"
	>;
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

	private readonly menuId = ++menuSequence;
	private revision = 0;
	private listPuzzle: string | undefined;
	private currentPuzzle = "";
	private creating?: Promise<void>;
	private creationLevel: SudokuLevel | "any" | "unrated" = "basic";
	private player: "user" | "prolog" = "user";

	/**
	 * Lifecycle hook: invoked when element is inserted into DOM.
	 * Initializes the puzzle engine and renders the UI.
	 * List-authored rows take priority, followed by puzzle attributes and generation.
	 * The legacy data-sudoku-puzzle attribute remains supported for backward compatibility.
	 *
	 * @summary Connects the Sudoku puzzle to the document.
	 * @internal
	 */
	protected override connectedCallback(): void {
		super.connectedCallback();
		this.classList.add("tp-sudoku");
		// A parser-created custom element can connect before its <ol> is parsed.
		if (
			this.ownerDocument.readyState === "loading" &&
			!this.firstElementChild &&
			!this.hasAttribute("puzzle") &&
			!this.dataset.sudokuPuzzle
		) {
			this.ownerDocument.addEventListener("DOMContentLoaded", this.initialize, {
				once: true,
			});
		} else this.initialize();
	}

	private readonly initialize = (): void => {
		this.revision++;
		this.listPuzzle = this.parsePuzzleFromLists() ?? this.listPuzzle;
		const puzzle =
			this.listPuzzle ??
			this.getAttribute("puzzle") ??
			this.dataset.sudokuPuzzle ??
			this.currentPuzzle;
		if (puzzle) {
			const requestedLevel = this.getAttribute("level");
			const configuredLevel =
				requestedLevel === "unrated"
					? "unrated"
					: levels.find((level) => level === requestedLevel);
			if (
				configuredLevel &&
				(this.listPuzzle ||
					this.hasAttribute("puzzle") ||
					this.dataset.sudokuPuzzle)
			)
				this.creationLevel = configuredLevel;
			try {
				this.installPuzzle(puzzle);
				this.startConfiguredPlayback();
			} catch (error) {
				this.renderError(
					error instanceof Error ? error.message : String(error),
				);
			}
		} else if (this.listPuzzle === "") {
			this.renderError("Empty sudoku puzzle");
		} else {
			this.render();
			const level = this.getAttribute("level") ?? "basic";
			this.runCommand(this.create(level as SudokuLevel));
		}
	};

	public disconnectedCallback(): void {
		this.playback?.stop();
		this.ownerDocument.removeEventListener("DOMContentLoaded", this.initialize);
		this.revision++;
	}

	private installPuzzle(
		puzzle: string,
		player: "prolog" | "user" = this.getAttribute("player") === "prolog"
			? "prolog"
			: "user",
	): void {
		this.playback?.stop();
		this.playback = undefined;
		const engine = new SudokuEngine({ onChange: () => this.updateStatus() });
		engine.initialize(puzzle);
		resetGameClock(this);
		this.engine = engine;
		this.currentPuzzle = puzzle;
		this.focusedCell = null;
		this.player = player;
		this.render();
	}

	/** Generates and displays a unique puzzle at the requested logical difficulty. */
	public async create(
		level: SudokuLevel | "any" = "basic",
		target?: number,
	): Promise<void> {
		const revision = ++this.revision;
		if (this.statusElement) this.statusElement.textContent = "Creating puzzle…";
		const task = generateGrid(level, target).then(({ clues, solution }) => {
			if (revision === this.revision) {
				this.creationLevel = level;
				this.installPuzzle(encodeSudoku(clues, solution));
				this.startConfiguredPlayback();
			}
		});
		this.creating = task;
		try {
			await task;
		} finally {
			if (this.creating === task) this.creating = undefined;
		}
	}

	private async waitForInitialGrid(): Promise<void> {
		while (!this.currentPuzzle && this.creating) await this.creating;
		if (!this.currentPuzzle) throw new Error("No Sudoku puzzle is available.");
	}

	private startConfiguredPlayback(): void {
		if (this.player === "prolog" && !this.hasAttribute("playback-disabled"))
			this.runCommand(this.solve(true));
	}

	/** Solve the puzzle; pass true to start playback paused at the initial clues. */
	public async solve(fromBeginning = false): Promise<SudokuGrid> {
		if (!this.currentPuzzle) await this.waitForInitialGrid();
		const revision = ++this.revision;
		const cells = parseSudoku(this.currentPuzzle);
		const clues = cells.map((row) => row.map((cell) => Number(cell.value)));
		this.playback?.stop();
		if (this.statusElement) this.statusElement.textContent = "Solving puzzle…";
		let solution = await solveGrid(clues);
		// An authored puzzle can include hidden digits even when its clues admit multiple solutions.
		if (
			cells.some((row, r) =>
				row.some(
					(cell, c) =>
						cell.solution && Number(cell.solution) !== solution[r]?.[c],
				),
			)
		) {
			solution = await solveGrid(
				cells.map((row) => row.map((cell) => Number(cell.solution ?? 0))),
			);
		}
		if (revision !== this.revision) return solution;
		const moves = await replaySteps(clues, solution);
		if (revision === this.revision) {
			this.installPuzzle(encodeSudoku(clues, solution), "prolog");
			if (this.hasAttribute("playback-disabled")) {
				this.revealSolution();
			} else {
				this.playback = new GamePlayback(
					this,
					moves,
					(steps) => {
						this.engine?.displaySteps(steps);
						this.updateStatus();
					},
					([technique, kind, effects]) => {
						const title =
							technique === "search"
								? "Prolog search"
								: technique.replaceAll("_", " ");
						const changes = effects.map(
							([p, d]) =>
								`${d} ${kind === "place" ? "at" : "from"} r${Math.ceil(p / 9)}c${((p - 1) % 9) + 1}`,
						);
						return `${title}. ${kind === "place" ? "Place" : "Remove"} ${changes.join(", ")}.`;
					},
				);
				this.playback.command(fromBeginning ? "restart" : "end");
			}
		}
		return solution;
	}

	/** Replay annotated deductions with a preview and an application frame for each move. */
	public showWalkthrough(
		steps: { move: SudokuMove; hint: string; result: string }[],
		onFrame?: (frame: number) => void,
	): void {
		this.revision++;
		this.removeAttribute("playback-disabled");
		this.installPuzzle(this.currentPuzzle, "prolog");
		const frames = steps.flatMap(({ move, hint, result }) => [
			{ move, apply: false, message: hint },
			{ move, apply: true, message: result },
		]);
		this.playback = new GamePlayback(
			this,
			frames,
			(shown) => {
				this.engine?.displaySteps(
					shown.filter((f) => f.apply).map((f) => f.move),
					true,
				);
				const last = shown.at(-1);
				const cells = this.querySelectorAll(".tp-sudoku-cell");
				for (const [position, digit] of last?.move[2] ?? []) {
					const cell = cells[position - 1];
					cell?.classList.add("walk-target");
					cell
						?.querySelector(`.tp-sudoku-notes > :nth-child(${digit})`)
						?.classList.add("walk-candidate");
				}
				this.updateStatus();
				onFrame?.(shown.length);
			},
			(frame) => frame.message,
			(frame) =>
				Math.max(
					frame.apply ? 3000 : 6500,
					350 * frame.message.split(/\s+/).length,
				),
		);
		this.playback.command("restart");
	}

	/** Rates the starting clues; returns null when the available techniques cannot finish. */
	public async estimate(): Promise<SudokuLevel | null> {
		return (await this.evaluate()).level;
	}

	/** Returns uniqueness (2 means at least two solutions), difficulty and the ordered deductions. */
	public async evaluate(): Promise<SudokuEvaluation> {
		if (!this.currentPuzzle) await this.waitForInitialGrid();
		return evaluateGrid(this.clues);
	}

	/** Starting clues in row order, with zeros for empty cells. */
	public get clues(): SudokuGrid {
		return parseSudoku(this.currentPuzzle).map((row) =>
			row.map((cell) => Number(cell.value)),
		);
	}

	private runCommand(command: Promise<unknown>): void {
		const revision = this.revision;
		void command.catch((error) => {
			if (revision === this.revision && this.statusElement)
				this.statusElement.textContent =
					error instanceof Error ? error.message : String(error);
		});
	}

	/**
	 * Parses puzzle definition from light DOM list structure.
	 * Extracts row content from <ol> or <ul> and <li> elements.
	 *
	 * @returns Puzzle string with rows joined by newlines, or undefined if no list found.
	 * @private
	 */
	private parsePuzzleFromLists(): string | undefined {
		const list =
			this.querySelector(":scope > ol") ?? this.querySelector(":scope > ul");

		if (!list) {
			return undefined;
		}

		const rows = Array.from(list.children)
			.filter((child): child is HTMLLIElement => child.tagName === "LI")
			.map((item) => item.textContent?.trim() ?? "")
			.filter((line) => line.length > 0);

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
      <div class="tp-sudoku-container">
        <div class="tp-sudoku-header">
          <div class="tp-sudoku-title">Sudoku</div>
          <div class="tp-sudoku-controls">
            <tp-icon-button class="tp-sudoku-undo" name="undo" label="Undo" disabled></tp-icon-button>
            <tp-icon-button class="tp-sudoku-redo" name="redo" label="Redo" disabled></tp-icon-button>
            <select class="tp-sudoku-assist" aria-label="Assistance actions">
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
        <tp-toolbar class="tp-sudoku-menus tp-toolbar-embedded">
          <tp-button id="create-sudoku-${this.menuId}" size="s" variant="brand" aria-haspopup="menu">Create: ${this.creationLevel[0]?.toUpperCase()}${this.creationLevel.slice(1)}</tp-button>
          <tp-dropdown anchor="#create-sudoku-${this.menuId}" outside-click><ul>${levels.map((level) => `<li data-level="${level}">${level[0]?.toUpperCase()}${level.slice(1)}</li>`).join("")}</ul></tp-dropdown>
          <tp-button id="player-sudoku-${this.menuId}" ${this.hasAttribute("player-disabled") ? "disabled" : ""} size="s" variant="brand" aria-haspopup="menu"> <span data-sudoku-player-label>Player: ${this.player === "prolog" ? "Prolog" : "User"}</span></tp-button>
          <tp-dropdown anchor="#player-sudoku-${this.menuId}" outside-click><ul><li data-player="user">User</li><li data-player="prolog">Prolog</li></ul></tp-dropdown>
          <tp-button class="tp-sudoku-mode" size="s" section="end" variant="brand" label="Game"><span data-entry-mode-label>Game</span></tp-button>
        </tp-toolbar>
        <div class="tp-sudoku-grid"></div>
        ${this.engine && this.player === "prolog" && !this.hasAttribute("playback-disabled") ? playbackMarkup("sudoku", this.menuId) : ""}
        </div>
        <div class="tp-sudoku-status"></div>
      </div>
    `;

		this.gridElement = this.querySelector(".tp-sudoku-grid");
		this.statusElement = this.querySelector(".tp-sudoku-status");
		this.modeButton = this.querySelector(".tp-sudoku-mode") as HTMLElement;
		this.undoButton = this.querySelector(".tp-sudoku-undo") as TpIconButton;
		this.redoButton = this.querySelector(".tp-sudoku-redo") as TpIconButton;
		this.assistSelect = this.querySelector(
			".tp-sudoku-assist",
		) as HTMLSelectElement;

		this.bindMenus();
		if (!this.engine || !this.gridElement) {
			this.querySelector(".tp-sudoku-header")?.setAttribute("hidden", "");
			this.gridElement?.setAttribute("hidden", "");
			return;
		}

		this.gridElement.inert = this.player === "prolog";
		this.modeButton.toggleAttribute("disabled", this.player === "prolog");
		this.engine.renderGrid(this.gridElement);
		this.attachEventListeners();
		mountLegacyGameHeader(this, "sudoku");
		this.updateStatus();
	}

	/** Switches the current puzzle between user and Prolog play. */
	async setPlayer(player: "user" | "prolog"): Promise<void> {
		if (!this.engine || this.inert || this.hasAttribute("player-disabled"))
			return;
		if (player === "prolog") await this.solve(true);
		else {
			this.revision++;
			if (this.player === "prolog")
				this.installPuzzle(this.currentPuzzle, "user");
			else this.updateStatus();
		}
	}
	private bindMenus(): void {
		for (const menu of this.querySelectorAll<TpDropdown>(
			".tp-sudoku-menus tp-dropdown",
		)) {
			const trigger = menu.previousElementSibling;
			trigger?.addEventListener("click", () => menu.toggle());
			trigger?.setAttribute("aria-expanded", "false");
			menu.addEventListener("tp-dropdown-toggle", () =>
				trigger?.setAttribute("aria-expanded", String(menu.open)),
			);
			const choose = (event: Event) => {
				const item =
					event.target instanceof Element ? event.target.closest("li") : null;
				if (!item) return;
				if (item.dataset.level)
					this.runCommand(this.create(item.dataset.level as SudokuLevel));
				else if (
					item.dataset.player === "prolog" ||
					item.dataset.player === "user"
				)
					this.runCommand(this.setPlayer(item.dataset.player));
			};
			menu.addEventListener("click", choose);
			menu.addEventListener("keydown", (event) => {
				if (event.key === "Enter" || event.key === " ") choose(event);
			});
		}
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

		// Track focused cell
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

		this.undoButton.disabled = !(
			this.playback?.canPrevious ?? this.engine.canUndo()
		);
		this.redoButton.disabled = !(
			this.playback?.canNext ?? this.engine.canRedo()
		);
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

		this.statusElement.className = "tp-sudoku-status";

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
		const error = document.createElement("div");
		error.className = "tp-sudoku-error";
		error.textContent = `Error: ${message}`;
		this.replaceChildren(error);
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
		if (this.playback) this.playback.command("previous");
		else this.engine?.undo();
		this.updateStatus();
	}

	/** Restores the next grid state and updates the controls. */
	redo(): void {
		if (this.playback) this.playback.command("next");
		else this.engine?.redo();
		this.updateStatus();
	}

	/** Switches between entering a value and entering notes. */
	toggleEntryMode(): void {
		this.engine?.toggleEntryMode();
		this.updateStatus();
	}
	private applyAssistance(action: string): void {
		if (!this.engine) return;
		switch (action) {
			case "reset-game":
				if (this.playback) this.playback.command("restart");
				else this.engine.resetGame();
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
				if (this.playback) this.playback.command("end");
				else this.engine.showSolution();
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
 * Registers `<tp-sudoku>` custom element once.
 */
if (!customElements.get("tp-sudoku")) {
	customElements.define("tp-sudoku", TpSudoku);
}

declare global {
	interface HTMLElementTagNameMap {
		"tp-sudoku": TpSudoku;
	}
}
