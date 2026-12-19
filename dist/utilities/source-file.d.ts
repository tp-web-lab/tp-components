/**
 * @module utilities/files/source-file
 * @summary Fetching of component resources relative to their source document.
 */
/** Load a declarative resource relative to its owning document. Keep the response
 * available to readers of text, JSON and binary formats. */
export declare function fetchSourceFile(source: string | URL, init?: RequestInit, host?: Element): Promise<Response>;
