/**
 * @module components/binary
 * @summary Binary puzzle web component.
 *
 * Provides interactive Binary puzzle solving with the `<tp-binary>` custom element.
 * Supports puzzle loading from attributes or HTML list structures.
 *
 * Features:
 * - Interactive cell solving with visual feedback
 * - Undo/redo functionality
 * - Assistance options (show cell, show solution, clear incorrect)
 * - Real-time validation and progress tracking
 *
 * @example
 * // From attribute
 * <tp-binary puzzle="row1&#10;row2&#10;..."></tp-binary>
 *
 * @example
 * // From HTML list
 * <tp-binary>
 *   <ol>
 *     <li>row1</li>
 *     <li>row2</li>
 *   </ol>
 * </tp-binary>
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

import { BinaryEngine, parseBinary } from "@tp/tp-utilities/games/binary";
import {
	gameActivity,
	mountLegacyGameHeader,
} from "../../utilities/game-header.js";
import { type TpComponentStyle, TpRenderable } from "../base/base.js";
import type { TpIconButton } from "../icon-button/icon-button.js";
import "../button/button.js";

import { GamePlayback, playbackMarkup } from "../../utilities/game-playback.js";
import type { TpDropdown } from "../dropdown/dropdown.js";
import style from "./binary.css?inline";
import { type BinaryMove, describeBinaryMove } from "./binary-playback.js";
import { binaryQuery } from "./binary-prolog.js";

const sizes = [6, 8, 10, 12];
let nextMenuId = 0;

/**
 * The custom `<tp-binary>` element displays an interactive Binary puzzle.
 *
 * The Binary puzzle is a logical puzzle where grid cells must be filled with 0 or 1
 * following specific rules. This component provides a complete UI with grid rendering,
 * controls, and game state management.
 *
 * @summary Displays an interactive Binary puzzle.
 * @tagname tp-binary
 * @cssprop [--tp-binary-clock-size=0.85rem] Font size of the game chronometer.
 * @cssprop [--tp-binary-game-icon-size=2em] Size of the game icon in the header and rules drawer.
 * @cssprop --tp-game-cell-size Size of each game cell.
 * @cssprop --tp-game-symbol-font-size Font size of the symbols inside game cells.
 * @cssprop --tp-game-symbol-font-weight Font weight of the symbols inside game cells.
 *
 * @attr {string} puzzle = "" - Puzzle rows separated by newlines.
 *
 * @example
 * <tp-binary>
 *         <ol>
 *           <li>1010110!0</li>
 *           <li>01!01!0011!</li>
 *           <li>0010101!1!</li>
 *           <li>11!01!0100</li>
 *           <li>10011001!</li>
 *           <li>0!110!1010</li>
 *           <li>0110!0!101</li>
 *           <li>10!0101!10</li>
 *         </ol>
 *       </tp-binary>
 */
export class TpBinary extends TpRenderable {
	protected static override readonly componentStyle: TpComponentStyle = {
		id: "tp-binary-styles",
		cssText: style,
	};

