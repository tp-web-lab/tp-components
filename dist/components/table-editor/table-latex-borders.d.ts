/**
 * @module components/table-editor/table-latex-borders
 */
import { type TableData } from "./table-markup.js";
/** Native tabularray rules for the same visible edges as HTML, including merged cells. */
export declare function tableLatexBorders(data: TableData): {
    /** LaTeX definitions required to render the selected borders. */
    definitions: string[];
    /** LaTeX drawing rules generated for the cell borders. */
    rules: string[];
};
