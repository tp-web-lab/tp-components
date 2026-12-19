/**
 * @module utilities/documents/multi-pages-reading-history
 * @summary Persistence of reading positions across multi-page navigation.
 */
/** Preserve the reading position across the full-page trip to the collection. */
export declare function preserveReadingHistory(book: HTMLElement): () => void;
