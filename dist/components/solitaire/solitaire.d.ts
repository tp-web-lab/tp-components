/**
 * @module components/solitaire
 * @summary Klondike solitaire with a 32-card or 52-card deck.
 */
import "../chronometer/chronometer.js";
import "../dragdrop/dragdrop.js";
import "../icon-button/icon-button.js";
import { type TpComponentStyle, TpRenderable } from "../base/base.js";
type Source = "waste" | "tableau" | "foundation";
/**
 * The custom `<tp-solitaire>` element displays a playable Klondike solitaire.
 *
 * @summary Displays a playable Klondike solitaire.
 * @tagname tp-solitaire
 * @cssprop [--tp-solitaire-clock-size=0.85rem] Font size of the game chronometer.
 * @cssprop [--tp-solitaire-game-icon-size=2em] Size of the game icon in the header and rules drawer.
 * @attr {number} deck-size = 52 - Number of cards: 32 or 52.
 * @attr {string} back = "blue" - OpenDecks card back: blue or red.
 * @event tp-solitaire-move Emitted after a valid move.
 * @event tp-solitaire-win Emitted when the game is won.
 * @event tp-solitaire-reset Emitted after the cards are reshuffled.
 * @cssprop --tp-solitaire-card-width Card width.
 * @cssprop --tp-solitaire-gap Gap between piles.
 * @example
 * <tp-solitaire></tp-solitaire>
 */
export declare class TpSolitaire extends TpRenderable {
    protected static readonly componentStyle: TpComponentStyle;
    private static nextId;
    private readonly boardId;
    private stock;
    private waste;
    private tableau;
    private foundations;
    private selection;
    private chronometerStarted;
    private rendered;
    private history;
    private historyIndex;
    static get observedAttributes(): string[];
    get deckSize(): 32 | 52;
    set deckSize(value: 32 | 52);
    get back(): "blue" | "red";
    set back(value: "blue" | "red");
    protected connectedCallback(): void;
    attributeChangedCallback(name: string, oldValue: string | null, newValue: string | null): void;
    /** Reshuffles and starts a new game. */
    reset(): void;
    private snapshot;
    private restoreHistory;
    /** Restores the position before the last draw, recycle or card move. */
    undo(): void;
    /** Restores the next recorded position, including face-up cards and foundations. */
    redo(): void;
    private get chronometer();
    private ensureShell;
    private createDeck;
    private shuffle;
    protected render(): void;
    private renderTopCard;
    private renderCard;
    private renderBack;
    private handleDrop;
    private cardUrl;
    private attachBoardListeners;
    /** Draws the next card or turns the waste pile back into the stock. */
    draw(): void;
    /** Activates a card by its source, zero-based pile and index, as with a board click. */
    activateCard(source: Source, pile: number, index: number): void;
    /** Places the selected cards on a tableau pile when legal. Returns true when the cards moved. */
    moveSelectionToTableau(targetPile: number): boolean;
    /** Places the selected card on a foundation when legal. Returns true when the cards moved. */
    moveSelectionToFoundation(targetPile: number): boolean;
    /** Moves an exposed top card to its matching foundation when legal. */
    autoMoveToFoundation(source: Source, pile: number, index: number): void;
    private canPlaceOnTableau;
    private get ranksCount();
    private sourcePile;
    private revealTableauTop;
    private afterMove;
    private foundationCount;
    private startTimer;
    private suitSymbol;
    /** Opens or closes the game assistance menu. */
    toggleHelp(): void;
    /** Opens the rules of this game in its drawer. */
    showRules(): void;
}
export {};
