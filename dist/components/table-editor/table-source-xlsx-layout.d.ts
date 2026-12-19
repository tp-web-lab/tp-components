/**
 * @module components/table-editor/table-source-xlsx-layout
 */
import type * as Xlsx from "xlsx";
/** Transfer workbook column dimensions and explicit cell alignment to inert HTML. */
export declare function xlsxTableLayout(table: HTMLTableElement, sheet: Xlsx.WorkSheet, source: ArrayBuffer, XLSX: typeof Xlsx): void;
