/**
 * @module utilities/markup/collapsible-sections
 * @summary Groups document headings into native disclosures before mounting a page.
 */
/** Keep the original numbered headings, IDs and content for navigation and the TOC. */
export declare function collapseSections(root: ParentNode, reader?: Element): void;
/** Reveal all enclosing sections before the reader scrolls to an anchor or search hit. */
export declare function revealSection(target: Element | null | undefined): void;
