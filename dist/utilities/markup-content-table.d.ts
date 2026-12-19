/** Inline external data once for all targets. Browser Docutils disables file access. */
export declare function resolveCsvFiles(root: Element): Promise<void>;
/** Convert the declarative inputs to the same table model as ordinary HTML tables. */
export declare function normalizeContentTables(root: DocumentFragment, language: string): boolean;
/** CSV fields contain literal text, even when they resemble RST markup. */
export declare function rstCsvTable(host: Element): string | undefined;
