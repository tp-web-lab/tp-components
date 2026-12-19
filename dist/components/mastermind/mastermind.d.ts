/**
 * @module components/mastermind
 * @summary Interactive Mastermind game component.
 */
import "../button/button.js";
import { type TpComponentStyle, TpRenderable } from "../base/base.js";
import "../chronometer/chronometer.js";
import "../dropdown/dropdown.js";
import "../icon-button/icon-button.js";
declare const SUPPORTED_COLORS: readonly ["red", "blue", "green", "yellow", "orange", "purple", "pink", "cyan"];
type MastermindColor = (typeof SUPPORTED_COLORS)[number];
interface Feedback {
    exact: number;
    misplaced: number;
}
/**
 * The custom `<tp-mastermind>` element displays an interactive Mastermind game.
 *
 * @summary Displays an interactive Mastermind game.
 * @tagname tp-mastermind
 * @cssprop [--tp-mastermind-clock-size=0.85rem] Font size of the game chronometer.
 * @cssprop [--tp-mastermind-game-icon-size=2em] Size of the game icon in the header and rules drawer.
 * @cssprop --tp-game-cell-size Size of each game cell.
 *
 * @attr {string} solution = "" - Secret color sequence separated by spaces or commas.
 * @attr {string} colors = "red blue green yellow orange purple" - Available colors separated by spaces or commas.
 * @attr {number} attempts = 10 - Maximum number of guesses.
 *
 * @example
 * <tp-mastermind solution="red blue green yellow" attempts="8"></tp-mastermind>
 */
export declare class TpMastermind extends TpRenderable {
    protected static readonly componentStyle: TpComponentStyle;
    private solution;
    private colors;
    private maxAttempts;
    private guesses;
    private feedback;
    private currentAttempt;
    private outcome;
    private selectedColor;
    private history;
    private historyIndex;
    private chronometerStarted;
    private readonly assistTriggerId;
    protected connectedCallback(): void;
    private readConfiguration;
    private parseColors;
    private resetState;
    private createSnapshot;
    private restoreSnapshot;
    private pushHistory;
    protected render(): void;
    private renderRow;
    private attachEventListeners;
    /** Selects a palette color and fills the first empty peg of the current attempt. */
    selectColor(color: MastermindColor): void;
    /** Places an available color at a zero-based position in the current guess. */
    setPeg(col: number, color?: MastermindColor): void;
    /** Submits a complete proposal as one turn and returns its exact and misplaced counts. */
    submitGuess(colors: readonly string[]): Feedback;
    /** Scores the current row or asks the player to fill the missing pegs. */
    checkGuess(): void;
    private finishGuess;
    private scoreGuess;
    /** Restores the preceding guess state. */
    undo(): void;
    /** Restores the next guess state. */
    redo(): void;
    private applyAssist;
    /** Restarts the current puzzle. */
    resetGame(): void;
    /** Starts a new puzzle with another secret code. */
    resetWithNewCode(): void;
    private statusText;
    private setStatusMessage;
    private renderError;
    /** Opens or closes the game assistance menu. */
    toggleHelp(): void;
    /** Opens the rules of this game in its drawer. */
    showRules(): void;
    /** Fills the next empty peg of the current guess from the solution. */
    revealPeg(): void;
    /** Fills the current guess with the complete solution. */
    revealSolution(): void;
}
export {};
