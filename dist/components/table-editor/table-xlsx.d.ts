/**
 * @module components/table-editor/table-xlsx
 */
import { type TableData } from "./table-markup.js";
/** Export table values, merges and cell alignment without changing literal strings. */
export declare function tableXlsx(data: TableData): Promise<ArrayBuffer>;
