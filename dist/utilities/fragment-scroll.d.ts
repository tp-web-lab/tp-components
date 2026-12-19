/**
 * @module utilities/documents/fragment-scroll
 * @summary Alignment of fragment destinations in scrolling readers.
 */
/** Keep a fragment aligned until reader input or an explicit scroll restoration. */
export declare function followFragment(container: HTMLElement, target: HTMLElement): () => void;
