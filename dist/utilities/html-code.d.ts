/**
 * @module utilities/code-and-viewers/html-code
 * @summary Utilities for formatting HTML code snippets for display.
 */
/** HTML void elements must be serialized without an end tag. */
export declare function isHtmlVoidTag(tag: string): boolean;
/**
 * Formats raw HTML source for readable display.
 *
 * @summary Normalizes HTML into an indented multi-line representation.
 * @param source Raw HTML source.
 * @returns Formatted HTML string.
 */
export declare function formatHtmlForDisplay(source: string): string;
