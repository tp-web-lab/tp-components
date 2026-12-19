/**
 * @module utilities/references/global-definitions
 * @summary Aggregation of bibliographies, glossaries and index entries across pages.
 */
import { type GlobalListHost, type GlobalListPage } from "./global-listof.js";
/** One definition list, preserving source scopes and every occurrence location. */
export declare class GlobalDefinitionList {
    private host;
    private kind;
    /** List element used to display the collected entries. */
    readonly element: HTMLDListElement;
    private entries;
    private readonly anchorPrefix;
    /** Creates a collection for the supplied global list and document host. */
    constructor(host: GlobalListHost, kind?: "biblio" | "glossary" | "index");
    /** Number of distinct entries collected so far. */
    get size(): number;
    /** Collects entries from a target in the specified source page. */
    add(target: Element, doc: Document, page: GlobalListPage): void;
    /** Renders the collected definitions and their page references. */
    render(): void;
}
