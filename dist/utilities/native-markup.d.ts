/**
 * Converts authored HTML to native prose, lists, roles and component directives.
 * Preserves the contents of source examples and inline scripts.
 *
 * @param {string} language Target syntax: `md`, `adoc`, `rst` or `html`.
 * @param {string} html HTML fragment to serialize.
 * @param {{ svgSource?: (source: string) => string, inlineOnly?: boolean }} [options]
 * Asset URL resolver for embedded SVGs and optional inline-only rendering.
 * @returns {string} Source in the requested syntax.
 * @example
 * ```js
 * nativeMarkup("md", "<p><strong>Hello</strong></p>");
 * // "**Hello**"
 * ```
 */
export function nativeMarkup(language: string, html: string, { svgSource, inlineOnly }?: {
    svgSource?: (source: string) => string;
    inlineOnly?: boolean;
}): string;
