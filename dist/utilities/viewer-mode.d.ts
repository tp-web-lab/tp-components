/**
 * @module utilities/code-and-viewers/viewer-mode
 * @summary Presentation modes shared by markup and programming viewers.
 */
/** Presentation shared by markup and programming viewers. */
export type ViewerMode = "default" | "lite" | "simple";
/** Explicit mode wins over the historical boolean lite attribute. */
export declare function readViewerMode(host: HTMLElement): ViewerMode;
