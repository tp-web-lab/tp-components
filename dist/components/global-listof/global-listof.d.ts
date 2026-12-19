/**
 * @module components/global-listof
 * @summary Lists labelled elements across the pages of a multi-page document, with links to their pages and anchors.
 */
import { TpRenderable } from "../base/base.js";
import "../accordion/accordion.js";
import "../theorem/theorem.js";
/**
 * The custom `<tp-global-listof>` element lists labelled elements across the pages of a multi-page document, with links to their pages and anchors.
 *
 * @summary Lists labelled elements across the pages of a multi-page document, with links to their pages and anchors.
 * @tagname tp-global-listof
 * @attr {string} selector = "" - CSS selector identifying the elements to list on each page.
 * @attr {string} title = "" - Heading displayed above the generated list.
 * @attr {string} index = "default" - Named index used when selecting tp-index definitions.
 * @attr {string} group-by = "" - Set to letter to group a merged index in closed alphabetical accordion panels.
 * @attr {boolean} merge = false - Combines source pages into a global list instead of closed per-page accordion panels.
 * @event tp-global-listof-ready Emitted after indexing with the entry count and number of unavailable pages.
 * @eventdetail tp-global-listof-ready { count: number; failures: number }
 * @keyboard {Enter} Follows the focused page and anchor link.
 * @accessibility Uses native link lists, locally numbered note lists and description lists, with a status message for loading or unavailable pages.
 * @accessibilityresponsibility Give targets meaningful titles, labels or captions and use unique authored IDs within each page.
 * @see tp-listof - Lists elements in the current document scope.
 * @see tp-markup-multi-pages - Provides pages and navigation for mixed markup documents.
 * @example
 * <tp-box style="position: relative; contain: layout; block-size: 32rem; padding: 0;">
 *   <tp-html-multi-pages repository="/docs/components/global-listof/examples/guide" label="Global lists" menu=""></tp-html-multi-pages>
 * </tp-box>
 */
export declare class TpGlobalListof extends TpRenderable {
    private generation;
    private host;
    static get observedAttributes(): string[];
    get merge(): boolean;
    set merge(value: boolean);
    get selector(): string;
    set selector(value: string);
    get index(): string;
    set index(value: string);
    protected connectedCallback(): void;
    disconnectedCallback(): void;
    protected attributeChangedCallback(): void;
    private pagesChanged;
    /** Reloads the document index after files have changed. */
    refresh(): Promise<void>;
    protected render(): Promise<void>;
}
declare global {
    interface HTMLElementTagNameMap {
        "tp-global-listof": TpGlobalListof;
    }
}
