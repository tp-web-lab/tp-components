/**
 * @module utilities/markup/latex-listings
 * @summary Syntax highlighting for code listings in rendered documents.
 */

import { type Highlighter, highlightCode } from "@tp/tp-utilities/highlight";
import { loadScript } from "@tp/tp-utilities/resources";

/** Colour language-tagged native code lazily, preserving literal text on failure. */
export async function highlightCodeBlocks(root: HTMLElement): Promise<void> {
	const doc = root.ownerDocument;
	const view = doc.defaultView as (Window & { hljs?: Highlighter }) | null;
	if (!view) return;
	try {
		await highlightCode(root, {
			selector:
				'code[data-tp-latex-listing][class*="language-"], pre > code[class*="language-"]',
			inline: true,
			async resolve() {
				await loadScript(
					doc,
					"https://cdn.jsdelivr.net/gh/highlightjs/cdn-release@11.11.1/build/highlight.min.js",
					{ name: "Highlight.js", ready: () => !!view.hljs },
				);
				if (!view.hljs) throw new Error("Highlight.js unavailable");
				return view.hljs;
			},
		});
	} catch {
		// Keep the source readable when the optional CDN runtime is unavailable.
	}
}

/** Applies syntax highlighting to rendered LaTeX listings. */
export const highlightLatexListings = highlightCodeBlocks;
