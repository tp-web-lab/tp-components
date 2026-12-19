/**
 * @module components/flip-card
 * @summary Card with a cyclic sequence of faces.
 */
import "../icon-button/icon-button.js";
import { type TpComponentStyle, TpRenderable } from "../base/base.js";
/**
 * The custom `<tp-flip-card>` element displays a card that cycles through its faces in order.
 *
 * @summary Displays a card that cycles through its faces in order.
 * @tagname tp-flip-card
 * @attr {boolean} disabled = false - Prevents the card from being flipped.
 * @attr {boolean} fit-content = false - Adapts the card dimensions to the largest list item or the verso of a legacy definition list.
 * @attr {boolean} flipped = false - Starts on the second face when present.
 * @attr {string} button-position = "bottom end" - Position of the flip button or slider, or none to hide it.
 *
 * @cssprop --tp-flip-card-aspect-ratio Card aspect ratio.
 * @cssprop --tp-flip-card-background Card face background.
 * @cssprop --tp-flip-card-border-color Card border color.
 * @cssprop --tp-flip-card-border-radius Card border radius.
 * @cssprop --tp-flip-card-button-offset Distance between the button and the card edge.
 * @cssprop --tp-flip-card-padding Card face padding.
 * @cssprop --tp-flip-card-width Card width.
 * @event tp-flip-card-change Emitted on each flip. The flipped flag is true away from the first face.
 * @eventdetail tp-flip-card-change { flipped: boolean }
 * @example
 * <tp-flip-card>
 *   <ol>
 *     <li>What is the capital of France?</li>
 *     <li>Paris</li>
 *   </ol>
 * </tp-flip-card>
 */
export declare class TpFlipCard extends TpRenderable {
    protected static readonly componentStyle: TpComponentStyle;
    static get observedAttributes(): string[];
    private faces;
    private index;
    get disabled(): boolean;
    set disabled(value: boolean);
    get flipped(): boolean;
    set flipped(value: boolean);
    get buttonPosition(): string;
    set buttonPosition(value: string);
    protected connectedCallback(): void;
    attributeChangedCallback(): void;
    /** Advances one face and returns whether the card is away from the first face. */
    flip(): boolean;
    /** Turns the card to a one-based face number. Ignores unavailable faces. */
    showFace(number: number): void;
    private readFaces;
    protected render(): void;
    private syncState;
    private normalizedButtonPosition;
    private renderError;
}
