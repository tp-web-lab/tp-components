/**
 * @module utilities/code-and-viewers/viewer-run-shortcut
 * @summary Keyboard routing for running code in viewers and execution hosts.
 */
/** Capture Shift+Enter before the editor inserts a newline. */
export declare function createViewerRunShortcut(host: HTMLElement, run: (event: KeyboardEvent) => void): (event: KeyboardEvent) => void;
