/**
 * @module utilities/browser-and-media/rendered-content-image
 * @summary Image capture of styled document content.
 */
/** Snapshots a rendered document with its computed styles and embedded image resources. */
export declare function renderedContentImage(root: HTMLElement): Promise<string>;
