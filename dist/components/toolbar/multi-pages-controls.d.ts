/**
 * @module components/toolbar/multi-pages-controls
 */
/** Select document toolbar commands without rebuilding the current page. */
export declare function updateMultiPagesToolbar(host: HTMLElement): void;
/** Close the general menu initially in portrait and on each transition to portrait. */
export declare function observeMultiPagesOrientation(host: HTMLElement): () => void;
