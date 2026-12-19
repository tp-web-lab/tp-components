/**
 * @module utilities/browser-and-media/iframe-color
 * @summary Propagation of color settings into embedded documents.
 */
/** Keep a viewer document in the nearest enclosing brand and theme scopes. */
export declare function syncIframeColor(host: HTMLElement, target: Document): () => void;
