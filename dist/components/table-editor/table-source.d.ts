/**
 * @module components/table-editor/table-source
 */
/** Loads markup as an inert table; no component runtimes or source scripts execute. */
export declare function loadTableSource(url: URL, signal: AbortSignal): Promise<HTMLTableElement>;
/** Reads text or binary table data according to the source file format. */
export declare function parseTableSource(source: string | ArrayBuffer, url: URL, signal: AbortSignal): Promise<HTMLTableElement>;