	/**
	 * Core puzzle engine managing game logic and validation.
	 * @private
	 */
	private engine: BinaryEngine | null = null;
	private readonly menuId = ++nextMenuId;
	private currentPuzzle = "";
	private player = "user";
	private revision = 0;
	private playback?: GamePlayback<BinaryMove>;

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
	eraseCell(row: number, col: number, backward = false): void {
		if (this.gridElement?.inert || this.inert) return;
		this.engine?.eraseCell(row, col, backward);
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

	private gridElement: HTMLElement | null = null;

	/**
	 * Element displaying game status and progress information.
	 * @private
	 */
	private statusElement: HTMLElement | null = null;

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
	 * Lifecycle hook: invoked when element is inserted into DOM.
	 * Initializes the puzzle engine and renders the UI.
	 *
	 * Puzzle data is loaded from the puzzle attribute or parsed from light DOM.
	 * The legacy data-binary-puzzle attribute remains supported for backward compatibility.
	 * If puzzle loading fails, renders an error message.
	 *
	 * @summary Connects the Binary puzzle to the document.
	 * @internal
	 */
	protected override connectedCallback(): void {
		super.connectedCallback();
		this.classList.add("tp-binary");
		const puzzle =
			this.getAttribute("puzzle") ??
			this.dataset.binaryPuzzle ??
			this.parsePuzzleFromLists() ??
			this.currentPuzzle;

		if (!puzzle) {
			this.render();
			this.statusElement?.replaceChildren("Empty binary puzzle");
			this.statusElement?.classList.add("tp-binary-error");
			return;
		}

		try {
			this.engine = new BinaryEngine({
				onChange: () => this.updateStatus(),
			});
			this.engine.initialize(puzzle);
			this.currentPuzzle = puzzle;
			this.player =
				this.getAttribute("player") === "prolog" ? "prolog" : "user";
			this.render();
			if (this.player === "prolog" && !this.inert)
				void this.preparePlayback(++this.revision);
		} catch (error) {
			this.renderError(error instanceof Error ? error.message : String(error));
		}
	}

	/**
	 * Parses puzzle definition from light DOM list structure.
	 * Looks for <ol> or <ul> elements and extracts row content from <li> items.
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
		const size =
			this.currentPuzzle
				.trim()
				.split(/\n/)
				.filter((row) => row.trim()).length || 6;
		this.innerHTML = `
      <div class="tp-binary-container">
        <div class="tp-binary-header">
          <div class="tp-binary-title">Binary</div>
          <div class="tp-binary-controls">
            <tp-icon-button class="tp-binary-undo" name="undo" label="Undo" disabled></tp-icon-button>
            <tp-icon-button class="tp-binary-redo" name="redo" label="Redo" disabled></tp-icon-button>
            <select class="tp-binary-assist" aria-label="Assistance actions">
              <option value="">Assist…</option>
              <option value="reset-game">Reset the game</option>
              <option value="show-incorrect">Show all incorrect boxes</option>
              <option value="clear-incorrect">Clear the incorrect boxes</option>
              <option value="show-cell">Show the box</option>
              <option value="show-solution">Show the solution</option>
            </select>
          </div>
        </div>

        <div class="tp-game-entry-board" style="--tp-game-columns:${size}">
          <tp-toolbar class="tp-binary-menus tp-toolbar-embedded">
            <tp-button id="create-binary-${this.menuId}" size="s" variant="brand" aria-haspopup="menu">Create: ${size}×${size}</tp-button>
            <tp-dropdown anchor="#create-binary-${this.menuId}" outside-click><ul>${sizes.map((n) => `<li data-size="${n}">${n}×${n}</li>`).join("")}</ul></tp-dropdown>
            <tp-button id="player-binary-${this.menuId}" size="s" variant="brand" aria-haspopup="menu" ${!this.engine || this.hasAttribute("player-disabled") ? "disabled" : ""}><span data-player-label>Player: ${this.player === "prolog" ? "Prolog" : "User"}</span></tp-button>
            <tp-dropdown anchor="#player-binary-${this.menuId}" outside-click><ul><li data-player="user">User</li><li data-player="prolog">Prolog</li></ul></tp-dropdown>
            <tp-button class="tp-binary-mode" size="s" section="end" variant="brand" aria-pressed="false" ${this.engine ? "" : "disabled"}><span data-entry-mode-label>Game</span></tp-button>
          </tp-toolbar>
          <div class="tp-binary-grid"></div>
          ${this.player === "prolog" && !this.inert ? playbackMarkup("binary", this.menuId) : ""}
        </div>
        <div class="tp-binary-status"></div>
      </div>
    `;

		this.gridElement = this.querySelector(".tp-binary-grid");
		this.statusElement = this.querySelector(".tp-binary-status");
		this.undoButton = this.querySelector(".tp-binary-undo") as TpIconButton;
		this.redoButton = this.querySelector(".tp-binary-redo") as TpIconButton;
		this.assistSelect = this.querySelector(
			".tp-binary-assist",
		) as HTMLSelectElement;

		this.playback?.stop();
		this.playback = undefined;
		this.bindMenus();
		if (!this.engine || !this.gridElement) {
			this.querySelector(".tp-binary-header")?.setAttribute("hidden", "");
			this.gridElement?.setAttribute("hidden", "");
			return;
		}

		this.engine.renderGrid(this.gridElement);
		this.gridElement.inert = this.player === "prolog";
		this.attachEventListeners();
		mountLegacyGameHeader(this, "binary");
		this.updateStatus();
	}

	private bindMenus(): void {
		for (const menu of this.querySelectorAll<TpDropdown>(
			".tp-binary-menus tp-dropdown",
		)) {
			const trigger = menu.previousElementSibling;
			trigger?.setAttribute("aria-expanded", "false");
			trigger?.addEventListener("click", () => {
				if (!trigger.hasAttribute("disabled")) menu.toggle();
			});
			menu.addEventListener("tp-dropdown-toggle", () =>
				trigger?.setAttribute("aria-expanded", String(menu.open)),
			);
			const choose = (event: Event) => {
				const item =
					event.target instanceof Element ? event.target.closest("li") : null;
				if (item && !trigger?.hasAttribute("disabled")) {
					if (item.dataset.size) void this.create(Number(item.dataset.size));
					else if (
						item.dataset.player === "user" ||
						item.dataset.player === "prolog"
					)
						void this.setPlayer(item.dataset.player);
				}
			};
			menu.addEventListener("click", choose);
			menu.addEventListener("keydown", (event) => {
				if (event.key === "Enter" || event.key === " ") choose(event);
			});
		}
		this.querySelector(".tp-binary-mode")?.addEventListener("click", () =>
			this.toggleEntryMode(),
		);
	}

	/** Switches between entering digits and entering notes on the player's board. */
	toggleEntryMode(): void {
		if (!this.engine || this.player === "prolog") return;
		this.engine.noteMode = !this.engine.noteMode;
		this.updateStatus();
	}

	/** Generates and displays a puzzle of the requested supported size. */
	async create(size: number): Promise<void> {
		if (sizes.includes(size) && !this.inert) await this.configure(size);
	}

	/** Switches between human play and the Prolog solution player. */
	async setPlayer(player: "user" | "prolog"): Promise<void> {
		if (this.engine && !this.inert && !this.hasAttribute("player-disabled"))
			await this.configure(player);
	}

	private async configure(choice: number | "user" | "prolog"): Promise<void> {
		const revision = ++this.revision;
		const size = typeof choice === "number" ? choice : 0;
		try {
			if (sizes.includes(size)) {
				const answer = await binaryQuery(
					`example(${size},Base), clue_count(Base,Min), Target is Min+2, generate_puzzle(${size},Target,Clues,Solution)`,
				);
				if (revision !== this.revision || !this.isConnected) return;
				const clues = answer.Clues as number[][];
				const solution = answer.Solution as number[][];
				this.currentPuzzle = solution
					.map((row, r) =>
						row.map((d, c) => (clues[r]?.[c] === -1 ? d : `${d}!`)).join(""),
					)
					.join("\n");
				this.engine = new BinaryEngine({ onChange: () => this.updateStatus() });
				this.engine.initialize(this.currentPuzzle);
				if (!this.hasAttribute("player-disabled")) this.player = "user";
				this.render();
				if (this.player === "prolog") await this.preparePlayback(revision);
			} else if (choice === "user" && this.engine) {
				if (this.player === "prolog") this.engine.resetGame();
				this.player = "user";
				this.render();
			} else if (choice === "prolog" && this.engine) {
				this.player = "prolog";
				this.render();
				await this.preparePlayback(revision);
			}
		} catch (error) {
			if (revision === this.revision && this.isConnected && this.statusElement)
				this.statusElement.textContent =
					error instanceof Error ? error.message : String(error);
		}
	}

	protected disconnectedCallback(): void {
		this.revision++;
		this.playback?.stop();
	}

	private async preparePlayback(revision: number): Promise<void> {
		try {
			const cells = parseBinary(this.currentPuzzle);
			const clues = cells.map((row) =>
				row.map((cell) => (cell.isInitial ? Number(cell.value) : -1)),
			);
			const reference = cells.map((row) =>
				row.map((cell) => Number(cell.solution)),
			);
			const answer = await binaryQuery(
				`Clues=${JSON.stringify(clues)}, Solution=${JSON.stringify(reference)}, solve(Clues,Solution), replay(Clues,Solution,Moves)`,
			);
			if (revision !== this.revision || !this.isConnected || !this.engine)
				return;
			this.playback = new GamePlayback(
				this,
				answer.Moves as BinaryMove[],
				(moves) => {
					this.engine?.displaySteps(
						moves.map(([, r, c, d]) => [r - 1, c - 1, d === 0 ? "0" : "1"]),
					);
					this.updateStatus();
				},
				describeBinaryMove,
			);
			this.playback.command("restart");
		} catch (error) {
			if (revision === this.revision && this.statusElement)
				this.statusElement.textContent =
					error instanceof Error ? error.message : String(error);
		}
	}

	/**
	 * Attaches event listeners to interactive elements.
	 * Sets up undo/redo button handlers and assists menu actions.
	 * Prevents default mousedown behavior to keep focus on grid.
	 *
	 * @private
	 */
	private attachEventListeners(): void {
		if (
			!this.undoButton ||
			!this.redoButton ||
			!this.assistSelect ||
			!this.gridElement
		)
			return;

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

		for (const button of [this.undoButton, this.redoButton]) {
			button.addEventListener("mousedown", (e) => {
				e.preventDefault();
			});
		}
	}

	/**
	 * Updates the UI with current game status.
	 * Refreshes undo/redo button states and displays progress/completion message.
	 * Shows either empty cell count or incorrect cells if visible.
	 *
	 * @private
	 */
	private updateStatus(): void {
		if (
			!this.statusElement ||
			!this.engine ||
			!this.undoButton ||
			!this.redoButton
		)
			return;

		const mode = this.querySelector(".tp-binary-mode");
		const modeLabel = mode?.querySelector("[data-entry-mode-label]");
		if (modeLabel)
			modeLabel.textContent = this.engine.noteMode ? "Note" : "Game";
		mode?.toggleAttribute("disabled", this.player === "prolog");
		mode?.setAttribute("aria-pressed", String(Boolean(this.engine.noteMode)));
		const playerLabel = this.querySelector("[data-player-label]");
		if (playerLabel)
			playerLabel.textContent =
				this.player === "prolog" ? "Player: Prolog" : "Player: User";
		const validation = this.engine.getValidation();
		gameActivity(this, this.engine.canUndo(), validation.isComplete);
		this.undoButton.disabled = !(
			this.playback?.canPrevious ?? this.engine.canUndo()
		);
		this.redoButton.disabled = !(
			this.playback?.canNext ?? this.engine.canRedo()
		);
		this.statusElement.className = "tp-binary-status";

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
		this.innerHTML = `<div class="tp-binary-error">Error: ${message}</div>`;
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
	private applyAssistance(action: string): void {
		if (!this.engine) return;
		switch (action) {
			case "reset-game":
				if (this.playback) this.playback.command("restart");
				else this.engine.resetGame();
				break;
			case "show-incorrect":
				this.engine.showIncorrectCells();
				break;
			case "clear-incorrect":
				this.engine.clearIncorrectCells();
				break;
			case "show-cell":
				if (this.engine?.getActiveCell()) {
					const active = this.engine.getActiveCell();
					if (active) {
						this.engine.showCell(active.row, active.col);
					}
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
 * Registers `<tp-binary>` custom element once.
 */
if (!customElements.get("tp-binary")) {
	customElements.define("tp-binary", TpBinary);
}
