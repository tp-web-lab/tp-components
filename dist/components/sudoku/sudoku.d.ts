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
import { type TpComponentStyle, TpRenderable } from "../base/base.js";
import "../button/button.js";
import { type SudokuGrid } from "./sudoku-board.js";
import { type SudokuEvaluation, type SudokuLevel, type SudokuMove } from "./sudoku-prolog.js";
export { encodeSudoku, readSudokuClues, type SudokuGrid, showSudokuBoard, } from "./sudoku-board.js";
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
export declare class TpSudoku extends TpRenderable {
    protected static readonly componentStyle: TpComponentStyle;
    /**
     * Core puzzle engine managing game logic and validation.
     * @private
     */
    private engine;
    /** Enters a value at zero-based grid coordinates using the current entry mode. */
    enterDigit(row: number, col: number, value: string): void;
    /** Moves focus to the next editable square in the given cardinal direction. */
    moveFocus(row: number, col: number, rowStep: number, colStep: number): void;
    /** Erases a cell according to the active editing mode. */
    eraseCell(row: number, col: number): void;
    /** Focuses a grid cell by its zero-based row and column. */
    selectCell(row: number, col: number): void;
    /**
     * Container element for the interactive 9x9 game grid.
     * @private
     */
    private gridElement;
    /**
     * Element displaying game status and progress information.
     * @private
     */
    private statusElement;
    /**
     * Button for toggling between game and note entry modes.
     * @private
     */
    private modeButton;
    /**
     * Button for undoing the last move.
     * @private
     */
    private undoButton;
    /**
     * Button for redoing the last undone move.
     * @private
     */
    private redoButton;
    /**
     * Dropdown menu for game assistance options.
     * @private
     */
    private assistSelect;
    /**
     * Currently focused cell position (for assist operations).
     * @private
     */
    private focusedCell;
    private playback?;
    /** Returns playback to the starting clues. */
    restartPlayback(): void;
    /** Displays the preceding solution frame. */
    previousFrame(): void;
    /** Displays the next solution frame. */
    nextFrame(): void;
    /** Starts automatic playback from the current frame. */
    play(): void;
    /** Pauses automatic playback at the current frame. */
    pause(): void;
    /** Sets the solution playback rate to 0.8, 1, 2, 4, 8 or 16 times normal speed. */
    setPlaybackSpeed(rate: number): void;
    private readonly menuId;
    private revision;
    private listPuzzle;
    private currentPuzzle;
    private creating?;
    private creationLevel;
    private player;
    /**
     * Lifecycle hook: invoked when element is inserted into DOM.
     * Initializes the puzzle engine and renders the UI.
     * List-authored rows take priority, followed by puzzle attributes and generation.
     * The legacy data-sudoku-puzzle attribute remains supported for backward compatibility.
     *
     * @summary Connects the Sudoku puzzle to the document.
     * @internal
     */
    protected connectedCallback(): void;
    private readonly initialize;
    disconnectedCallback(): void;
    private installPuzzle;
    /** Generates and displays a unique puzzle at the requested logical difficulty. */
    create(level?: SudokuLevel | "any", target?: number): Promise<void>;
    private waitForInitialGrid;
    private startConfiguredPlayback;
    /** Solve the puzzle; pass true to start playback paused at the initial clues. */
    solve(fromBeginning?: boolean): Promise<SudokuGrid>;
    /** Replay annotated deductions with a preview and an application frame for each move. */
    showWalkthrough(steps: {
        move: SudokuMove;
        hint: string;
        result: string;
    }[], onFrame?: (frame: number) => void): void;
    /** Rates the starting clues; returns null when the available techniques cannot finish. */
    estimate(): Promise<SudokuLevel | null>;
    /** Returns uniqueness (2 means at least two solutions), difficulty and the ordered deductions. */
    evaluate(): Promise<SudokuEvaluation>;
    /** Starting clues in row order, with zeros for empty cells. */
    get clues(): SudokuGrid;
    private runCommand;
    /**
     * Parses puzzle definition from light DOM list structure.
     * Extracts row content from <ol> or <ul> and <li> elements.
     *
     * @returns Puzzle string with rows joined by newlines, or undefined if no list found.
     * @private
     */
    private parsePuzzleFromLists;
    /**
     * Renders the complete component UI including grid, controls, and status display.
     * Generates HTML markup and initializes all DOM element references.
     * Attaches event listeners and performs initial grid rendering.
     *
     * @private
     */
    protected render(): void;
    /** Switches the current puzzle between user and Prolog play. */
    setPlayer(player: "user" | "prolog"): Promise<void>;
    private bindMenus;
    /**
     * Attaches event listeners to interactive elements.
     * Handles mode button, undo/redo, assists menu, and cell focus tracking.
     *
     * @private
     */
    private attachEventListeners;
    /**
     * Updates the UI with current game status.
     * Refreshes undo/redo button states, mode button label, and progress display.
     * Shows either empty cell count or incorrect cells if visible.
     *
     * @private
     */
    private updateStatus;
    /**
     * Renders an error message when puzzle initialization fails.
     * Replaces entire component content with error display.
     *
     * @param message - Error description to display.
     * @private
     */
    private renderError;
    /** Applies the reset game assistance action and updates the grid status. */
    reset(): void;
    /** Applies the show incorrect assistance action and updates the grid status. */
    showIncorrect(): void;
    /** Applies the clear incorrect assistance action and updates the grid status. */
    clearIncorrect(): void;
    /** Applies the show cell assistance action and updates the grid status. */
    revealCell(): void;
    /** Applies the show solution assistance action and updates the grid status. */
    revealSolution(): void;
    /** Restores the preceding grid state and updates the controls. */
    undo(): void;
    /** Restores the next grid state and updates the controls. */
    redo(): void;
    /** Switches between entering a value and entering notes. */
    toggleEntryMode(): void;
    private applyAssistance;
    /** Opens or closes the game assistance menu. */
    toggleHelp(): void;
    /** Opens the rules of this game in its drawer. */
    showRules(): void;
}
declare global {
    interface HTMLElementTagNameMap {
        "tp-sudoku": TpSudoku;
    }
}
