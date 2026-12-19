/** @module utilities/markup/render-markup-source */
/** Converts an external markup document to HTML using its native reader. */
export declare function renderMarkupSource(source: string, url: URL, extension: string): Promise<string>;
