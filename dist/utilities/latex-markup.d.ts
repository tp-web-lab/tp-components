/**
 * Encodes a literal body without requiring balanced braces in embedded source.
 * @param {string} text Literal source to embed.
 * @returns {string} The delimited LaTeX argument.
 */
export function rawBody(text: string): string;
/** Whether a fallback command participates in the surrounding text. */
export function inlineLatexElement(tag: any, inText: any): any;
/**
 * Serializes an HTML fragment as LaTeX source.
 * @param {string} html Fragment containing native markup or TP components.
 * @returns {string} LaTeX source for the fragment.
 */
export function latexMarkup(html: string): string;
