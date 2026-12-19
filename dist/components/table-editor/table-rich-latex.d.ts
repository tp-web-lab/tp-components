/**
 * @module components/table-editor/table-rich-latex
 */
/** Convert rich cell content to native LaTeX text and multimedia commands. */
export declare function tableRichLatex(html: string, escapeText: (text: string) => string, options?: {
    document?: boolean;
}): string;
