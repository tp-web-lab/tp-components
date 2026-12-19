/**
 * @module components/table-editor/table-markup
 */
import { type TableCellBorders } from "./table-borders.js";
/** Table serialization shared by the editor and its export actions. */
export declare const tableFormats: readonly ["html", "markdown", "asciidoc", "restructuredtext", "latex"];
/** File format recognized by the table editor. */
export type TableFormat = (typeof tableFormats)[number];
/** Horizontal alignment of a table column or cell. */
export type TableAlignment = "left" | "center" | "right";
/** Content type used to interpret a spreadsheet cell. */
export type TableCellType = "text" | "number" | "date" | "time" | "math" | "rich";
/** Anchor cell and row and column spans of a merged region. */
export interface TableMerge {
    /** Zero-based row index. */
    row: number;
    /** Zero-based column index. */
    column: number;
    /** Number of rows occupied by the merged cell. */
    rowspan: number;
    /** Number of columns occupied by the merged cell. */
    colspan: number;
}
/** Returns the merged region containing a logical cell, if any. */
export declare function tableMergeAt(data: TableData, row: number, column: number): TableMerge | undefined;
/** Covered cells retain their contents but are not rendered. */
export declare function tableCellCovered(data: TableData, row: number, column: number): boolean;
/** Vertical placement of content within a table cell. */
export type TableVerticalAlignment = "top" | "middle" | "bottom";
/** Editable table contents, merged regions and presentation settings. */
export interface TableData {
    /** Imported XLSX edges, including covered cells. */
    cellBorders?: TableCellBorders[][];
    /** Imported per-cell alignment overrides; column commands replace a whole column. */
    cellHorizontalAlignments?: TableAlignment[][];
    /** Vertical position of cell contents; absent entries use top. */
    cellVerticalAlignments?: TableVerticalAlignment[][];
    /** Non-overlapping rectangular merges; all underlying values and types are retained. */
    merges?: TableMerge[];
    /** User-sized editor columns in CSS pixels; omitted for automatic layout. */
    columnWidths?: number[];
    /** Optional editor field types; absent entries are text cells. */
    cellTypes?: TableCellType[][];
    /** Input notation of math cells; absent entries use LaTeX. */
    cellMathModes?: ("latexmath" | "asciimath")[][];
    /** Editable cell strings in row-major order. */
    cells: string[][];
    /** Whether the first row is a header row. */
    header: boolean;
    /** Caption associated with the table. */
    caption: string;
    /** Horizontal alignment by column. */
    alignments: TableAlignment[];
    /** Columns whose alignment was explicitly chosen rather than inferred. */
    explicitAlignments?: boolean[];
}
/** Default filename extension for each supported table format. */
export declare const tableFileExtensions: Record<TableFormat, string>;
/** Escapes characters that have special meaning in HTML. */
export declare function escapeTableHtml(value: string): string;
/** Text fallback for formats without rich cell content. */
export declare function tableRichText(value: string): string;
/** Converts editable cell values to the strings used for spreadsheet export. */
export declare function tableSpreadsheetCells(data: TableData): string[][];
/** Normalize a single-line caption. */
export declare function tableText(value: string): string;
/** Preserve line breaks in literal cell contents. */
export declare function tableCellText(value: string): string;
/** Add explicit borders without replacing a native table by HTML directives. */
export declare function withTableBorders(source: string, format: TableFormat, borders: string): string;
/** Serialize cell content, structure and explicit table formatting. */
export declare function serializeTable(data: TableData, format: TableFormat): string;
