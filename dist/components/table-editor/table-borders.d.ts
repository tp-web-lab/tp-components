/**
 * @module components/table-editor/table-borders
 */
import type { TableData } from "./table-markup.js";
/** Cell edges for which the editor can store an individual border. */
export declare const borderSides: readonly ["left", "right", "top", "bottom"];
/** Optional border style and color for each edge of a cell. */
export type TableCellBorders = Partial<Record<(typeof borderSides)[number], {
    style: string;
    color: string;
}>>;
/** Associates imported HTML tables with the original borders of their cells. */
export declare const importedTableBorders: WeakMap<HTMLTableElement, Partial<Record<"top" | "bottom" | "right" | "left", {
    style: string;
    color: string;
}>>[][]>;
/** CSS projection of workbook edges; the original Excel line style is retained for re-export. */
export declare function tableBorderCss(data: TableData, row: number, column: number): string;
