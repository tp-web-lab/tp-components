/**
 * @module utilities/markup/latex-listings
 * @summary Syntax highlighting for code listings in rendered documents.
 */
/** Colour language-tagged native code lazily, preserving literal text on failure. */
export declare function highlightCodeBlocks(root: HTMLElement): Promise<void>;
/** Applies syntax highlighting to rendered LaTeX listings. */
export declare const highlightLatexListings: typeof highlightCodeBlocks;
