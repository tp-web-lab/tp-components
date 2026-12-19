/**
 * @module components/loto
 * @summary French loto game with a random ticket and number draw.
 */
import "../button/button.js";
import { type TpComponentStyle, TpRenderable } from "../base/base.js";
import "../chronometer/chronometer.js";
import "../icon/icon.js";
import "../icon-button/icon-button.js";
import "../switcher/switcher.js";
/** Information emitted after a loto draw. */
export interface TpLotoDrawDetail {
    number: number;
}
/**
 * The custom `<tp-loto>` element displays a playable French loto game.
 *
 * @summary Displays a playable French loto game.
 * @tagname tp-loto
 * @cssprop [--tp-loto-clock-size=0.85rem] Font size of the game chronometer.
 * @cssprop [--tp-loto-game-icon-size=2em] Size of the game icon in the header and rules drawer.
 * @cssprop [--tp-loto-history-gap=0.4rem] Space between drawn numbers.
 * @cssprop [--tp-loto-number-icon-size=100%] Size of the drawn-number icons.
 * @attr {number} cards = 1 - Number of loto tickets displayed, from 1 to 4.
 * @event tp-loto-draw Emitted after a number is drawn.
 * @eventdetail tp-loto-draw { number: number }
 * @event tp-loto-reset Emitted after a new ticket and draw are generated.
 * @event tp-loto-win Emitted when every displayed ticket number has been drawn.
 * @cssprop --tp-game-cell-size Size of a ticket cell.
 * @example
 * <tp-loto></tp-loto>
 */
export declare class TpLoto extends TpRenderable {
    protected static readonly componentStyle: TpComponentStyle;
    private tickets;
    private drawPile;
    private drawnNumbers;
    private chronometerStarted;
    private undone;
    private completed;
    private rendered;
    static get observedAttributes(): string[];
    get cards(): number;
    set cards(value: number);
    protected connectedCallback(): void;
    attributeChangedCallback(name: string, oldValue: string | null, newValue: string | null): void;
    /** Generates a new ticket and resets the draw and chronometer. */
    reset(): void;
    /** Draws and returns the next number, or null when the game is over. */
    draw(): number | null;
    /** Takes back the last draw, restoring its place in the draw pile. */
    undo(): void;
    /** Replays the next undone draw without generating another number. */
    redo(): void;
    private get chronometer();
    private get ticketNumbers();
    private renderShell;
    protected render(): void;
    private createTicket;
    private shuffle;
    /** Opens or closes the game assistance menu. */
    toggleHelp(): void;
    /** Opens the rules of this game in its drawer. */
    showRules(): void;
}
