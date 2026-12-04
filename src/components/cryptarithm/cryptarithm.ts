/**
 * @module components/cryptarithm
 * @summary Cryptarithmetic puzzle web component.
 *
 * Provides interactive Cryptarithmetic puzzle solving via the `<tp-cryptarithm>` custom element.
 * Each letter maps to a unique digit (0-9), and the arithmetic equation must be satisfied.
 *
 * Features:
 * - Interactive digit assignment for letters
 * - Equation validation with constraint checking
 * - Detection of duplicate digits and leading zeros
 * - Undo/redo functionality
 * - Assistance options (show incorrect, show letter, show solution)
 * - Real-time validation feedback
 *
 * Puzzle data is loaded from attributes or HTML definition list structure.
 *
 * @example
 * // From attributes
 * <tp-cryptarithm
 *   equation="SEND + MORE = MONEY"
 *   solution="9567 + 1085 = 10652">
 * </tp-cryptarithm>
 */

// tp-docgen:dependencies:start
/**
 * @tp-dependency tp-base
 * @summary Shared base class for tp-* components.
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

import {
	CRYPTARITHM_CSS,
	CRYPTARITHM_STYLE_ID,
	CryptarithmEngine,
} from "@tp/tp-utilities/games/cryptarithm";
import {
	gameActivity,
	mountGameHeader,
	showGameRules,
	toggleGameHelp,
	updateGameHeader,
} from "../../utilities/game-header.js";
import { type TpComponentStyle, TpRenderable } from "../base/base.js";
import style from "./cryptarithm.css?inline";

/**
 * The custom `<tp-cryptarithm>` element displays an interactive cryptarithm puzzle.
 *
 * In cryptarithmetic, letters represent digits and must satisfy the displayed equation.
 * The puzzle is solved by finding the correct digit-to-letter mapping.
 *
 * @summary Displays an interactive cryptarithm puzzle.
 * @tagname tp-cryptarithm
 * @cssprop [--tp-cryptarithm-clock-size=0.85rem] Font size of the game chronometer.
 * @cssprop [--tp-cryptarithm-game-icon-size=2em] Size of the game icon in the header and rules drawer.
 *
 * @attr {string} equation = "" - Equation to solve.
 * @attr {string} solution = "" - Numeric solution matching the equation.
 * @accessibility The shared game toolbar provides labelled icon buttons and a Help menu. Clicking a letter focuses its assignment input.
 * @accessibilityresponsibility Provide an equation whose letter and digit relationships remain understandable without relying on color alone.
 * @keyboard {Tab / Shift+Tab} Moves among assignments, assistance options, undo and redo controls.
 * @keyboard {Number keys} Enters a digit in the focused letter assignment.
 *
 * @example
 * <tp-cryptarithm equation="SEND + MORE = MONEY" solution="9567 + 1085 = 10652"></tp-cryptarithm>
 */
export class TpCryptarithm extends TpRenderable {
	protected static override readonly componentStyle: TpComponentStyle = [
		{ id: CRYPTARITHM_STYLE_ID, cssText: CRYPTARITHM_CSS },
		{ id: `${CRYPTARITHM_STYLE_ID}-component`, cssText: style },
	];

	/**
	 * Core puzzle engine managing game logic and validation.
	 * @private
	 */
	private engine: CryptarithmEngine | null = null;

	/**
	 * Container element for the interactive puzzle board.
	 * @private
	 */
	private boardElement: HTMLElement | null = null;

	/**
	 * Element displaying game status, validation errors, and progress.
	 * @private
	 */
	private statusElement: HTMLElement | null = null;

