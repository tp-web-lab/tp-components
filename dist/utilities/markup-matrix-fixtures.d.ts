/**
 * @module utilities/testing/markup-matrix-fixtures
 * @summary Source documents and comparisons for the markup conversion matrix.
 */
import { type MarkupLanguage } from "./markup-conversion.js";
/** Markup languages exercised by the conversion matrix. */
export declare const matrixLanguages: readonly ["html", "markdown", "asciidoc", "restructuredtext"];
/** Source cases used for cross-format conversion checks. */
export declare const matrixCases: readonly ["native document", "rich media", "table layout", "math and code"];
/** Representative source documents keyed by markup language. */
export declare const richSources: {
    "rich media": string;
    "table layout": string;
    "math and code": string;
};
/** Compares document features before and after a conversion. */
export declare function conversionDifferences(beforeHtml: string, afterHtml: string): string[];
/** Runs one conversion case and reports differences from the expected document. */
export declare function runMarkupMatrixCase(name: (typeof matrixCases)[number], from: (typeof matrixLanguages)[number], to: MarkupLanguage, base: string): Promise<{
    source: string;
    converted: string;
    rendered: string;
    errors: string[];
}>;
