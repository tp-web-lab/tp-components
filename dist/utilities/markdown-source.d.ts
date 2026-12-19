/**
 * @module utilities/markup/markdown-source
 * @summary Markdown parsing and rendering for components and publications.
 */
/** Markdown source conversion shared by browser components and publication builds. */
import { TpMarkdownParser } from "@tp/tp-markdown/markdown/engine/markdown";
type TpMarkdownParserInstance = InstanceType<typeof TpMarkdownParser>;
/** Renders Markdown while preserving protected source examples. */
export declare function renderProtectedMarkdown(parser: TpMarkdownParserInstance, source: string, pivot?: boolean): Promise<string>;
/** Creates the document parser with TP's shared Markdown settings. */
export declare function createTpMarkdownParser(path?: string): TpMarkdownParserInstance;
/** Renders a Markdown string to HTML using the supplied document path. */
export declare function renderMarkdownToHtml(source: string, path?: string, options?: {
    omitGeneratedHeadingTabindex?: boolean;
    pivot?: boolean;
}): Promise<string>;
/** Parses Markdown and returns the document's token sequence. */
export declare function parseMarkdownToTokens(source: string, path?: string): Promise<unknown>;
export { resolveMarkdownIncludes } from "./markdown-includes.js";
