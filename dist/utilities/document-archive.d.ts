interface DocumentFiles {
    sources: string[];
    drafts?: Map<string, string>;
    inline?: {
        language: string;
        source: string;
    };
}
/** Collect a snapshot before writing anything to the selected destination. */
export declare function collectDocumentFiles(host: HTMLElement, options: DocumentFiles): Promise<Map<string, Uint8Array<ArrayBuffer>>>;
/** Prompt on the user gesture, before any file downloads or module imports. */
export declare function saveDocumentArchive(host: HTMLElement, options: DocumentFiles): Promise<void>;
/** Set up the same archive command in both document toolbars. */
export declare function bindArchiveButton(button: HTMLElement, host: {
    saveArchive(): Promise<void>;
}): void;
export {};
