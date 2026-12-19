/**
 * @module utilities/testing/markup-index-checks
 * @summary Comparison of index entries across document conversions.
 */
/** Check declarative entries and the list they generate, independently of runtime controls. */
export declare function indexSignature(html: string): {
    terms: {
        ref: string | null;
        index: string;
        title: string | null;
        sort: string | null;
        parent: string;
        see: string;
        also: string;
        content: string;
    }[];
    entries: {
        ref: string | null;
        index: string;
        silent: boolean;
        content: string;
    }[];
    indexes: {
        name: string;
        title: string;
        intoc: boolean;
        text: string;
        levels: number[];
        links: (string | boolean)[][];
    }[];
    paragraphs: string[];
};
