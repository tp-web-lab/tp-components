/**
 * @module utilities/markup/markup-responsive-images
 * @summary Resolution of image candidates in responsive markup.
 */
/** Resolve srcset URLs without splitting commas embedded in a URL (notably data URLs). */
export declare function resolveImageCandidates(source: string, base: string): string;
