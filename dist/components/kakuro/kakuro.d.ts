/** @module components/kakuro
 * @summary Interactive cross-sum puzzle with notes, history and assistance.
 */
import "../toolbar/toolbar.js";
import { type TpComponentStyle, TpRenderable } from "../base/base.js";
import "../button/button.js";
/**
 * The custom `<tp-kakuro>` element displays an interactive Kakuro puzzle.
 *
 * @summary Displays an interactive Kakuro puzzle.
 * @tagname tp-kakuro
 * @cssprop [--tp-kakuro-clock-size=0.85rem] Font size of the game chronometer.
 * @cssprop [--tp-kakuro-game-icon-size=2em] Size of the game icon in the header and rules drawer.
 * @cssprop [--tp-kakuro-columns=grid.columns] Column count assigned from the current puzzle.
 * @attr {string} puzzle = "" - Whitespace-separated cells in newline-separated rows: #, ., fixed digits or down/across clues. Overrides the initial list.
 * @event tp-kakuro-change Emitted after a move, assistance action, reset or history change.
 * @eventdetail tp-kakuro-change { values: number[][], complete: boolean }
 * @event tp-kakuro-complete Emitted when the player reaches a valid completed grid.
 * @eventdetail tp-kakuro-complete { values: number[][], complete: boolean }
 * @keyboard {Arrow keys} Moves to the next white cell in the chosen direction.
 * @keyboard {1–9} Enters a digit or toggles a pencil mark in Note mode.
 * @keyboard {Backspace / Delete / 0} Clears the selected editable cell.
 * @keyboard {Ctrl+Z / Ctrl+Y} Undoes or redoes a move; Command is also accepted.
 * @accessibility Cell labels include coordinates and across/down sums; status updates use a live region.
 * @cssprop [--tp-kakuro-cell-size=4rem] Maximum width of each square.
 * @tp-dependency tp-base - Shared component behavior.
 * @tp-dependency tp-button - Game action buttons.
 * @see tp-sudoku - Another numeric grid puzzle with pencil marks.
 * @see tp-crossword - A word-based across and down puzzle.
 * @example
 * <tp-kakuro>
 *   <ol>
 *     <li><code># 23/0 30/0 # # 27/0 12/0 16/0</code></li>
 *     <li><code>0/16 . . # 17/24 . . .</code></li>
 *     <li><code>0/17 . . 15/29 . . . .</code></li>
 *     <li><code>0/35 . . . . . 12/0 #</code></li>
 *     <li><code># 0/7 . . 7/8 . . 7/0</code></li>
 *     <li><code># 11/0 10/16 . . . . .</code></li>
 *     <li><code>0/21 . . . . 0/5 . .</code></li>
 *     <li><code>0/6 . . . # 0/3 . .</code></li>
 *   </ol>
 * </tp-kakuro>
 */
export declare class TpKakuro extends TpRenderable {
    protected static readonly componentStyle: TpComponentStyle;
    static get observedAttributes(): string[];
    private grid;
    private values;
    private notes;
    private initialSource;
    private undoStack;
    private redoStack;
    private noteMode;
    private showingErrors;
    private selected;
    private completed;
    private inputs;
    private status;
    private buttons;
    /** Puzzle source; assigning it starts a new game. */
    get puzzle(): string;
    set puzzle(value: string);
    protected connectedCallback(): void;
    protected attributeChangedCallback(): void;
    private initialize;
    protected render(): void;
    private updateSelection;
    private snapshot;
    private change;
    /** Enters a digit at a zero-based board index using the current mode. Zero clears the cell. */
    enterDigit(index: number, digit: number): void;
    private history;
    private assist;
    private keydown;
    /** Focuses the next editable square in a cardinal direction from a cell index. */
    moveFocus(index: number, vertical: number, horizontal: number): void;
    private update;
    /** Restores the preceding cell values and notes. */
    undo(): void;
    /** Restores the next cell values and notes. */
    redo(): void;
    /** Switches between entering a value and entering notes. */
    toggleEntryMode(): void;
    /** Shows or hides incorrect cell values. */
    toggleErrors(): void;
    /** Reveals the selected or next empty cell. */
    revealCell(): void;
    /** Reveals the complete solution. */
    revealSolution(): void;
    /** Restores the givens and clears notes and error highlighting. */
    reset(): void;
    /** Opens or closes the game assistance menu. */
    toggleHelp(): void;
    /** Opens the rules of this game in its drawer. */
    showRules(): void;
}
declare global {
    interface HTMLElementTagNameMap {
        "tp-kakuro": TpKakuro;
    }
}
