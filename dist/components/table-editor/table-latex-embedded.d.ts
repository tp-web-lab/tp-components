/**
 * @module components/table-editor/table-latex-embedded
 */
import type { TableData } from "./table-markup.js";
/** Use already converted blocks without making the existing synchronous API asynchronous. */
export declare function cachedLatexData(data: TableData, base: string): TableData;
/** Render embedded source languages before converting their semantic HTML to native LaTeX. */
export declare function prepareLatexData(data: TableData, base: string): Promise<TableData>;
