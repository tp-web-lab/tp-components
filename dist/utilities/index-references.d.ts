/**
 * @module utilities/references/index-references
 * @summary Collection and linking of index terms and cross-references.
 */
/** Reads the index name used to group entries from the same index. */
export declare const indexName: (element: Element) => string;
/** A single ID remains supported; JSON arrays preserve multiple labelled cross-references. */
export declare function indexCrossReferences(value: string | null): {
    ref: string;
    label?: string;
}[];
/** Build an index using native lists and links; callers provide scope-filtered sources. */
export declare function indexList(definitions: Element[], references: Element[], owner: Element): HTMLUListElement;
