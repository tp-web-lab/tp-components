/**
 * @module utilities/code-and-viewers/interpreter-engine-notice
 * @summary Per-document tracking of interpreter startup announcements.
 */
/** Returns true on the first announcement for a language in the document. */
export declare function claimInterpreterEngineNotice(host: HTMLElement, language: string): boolean;
