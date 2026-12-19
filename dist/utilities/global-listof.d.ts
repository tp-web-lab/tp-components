/**
 * @module utilities/references/global-listof
 * @summary Page discovery, reference resolution and caching for global lists.
 */
/** Selector matching document readers that provide a cross-page list. */
export declare const globalListHostSelector: string;
/** Identifies a page included in a cross-page listing. */
export interface GlobalListPage {
    /** Route of the source page. */
    href: string;
    /** Display title of the source page. */
    title: string;
}
/** Document reader that enumerates pages and resolves their links. */
export interface GlobalListHost extends HTMLElement {
    /** Returns the pages in the reader's global list. */
    getGlobalListPages(): GlobalListPage[];
    /** Resolves a page reference for navigation within the reader. */
    globalListHref(href: string): string;
    /** Applies publication-wide numbering to an inert page before indexing its references. */
    numberGlobalListPage?(href: string, root: ParentNode): Promise<void>;
    /** Resolves the resource used for a published page, including pre-rendered HTML. */
    globalListSourceHref?(href: string): string;
}
/** Finds matching reference elements in the specified document scope. */
export declare function globalListElements(root: ParentNode, selector: string): Element[];
/** A locator remains stable across inert parsing and component upgrades. */
export declare function globalListAnchor(element: Element, root: ParentNode): string;
/** Expand the destination before scrolling, including before custom element upgrade. */
export declare function revealPostIt(note: HTMLElement): HTMLElement;
/** Resolve a deep link without changing local reference IDs or numbering. */
export declare function globalListTarget(root: ParentNode | null, id: string): HTMLElement | null;
/** Discards cached page documents for the reader. */
export declare function clearGlobalListCache(host: HTMLElement): void;
/** Loads a page for cross-page indexing, reusing the reader's cached document. */
export declare function globalListDocument(host: HTMLElement, href: string): Promise<Document>;
/** Read external exercise prompts without executing their editors or indexing solutions. */
export declare function expandQuestionPrompts(root: Document | Element, base: string, ancestors?: ReadonlySet<string>): Promise<void>;
/** Copy readable definitions without creating references in the destination scope. */
export declare function globalListDefinitionContent(target: Element, source: Document, host: GlobalListHost, href: string): DocumentFragment;
