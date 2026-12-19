/**
 * @module utilities/document-source-editor
 * @summary Editable source drawer for single-page and multi-page documents.
 */
interface SourceHost extends HTMLElement {
    playSource(): Promise<void>;
    resetSource(): Promise<void>;
}
/** Keeps drafts and explicitly applied previews separate for each document. */
export declare class DocumentSourceDrawer {
    private drawer;
    private pages;
    private active?;
    hide(): void;
    dispose(): void;
    /** Snapshot all edited sources, including pending changes not yet rendered. */
    drafts(): Map<string, string>;
    preview(key: string): string | undefined;
    apply(key: string, reset: boolean): boolean;
    toggle(host: SourceHost, key: string, language: string | null | undefined, load: () => string | Promise<string>): Promise<void>;
}
export {};
