/**
 * @module utilities/markup/markdown-includes
 * @summary Resolution of includes in Markdown source documents.
 */
type MarkdownIncludeMode = "auto" | "raw";
/** Expands Markdown include directives relative to their containing file. */
export declare function resolveMarkdownIncludes(markdown: string, currentUrl: URL, depth?: number): Promise<string>;
/** Applies the enclosing Markdown indentation or block prefix to included lines. */
export declare function applyIncludePrefix(content: string, prefix: string): string;
/** Resolves one include and renders it according to its inclusion mode. */
export declare function renderInclude(includePath: string, currentUrl: URL, depth: number, mode: MarkdownIncludeMode, lazy?: boolean): Promise<string>;
export {};