	/**
	 * Lifecycle hook: invoked when element is inserted into DOM.
	 * Reads puzzle definition and initializes the engine and UI.
	 * If puzzle loading fails, renders an error message.
	 *
	 * @summary Connects the cryptarithm puzzle to the document.
	 * @internal
	 */
	protected override connectedCallback(): void {
		super.connectedCallback();
		this.classList.add("tp-cryptarithm");

		const attrs = this.readPuzzleDefinition();
		if (!attrs) {
			this.renderError("Empty cryptarithm puzzle");
			return;
		}

		const distinctLetters = new Set(
			attrs.equation.toUpperCase().match(/[A-Z]/g) ?? [],
		);
		if (distinctLetters.size > 10) {
			this.renderError(
				"Cryptarithm puzzles can use at most 10 distinct letters",
			);
			return;
		}

		try {
			this.engine = new CryptarithmEngine({
				onChange: () => this.updateStatus(),
			});
			this.engine.initialize(attrs.equation, attrs.solution);
			this.render();
		} catch (error) {
			this.renderError(error instanceof Error ? error.message : String(error));
		}
	}

	/**
	 * Reads puzzle definition from attributes or definition list structure.
	 * The legacy data-cryptarithm-equation and data-cryptarithm-solution
	 * attributes remain supported for backward compatibility.
	 *
	 * Expected definition list format:
	 * ```html
	 * <dl>
	 *   <dt>equation</dt>
	 *   <dd>SEND + MORE = MONEY</dd>
	 *   <dt>solution</dt>
	 *   <dd>S:9 E:5 N:6 D:7 M:1 O:0 R:8 Y:2</dd>
	 * </dl>
	 * ```
	 *
	 * @returns Object with equation and solution strings, or null if not found.
	 * @private
	 */
	private readPuzzleDefinition(): {
		equation: string;
		solution: string;
	} | null {
		const equationAttribute =
			this.getAttribute("equation")?.trim() ||
			this.dataset.cryptarithmEquation?.trim() ||
			"";
		const solutionAttribute =
			this.getAttribute("solution")?.trim() ||
			this.dataset.cryptarithmSolution?.trim() ||
			"";
		if (equationAttribute !== "" && solutionAttribute !== "") {
			return {
				equation: equationAttribute,
				solution: solutionAttribute,
			};
		}

		const dl = this.querySelector("dl");
		if (!dl) {
			return null;
		}

		let equation = "";
		let solution = "";
		let currentSection = "";

		for (const child of dl.children) {
			if (child.tagName === "DT") {
				currentSection = child.textContent?.trim().toLowerCase() ?? "";
			} else if (child.tagName === "DD") {
				const value = child.textContent?.trim() ?? "";
				if (currentSection === "equation") {
					equation = value;
				} else if (currentSection === "solution") {
					solution = value;
				}
			}
		}

		if (equation === "" || solution === "") {
			return null;
		}

		return { equation, solution };
	}

	/**
	 * Renders the component UI with the shared game toolbar.
	 * Initializes all DOM element references and attaches event listeners.
	 *
	 * @private
	 */
	protected override render(): void {
		if (!this.engine) return;
		const container = document.createElement("div");
		container.className = "tp-cryptarithm-container";
		const header = document.createElement("div");
		this.boardElement = document.createElement("div");
		this.boardElement.className = "tp-cryptarithm-board";
		this.statusElement = document.createElement("div");
		this.statusElement.className = "tp-cryptarithm-status";
		container.append(header, this.boardElement, this.statusElement);
		this.replaceChildren(container);

		mountGameHeader(this, {
			name: "Cryptarithm",
			icon: "cryptarithm",
			target: header,
			reset: () => this.reset(),
			undo: () => this.undo(),
			redo: () => this.redo(),
			canUndo: () => this.engine?.canUndo() ?? false,
			canRedo: () => this.engine?.canRedo() ?? false,
			help: () => [
				{
					id: "show-incorrect",
					label: "Show all incorrect letters",
					run: () => this.showIncorrect(),
				},
				{
					id: "clear-incorrect",
					label: "Clear the incorrect letters",
					run: () => this.clearIncorrect(),
				},
				{
					id: "show-letter",
					label: "Show the letter",
					run: () => this.revealLetter(),
				},
				{
					id: "show-solution",
					label: "Show the solution",
					run: () => this.revealSolution(),
				},
			],
		});
		// Keep the active assignment focused when history is used with the mouse.
		for (const action of ["undo", "redo"]) {
			const button = container.querySelector(
				`tp-icon-button[data-game-command="${action}"]`,
			);
			button?.classList.add(`tp-cryptarithm-${action}`);
		}
		container.addEventListener(
			"mousedown",
			(event) => {
				if (
					event.target instanceof Element &&
					event.target.closest(".tp-cryptarithm-undo, .tp-cryptarithm-redo")
				)
					event.preventDefault();
			},
			true,
		);
		this.engine.renderBoard(this.boardElement);
		this.boardElement.addEventListener("click", (event) => {
			const target = event.target;
			if (!(target instanceof Element)) {
				return;
			}

			const cell = target.closest(".tp-cryptarithm-char");
			const letter =
				cell
					?.querySelector(".tp-cryptarithm-char-symbol")
					?.textContent?.trim() ?? "";
			if (letter) this.selectLetter(letter);
		});

		this.updateStatus();
	}

