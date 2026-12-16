/** @module components/latex-multi-pages
 * @summary Multi-page LaTeX documentation shell.
 */

// tp-docgen:dependencies:start
/**
 * @tp-dependency tp-markup-multi-pages
 * @summary Multi-page documentation with support for multiple markup languages.
 */
// tp-docgen:dependencies:end

import {
	TpMarkupMultiPages,
	type TpMarkupMultiPagesLanguage,
} from "../markup-multi-pages/markup-multi-pages.js";

/**
 * The custom `<tp-latex-multi-pages>` element presents LaTeX documents with navigation between pages.
 *
 * @summary Presents LaTeX documents with navigation between pages.
 * @tagname tp-latex-multi-pages
 * @accessibility The reader provides a labelled, focusable main region for the current page.
 * @accessibilityresponsibility Use distinct page titles and descriptive links in the navigation tree.
 * @example
 * <tp-latex-multi-pages repository="/docs/components/_shared/intro-documents/latex" label="A small guide" menu=""></tp-latex-multi-pages>
 */
export class TpLatexMultiPages extends TpMarkupMultiPages {
	protected override get fixedLanguage(): TpMarkupMultiPagesLanguage {
		return "latex";
	}
}

if (!customElements.get("tp-latex-multi-pages"))
	customElements.define("tp-latex-multi-pages", TpLatexMultiPages);

declare global {
	interface HTMLElementTagNameMap {
		"tp-latex-multi-pages": TpLatexMultiPages;
	}
}
