/**
 * @module components/listof
 * @summary Builds a list of reference entries or links to labelled document elements.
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
 * @credit tp-utilities https://www.npmjs.com/package/@tp/tp-utilities
 * @summary Shared parsers, games and rendering utilities.
 */
import "../note/note.js";
import "../biblio/biblio.js";
import "../glossary/glossary.js";
import "../index/index.js";
import { type TpComponentStyle, TpRenderable } from "../base/base.js";
/**
 * The custom `<tp-listof>` element builds a list of reference entries or links to labelled document elements.
 *
 * @summary Builds a list of reference entries or links to labelled document elements.
 * @tagname tp-listof
 * @attr {string} selector = "" - CSS selector for reference definitions or elements with a title, label or caption.
 * @attr {string} index = "default" - Selects the named index when listing tp-index entries.
 * @attr {boolean} intoc = false - Includes the index heading in the table of contents when exporting to native LaTeX.
 * @attr {string} title = "" - Index heading; defaults to Index for tp-index lists.
 * @keyboard {Enter} Follows the focused list link.
 *  @accessibility Renders notes as a native ordered list, bibliography and glossary entries as description lists, and other matched elements as labelled anchor links in an unordered list.
 * @accessibility Generated links retain native keyboard activation; an empty generated list is hidden.
 * @accessibilityresponsibility Choose a selector that identifies meaningful targets and supply descriptive target labels. Ensure copied definition content, links and media are accessible in the generated list.
 * @example
 * <div data-tp-reference-scope="">
 *   <tp-listof selector="figure"></tp-listof>
 *   <figure><p>A diagram of the water cycle.</p><figcaption>The water cycle</figcaption></figure>
 *   <figure><p>A diagram of a food chain.</p><figcaption>A food chain</figcaption></figure>
 * </div>
 */
export declare class TpListof extends TpRenderable {
    protected static readonly componentStyle: TpComponentStyle;
    private unsubscribe;
    private output;
    private signature;
    static get observedAttributes(): string[];
    get index(): string;
    set index(value: string);
    get selector(): string;
    set selector(value: string);
    protected connectedCallback(): void;
    private stopFollowingNote?;
    disconnectedCallback(): void;
    protected attributeChangedCallback(): void;
    /** Follows a list entry to its target in the current document route. */
    navigateToEntry(target: Element): void;
    private entryHref;
    protected render(): void;
}
declare global {
    interface HTMLElementTagNameMap {
        "tp-listof": TpListof;
    }
}
