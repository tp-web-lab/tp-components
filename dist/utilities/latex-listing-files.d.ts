/**
 * @module utilities/markup/latex-listing-files
 * @summary Resolution of external resources referenced by LaTeX listings.
 */
/** Resolve code files against the containing LaTeX document, without interpreting their contents. */
export declare function fetchLatexListingFiles(source: string, base: string, signal?: AbortSignal): Promise<Record<string, string>>;
/** Load BibTeX databases using the same source-relative URL and cancellation rules. */
export declare function fetchLatexBibliographyFiles(source: string, base: string, signal?: AbortSignal): Promise<Record<string, string>>;
