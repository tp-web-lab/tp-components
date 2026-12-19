/**
 * @module components/table-editor/table-source-spreadsheet
 */
/** Converts spreadsheet files to the same inert HTML table used by markup imports. */
export declare function spreadsheetTable(source: string | ArrayBuffer, extension: string): Promise<HTMLTableElement>;
