/**
 * @module components/markup-multi-pages/document-search
 */
import "../textfield/textfield.js";
/** Search only the sidebar and the generated heading index. Pages load on selection. */
type Page = {
    title: string;
    href: string;
    level?: number;
};
/** Locate an indexed heading in formats whose headings have no stable HTML id. */
export declare function indexedHeading(root: HTMLElement | null, fragment: string): HTMLElement | undefined;
/** Manages the toolbar search field, indexed matches and keyboard navigation. */
export declare class DocumentSearch {
    private base;
    private pages;
    private navigate;
    private readonly field;
    private readonly input;
    private history;
    private cursor;
    private draft;
    private previousValue;
    private historyKey;
    private readonly results;
    private readonly trigger;
    private selected;
    private indexUrl;
    private index;
    private readonly abort;
    /** Connects the reader's toolbar search to the document index and navigation callback. */
    constructor(host: HTMLElement, control: HTMLElement, base: () => string, pages: () => Page[], navigate: (href: string) => void);
    /** Detaches the search controls' event listeners. */
    dispose(): void;
    /** Opens the document search field or closes it if already visible. */
    toggle(): void;
    private open;
    private remember;
    private close;
    private update;
}
export {};
