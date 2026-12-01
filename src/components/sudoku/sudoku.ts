import { showGameRules, toggleGameHelp } from "../../utilities/game-header.js";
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

import { SudokuEngine } from "@tp/tp-utilities/games/sudoku";
import {
	gameActivity,
	mountLegacyGameHeader,
} from "../../utilities/game-header.js";
import { type TpComponentStyle, TpRenderable } from "../base/base.js";
import "../button/button.js";
import type { TpIconButton } from "../icon-button/icon-button.js";
import style from "./sudoku.css?inline";

export { readSudokuClues, showSudokuBoard, type SudokuGrid } from "./sudoku-board.js";
export { sudokuExamples } from "./sudoku-examples.js";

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

	/**
	 * Lifecycle hook: invoked when element is inserted into DOM.
	 * Initializes the puzzle engine and renders the UI.
	 * Puzzle data is loaded from the puzzle attribute or parsed from light DOM.
	 * The legacy data-sudoku-puzzle attribute remains supported for backward compatibility.
	 *
	 * @summary Connects the Sudoku puzzle to the document.
	 * @internal
	 */
	protected override connectedCallback(): void {
		super.connectedCallback();
		this.classList.add("tp-sudoku");
		const puzzle =
			this.getAttribute("puzzle") ??
			this.dataset.sudokuPuzzle ??
			this.parsePuzzleFromLists();

		if (!puzzle) {
			this.renderError("Empty sudoku puzzle");
			return;
		}

		try {
			this.engine = new SudokuEngine({
				onChange: () => this.updateStatus(),
			});
			this.engine.initialize(puzzle);
			this.render();
		} catch (error) {
			this.renderError(error instanceof Error ? error.message : String(error));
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
      <div class="tp-sudoku-container">
        <div class="tp-sudoku-header">
          <div class="tp-sudoku-title">Sudoku</div>
          <div class="tp-sudoku-controls">
            <tp-button class="tp-sudoku-mode" size="s" variant="neutral" label="Game"><span data-entry-mode-label>Game</span></tp-button>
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

        <div class="tp-sudoku-grid"></div>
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

		if (!this.engine || !this.gridElement) return;

		this.engine.renderGrid(this.gridElement);
		this.attachEventListeners();
		mountLegacyGameHeader(this, "sudoku");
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

		this.undoButton.disabled = !this.engine.canUndo();
		this.redoButton.disabled = !this.engine.canRedo();
		const noteMode = this.engine.getEntryMode() === "note";
		const modeLabel = noteMode ? "Note" : "Game";
		const modeText = this.modeButton.querySelector("[data-entry-mode-label]");
		if (modeText) modeText.textContent = modeLabel;
		this.modeButton.setAttribute("label", modeLabel);
		this.modeButton.setAttribute("variant", noteMode ? "brand" : "neutral");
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
		this.innerHTML = `<div class="tp-sudoku-error">Error: ${message}</div>`;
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
		this.engine?.undo();
		this.updateStatus();
	}

	/** Restores the next grid state and updates the controls. */
	redo(): void {
		this.engine?.redo();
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
 * Registers `<tp-sudoku>` custom element once.
 */
if (!customElements.get("tp-sudoku")) {
	customElements.define("tp-sudoku", TpSudoku);
}
