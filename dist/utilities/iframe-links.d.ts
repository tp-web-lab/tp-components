/**
 * @module utilities/browser-and-media/iframe-links
 * @summary Routing of preview links to local and containing documents.
 */
/** Resolve fragment links in a preview, then in the containing documentation. */
export declare function connectIframeLinks(host: HTMLElement, frameDocument: Document): () => void;
