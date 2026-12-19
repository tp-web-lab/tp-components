/**
 * @module utilities/files/source-url
 * @summary Resolution and rebasing of document-relative resource URLs.
 */
/** Resolves the base URL inherited from the nearest source-bearing ancestor. */
export declare function getComponentSourceBaseUrl(element: Element): string;
/** Checks whether the element inherits a Markdown source URL. */
export declare function hasComponentMarkdownSourceBase(element: Element): boolean;
/** Resolves a component resource path against the source document's base URL. */
export declare function resolveComponentSourceUrl(element: Element, src: string): URL;
/** Rebase parser-resolved resources when a fragment retains its original document context. */
export declare function rebaseSourceContent(root: Element, from: string, to: string): void;
