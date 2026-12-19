/**
 * @module components/markup-multi-pages/sidebar-tools
 */
import "../textfield/textfield.js";
import type { TpTree } from "../tree/tree.js";
/** Commands for adjusting the contents panel and searching its tree. */
export interface SidebarTools {
    /** Fits the navigation pane to its contents or restores its previous width. */
    toggleWidth(): void;
    /** Shows the heading search field or clears and hides it. */
    toggleSearch(): void;
    /** Reveals the preceding matching title, wrapping to the last. */
    previousResult(): void;
    /** Reveals the following matching title, wrapping to the first. */
    nextResult(): void;
}
/** Shared navigation tools for both multi-page implementations. */
export declare function appendSidebarTools(controls: HTMLElement, tree: TpTree, localNav?: HTMLElement): SidebarTools;
