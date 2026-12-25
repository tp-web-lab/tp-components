/**
 * @module components/toolbar/multi-pages-controls
 */
/** Apply the document allowlist to Tools while leaving controller choices independent. */
export declare function configureDocumentMenus(toolbar: HTMLElement, commands: string | null): Set<string> | null;
/** Select document toolbar commands without rebuilding the current page. */
export declare function updateMultiPagesToolbar(host: HTMLElement): void;
/** Close the general menu initially in portrait and on each transition to portrait. */
export declare function observeMultiPagesOrientation(host: HTMLElement): () => void;
