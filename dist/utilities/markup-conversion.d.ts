/**
 * @module utilities/markup/markup-conversion
 * @summary Conversion between the supported document markup languages.
 */
/** Source and target languages supported by the markup converter. */
export type MarkupLanguage = "html" | "asciidoc" | "latex" | "markdown" | "restructuredtext";
/** Supported formats with their identifiers and filename extensions. */
export declare const markupFormats: readonly [{
    readonly language: "html";
    readonly label: "html";
    readonly extension: "html";
    readonly accept: ".html,.htm";
    readonly icon: "file_type_html";
}, {
    readonly language: "asciidoc";
    readonly label: "tp-asciidoc";
    readonly extension: "adoc";
    readonly accept: ".adoc,.asciidoc";
    readonly icon: "file_type_asciidoc";
}, {
    readonly language: "latex";
    readonly label: "tp-latex";
    readonly extension: "tex";
    readonly accept: ".tex,.latex";
    readonly icon: "file_type_latex";
}, {
    readonly language: "markdown";
    readonly label: "tp-markdown";
    readonly extension: "md";
    readonly accept: ".md,.markdown";
    readonly icon: "file_type_markdown";
}, {
    readonly language: "restructuredtext";
    readonly label: "tp-restructuredtext";
    readonly extension: "rst";
    readonly accept: ".rst,.rest,.restructuredtext";
    readonly icon: "file_type_restructuredtext";
}];
/** Resolves a format identifier or alias to its canonical markup language. */
export declare function normalizeMarkupLanguage(value: string): MarkupLanguage;
/** Infers the markup language from the final filename extension. */
export declare function markupLanguageFromPath(path: string): MarkupLanguage;
/** Context for resolving relative resources during programmatic conversion. */
export interface MarkupConversionOptions {
    /** Source document URL; defaults to the current browser document. */
    baseURL?: string;
}
/**
 * Converts markup without creating or changing a converter component.
 * Resolves asynchronously because language parsers and resources load on demand.
 */
export declare function convertMarkup(code: string, fromMarkup: string, toMarkup: string, options?: MarkupConversionOptions): Promise<string>;
/** Fetches a document and converts it; use "auto" to infer its source language. */
export declare function convertMarkupFile(filename: string, fromMarkup: string, toMarkup: string, options?: MarkupConversionOptions): Promise<string>;
/** Serializes an HTML fragment in the requested markup language. */
export declare function htmlToMarkup(html: string, language: MarkupLanguage, nested?: boolean): string;
/** Parses source without mounting interactive components in the document. */
export declare function markupToHtml(source: string, language: MarkupLanguage, base: string): Promise<string>;
