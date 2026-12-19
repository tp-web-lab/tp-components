import { type GlobalListHost } from "./global-listof.js";
/** Pre-mount numbering callbacks for the native markup renderers. */
export declare const pageNumbering: WeakMap<Element, (root: ParentNode) => void>;
/** Numbers an inert HTML fragment when its renderer belongs to a numbered book. */
export declare function numberPageHtml(viewer: Element, html: string): string;
/** Tracks publication counters in the sidebar order of one reader. */
export declare class BookNumbering {
    private readonly host;
    private ends;
    constructor(host: GlobalListHost);
    /** Starts a new indexing pass when page order or rules change. */
    reset(): void;
    private rules;
    /** Reuse the numbered page snapshots without delaying the first visible page. */
    numberSidebar(sidebar: HTMLElement): Promise<void>;
    /** Gets an independent starting point so revisiting a page never advances its numbers. */
    forPage(href: string): Promise<((root: ParentNode) => void) | undefined>;
    /** Attaches numbering before the visible document is upgraded. */
    prepare(viewer: HTMLElement, href: string, html?: boolean): Promise<HTMLElement>;
}
