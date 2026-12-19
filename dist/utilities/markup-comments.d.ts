/**
 * @module utilities/markup/markup-comments
 * @summary Preservation and placement of comments during markup conversion.
 */
import type { MarkupLanguage } from "./markup-conversion.js";
/** Retain comments lost by rendering engines, without exposing them as document text. */
export declare function protectConversionComments(input: string, language: MarkupLanguage): {
    source: string;
    restore(root: HTMLElement): void;
};
/** Block-only comment syntaxes cannot faithfully occupy a position inside a phrase. */
export declare function moveInlineCommentsToBlockBoundary(html: string): string;
