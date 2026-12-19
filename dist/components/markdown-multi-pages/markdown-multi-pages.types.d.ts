/**
 * @module components/markdown-multi-pages/types
 */
/** Theme preference for the document reader, including automatic system selection. */
export type TpMarkdownMultiPagesTheme = "light" | "dark" | "auto";
/** Navigation entry with its display title, destination and depth. */
export interface TpMarkdownMultiPagesPageLink {
    /** Label shown for the linked document or heading. */
    title: string;
    /** Destination URL or routed document fragment. */
    href: string;
    /** Depth of the entry in the document hierarchy. */
    level: number;
}
/** Search match with a destination and an excerpt for display. */
export interface TpMarkdownMultiPagesSearchResult {
    /** Label shown for the linked document or heading. */
    title: string;
    /** Destination URL or routed document fragment. */
    href: string;
    /** Matching passage displayed alongside the search result. */
    excerpt: string;
}
