/**
 * @module utilities/documents/document-history
 * @summary Document route history and restoration of reading positions.
 */
/** Tracks local document routes and restores reading positions during browser history navigation. */
export declare class DocumentHistory {
    private root;
    private navigate;
    private readonly key;
    private sequence;
    private entries;
    private current;
    private url;
    private skipHash;
    private stopRestore?;
    private generation;
    /** Connects a document reader and its navigation callback to browser history. */
    constructor(root: HTMLElement, navigate: (href: string) => Promise<void>);
    private state;
    private saveCurrent;
    /** Saves the current reading position and navigates to the requested document route. */
    go(href: string, initialHref: string, url?: string, origin?: HTMLElement): void;
    /** Local route retained when the host document is recreated. */
    get currentHref(): string | null;
    /** Consumes the flag for a hash change already handled by history navigation. */
    consumeHashChange(): boolean;
    private onPop;
    /** Removes history listeners and cancels pending scroll restoration. */
    disconnect(): void;
}
/** Register anchor navigation even outside a multi-page shell. */
export declare function navigateDocumentAnchor(heading: Element, url: string): void;
