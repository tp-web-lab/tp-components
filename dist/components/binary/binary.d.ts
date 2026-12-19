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
import { type TpComponentStyle, TpRenderable } from "../base/base.js";
import "../button/button.js";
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
export declare class TpBinary extends TpRenderable {
    protected static readonly componentStyle: TpComponentStyle;
    /**
     * Core puzzle engine managing game logic and validation.
     * @private
     */
    private engine;
    private readonly menuId;
    private currentPuzzle;
    private player;
    private revision;
    private playback?;
    /** Enters a value at zero-based grid coordinates using the current entry mode. */
    enterDigit(row: number, col: number, value: string): void;
    /** Moves focus to the next editable square in the given cardinal direction. */
    moveFocus(row: number, col: number, rowStep: number, colStep: number): void;
    /** Erases a cell according to the active editing mode. */
    eraseCell(row: number, col: number, backward?: boolean): void;
    /** Focuses a grid cell by its zero-based row and column. */
    selectCell(row: number, col: number): void;
    /**
     * Container element for the interactive game grid.
     * @private
     */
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
    private gridElement;
    /**
     * Element displaying game status and progress information.
     * @private
     */
    private statusElement;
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
    protected connectedCallback(): void;
    /**
     * Parses puzzle definition from light DOM list structure.
     * Looks for <ol> or <ul> elements and extracts row content from <li> items.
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
    private bindMenus;
    /** Switches between entering digits and entering notes on the player's board. */
    toggleEntryMode(): void;
    /** Generates and displays a puzzle of the requested supported size. */
    create(size: number): Promise<void>;
    /** Switches between human play and the Prolog solution player. */
    setPlayer(player: "user" | "prolog"): Promise<void>;
    private configure;
    protected disconnectedCallback(): void;
    private preparePlayback;
    /**
     * Attaches event listeners to interactive elements.
     * Sets up undo/redo button handlers and assists menu actions.
     * Prevents default mousedown behavior to keep focus on grid.
     *
     * @private
     */
    private attachEventListeners;
    /**
     * Updates the UI with current game status.
     * Refreshes undo/redo button states and displays progress/completion message.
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
    private applyAssistance;
    /** Opens or closes the game assistance menu. */
    toggleHelp(): void;
    /** Opens the rules of this game in its drawer. */
    showRules(): void;
}
