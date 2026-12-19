/**
 * @module utilities/markup/markup-native-table
 * @summary Native table serialization for markup conversion.
 */
import { type TableFormat } from "../components/table-editor/table-markup.js";
/** Native tables when structural attributes have a lossless table-model equivalent. */
export declare function markupNativeTable(table: HTMLTableElement, format: TableFormat): string | undefined;
