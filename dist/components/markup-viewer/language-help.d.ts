import "../drawer/drawer.js";
import "../icon-button/icon-button.js";
/** Opt a viewer into a non-modal reference alongside its editor. */
export declare function configureLanguageHelp(viewer: HTMLElement, title: string, show: () => void): void;
/** Reuse the drawer and its scroll position until the viewer is rebuilt. */
export declare function showViewerLanguageHelp(viewer: HTMLElement, content: string): void;
