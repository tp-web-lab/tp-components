/**
 * @module utilities/testing/markup-text-environment-fixtures
 * @summary Text layout examples and comparisons for LaTeX environments.
 */
/** LaTeX source examples for text layout environments. */
export declare const textEnvironmentExamples: {
    center: string;
    flushleft: string;
    flushright: string;
    quote: string;
    quotation: string;
    verse: string;
    minipage: string;
    tabbing: string;
    verbatim: string;
    figure: string;
    table: string;
};
/** Extracts text-environment layout information from rendered HTML. */
export declare function textEnvironmentSignature(html: string): unknown;