	/**
	 * Updates the game status display.
	 * Shows completion message or constraint violation messages (duplicate digits, leading zeros, etc.).
	 * Displays current empty letter count.
	 * Updates undo/redo button states.
	 *
	 * @private
	 */
	private updateStatus(): void {
		if (!this.engine || !this.statusElement) return;

		const validation = this.engine.getValidation();
		gameActivity(this, this.engine.canUndo(), validation.isComplete);
		updateGameHeader(this);
		this.statusElement.className = "tp-cryptarithm-status";

		if (validation.isSolved) {
			this.statusElement.textContent = "✓ Solved!";
			this.statusElement.classList.add("success");
			return;
		}

		const messages: string[] = [];
		const emptyCount = this.engine.countEmptyLetters();
		const incorrectCount = this.engine.countIncorrectLetters();

		if (this.engine.isShowingIncorrectAssignments() && incorrectCount > 0) {
			messages.push(
				`${incorrectCount} incorrect letter${incorrectCount !== 1 ? "s" : ""} shown`,
			);
		} else {
			messages.push(`${emptyCount} empty letter${emptyCount !== 1 ? "s" : ""}`);
		}

		if (validation.hasDuplicateDigits) {
			messages.push("duplicate digits");
		}
		if (validation.hasLeadingZero) {
			messages.push("leading digit cannot be 0");
		}
		if (validation.isComplete && !validation.equationMatches) {
			messages.push("equation mismatch");
		}

		this.statusElement.textContent = messages.join(" · ");
		this.statusElement.classList.add("info");
	}

	/**
	 * Renders an error message when puzzle initialization fails.
	 *
	 * @param message - Error description to display.
	 * @private
	 */
	private renderError(message: string): void {
		this.innerHTML = `<div class="tp-cryptarithm-error">Error: ${message}</div>`;
	}

	/** Focuses the digit input for a puzzle letter. */
	selectLetter(letter: string): void {
		if (!/^[A-Z]$/.test(letter)) return;
		const selector = `.tp-cryptarithm-assignment-input[data-letter="${letter}"]`;
		if (!this.boardElement?.querySelector(selector)) return;
		this.engine?.setActiveLetter(letter, true);
		this.boardElement.querySelector<HTMLInputElement>(selector)?.focus();
	}
	/** Assigns a digit to an editable letter, or clears it with an empty value. */
	setAssignment(letter: string, value: string): boolean {
		return this.engine?.setAssignment(letter, value) ?? false;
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
	revealLetter(): void {
		this.applyAssistance("show-letter");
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
	private applyAssistance(action: string): void {
		if (!this.engine) return;
		switch (action) {
			case "reset-game":
				this.engine.resetGame();
				break;
			case "show-incorrect":
				this.engine.showIncorrectAssignments();
				break;
			case "clear-incorrect":
				this.engine.clearIncorrectAssignments();
				break;
			case "show-letter":
				this.engine.showLetter();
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

if (!customElements.get("tp-cryptarithm")) {
	customElements.define("tp-cryptarithm", TpCryptarithm);
}
