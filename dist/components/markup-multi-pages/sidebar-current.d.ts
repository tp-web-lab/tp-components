/**
 * @module components/markup-multi-pages/sidebar-current
 */
/** Reveal the current page without changing other branches or the reading pane. */
export declare function revealCurrentSidebarPage(sidebar: HTMLElement): void;
/** Follow page selection, sidebar reopening and resizing; release observers on disconnect. */
export declare function observeCurrentSidebarPage(host: HTMLElement, sidebar: HTMLElement): () => void;
