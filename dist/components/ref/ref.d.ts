/**
 * @module components/ref
 * @summary Displays an inline reference with the corresponding HTML content in a tooltip.
 */
/**
 * @tp-dependency tp-base
 * @summary Shared base class for tp-* components.
 */
/**
 * @tp-dependency tp-biblio
 * @summary Defines a hidden bibliography entry for reference tooltips and generated lists.
 */
/**
 * @tp-dependency tp-button
 * @summary Button component that supports native button and link rendering.
 */
/**
 * @tp-dependency tp-equanum
 * @summary Associates an equation with its number and reference previews.
 */
/**
 * @tp-dependency tp-glossary
 * @summary Defines a hidden glossary entry for reference tooltips and generated lists.
 */
/**
 * @tp-dependency tp-index
 * @summary Defines an alphabetical index entry with optional descriptive content and links to its occurrences.
 */
/**
 * @tp-dependency tp-note
 * @summary Defines a hidden HTML note for reference tooltips and generated lists.
 */
/**
 * @tp-dependency tp-tooltip
 * @summary Tooltip component.
 */
/**
 * @credit tp-utilities https://www.npmjs.com/package/@tp/tp-utilities
 * @summary Shared parsers, games and rendering utilities.
 */
import { type TpComponentStyle, TpRenderable } from "../base/base.js";
import "../tooltip/tooltip.js";
import "../note/note.js";
import "../biblio/biblio.js";
import "../glossary/glossary.js";
import "../index/index.js";
import "../equanum/equanum.js";
/**
 * The custom `<tp-ref>` element displays an inline reference with the corresponding HTML content in a tooltip.
 *
 * @summary Displays an inline reference with the corresponding HTML content in a tooltip.
 * @tagname tp-ref
 * @attr {string} href = "" - Prefixed identifier selecting a note, bibliography, glossary, index or equation entry.
 * @attr {string} label = "" - Optional displayed reference label; otherwise inferred from the target.
 * @attr {boolean} silent = false - Marks an occurrence without visible content or a keyboard stop.
 * @attr {string} index = "default" - Index name for an exclamation-prefixed reference.
 * @keyboard {Enter / Space} Shows the reference tooltip.
 * @keyboard {Escape} Closes the reference tooltip.
 *  @accessibility Uses a native button supplied by tp-button for the citation; the anchored tp-tooltip supports hover, keyboard focus and activation, and Escape dismissal.
 * @accessibility Disables unresolved citations and keeps note numbering synchronized with citation order.
 * @accessibilityresponsibility Use meaningful bibliography and glossary identifiers and accessible referenced content. Put essential or interactive material in a persistent tp-listof rather than relying solely on a tooltip.
 * @example
 * <div data-tp-reference-scope="">
 *   <p>A useful detail <tp-ref href="^detail"></tp-ref>.</p>
 *   <tp-note ref="detail" title="Detail"><p>A note with <strong>formatted content</strong>.</p></tp-note>
 * </div>
 */
export declare class TpRef extends TpRenderable {
    protected static readonly componentStyle: TpComponentStyle;
    private link;
    private labelElement;
    private tooltip;
    private unsubscribe;
    private original;
    private content;
    static get observedAttributes(): string[];
    /** Displays the resolved reference tooltip. */
    showReference(): void;
    /** Closes the reference tooltip. */
    hideReference(): void;
    get silent(): boolean;
    set silent(value: boolean);
    get index(): string;
    set index(value: string);
    get label(): string;
    set label(value: string);
    get href(): string;
    set href(value: string);
    protected connectedCallback(): void;
    disconnectedCallback(): void;
    protected attributeChangedCallback(): void;
    protected render(): void;
}
declare global {
    interface HTMLElementTagNameMap {
        "tp-ref": TpRef;
    }
}
