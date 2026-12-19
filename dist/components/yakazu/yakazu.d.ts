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
import { type TpComponentStyle, TpRenderable } from "../base/base.js";
import "../button/button.js";
import { type YakazuLevel } from "./yakazu-presets.js";
import { type YakazuEvaluation, type YakazuGrid } from "./yakazu-prolog.js";
export { describeYakazuMove, paintYakazuFrame, yakazuTechniques, } from "./yakazu-playback.js";
export type { YakazuLevel } from "./yakazu-presets.js";
export { createYakazu, levels as yakazuLevels } from "./yakazu-presets.js";
export type { YakazuEvaluation, YakazuGrid } from "./yakazu-prolog.js";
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
export declare class TpYakazu extends TpRenderable {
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
     * Container element for the interactive game grid.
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
    /**
     * Lifecycle hook: invoked when element is inserted into DOM.
     * Initializes the puzzle engine and renders the UI.
     * Puzzle data is loaded from data-yakazu-puzzle attribute or parsed from light DOM.
     */
    protected connectedCallback(): void;
    private readonly initialize;
    private readonly menuId;
    private level;
    private puzzle;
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
    private revision;
    private creating?;
    private get prologPlayer();
    disconnectedCallback(): void;
    private install;
    private preparePlayback;
    private attachPlayback;
    /** Generates a unique puzzle with Prolog. Optionally requests an exact count of starting clues. */
    create(level?: YakazuLevel | "any", target?: number): Promise<void>;
    private requestCreation;
    private readyPuzzle;
    /** Counts solutions up to two and rates a unique puzzle from its starting clues using Prolog. */
    evaluate(): Promise<YakazuEvaluation>;
    /** Solves the current puzzle with Prolog and displays its completion, or starts playback paused at the clues. */
    solve(fromBeginning?: boolean): Promise<YakazuGrid>;
    /** Switches the current puzzle between user and Prolog play. */
    setPlayer(player: "user" | "prolog"): void;
    private bindMenus;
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
        "tp-yakazu": TpYakazu;
    }
}
