/**
 * @module components/beamer
 * @summary Interactive Beamer presentations.
 */
// tp-docgen:dependencies:start
/**
 * @tp-dependency tp-latex
 * @summary Renders LaTeX documents and Beamer presentations with interactive components, MathJax formulas and TikZ figures.
 */
/**
 * @credit tp-latex https://www.npmjs.com/package/@tp/tp-latex
 * @summary LaTeX.js conversion and patched TikZJax assets.
 */
// tp-docgen:dependencies:end

import { getBeamerNavigation, renderBeamer } from "@tp/tp-latex/beamer";
import { TpLatex } from "../latex/latex.js";

/**
 * The custom `<tp-beamer>` element displays a Beamer presentation with slide and overlay navigation.
 *
 * @summary Displays a Beamer presentation with slide and overlay navigation.
 * @tagname tp-beamer
 * @accessibility Focus the presentation to navigate with the arrow keys.
 * @accessibilityresponsibility Give each frame a descriptive title and explain diagrams in text.
 * @attr {string} src = "" - URL of a Beamer document.
 * @attr {string} value = "" - A Beamer document or sequence of frames.
 * @attr {boolean} centered = false - Center frame content vertically.
 * @cssprop [--tp-beamer-font-size=24px] Base slide text size.
 * @cssprop --tp-beamer-fullscreen-font-size Override fullscreen text size.
 * @event tp-beamer-rendered Emitted after the presentation is ready.
 * @eventdetail tp-beamer-rendered { html: string }
 * @event tp-beamer-error Emitted when loading or conversion fails.
 * @eventdetail tp-beamer-error { message: string }
 * @keyboard {ArrowRight} Advance one step.
 * @keyboard {ArrowLeft} Go back one step.
 * @keyboard {Home} Show the first frame.
 * @keyboard {End} Reveal the last frame.
 * @keyboard {PageDown} Skip to the next frame.
 * @keyboard {PageUp} Return to the previous frame.
 * @see tp-beamer-viewer - Edit a presentation and preview its slides.
 * @see tp-latex - Render general LaTeX documents.
 * @example
 * <tp-beamer><script type="tp/beamer">\begin{frame}{Observe}Look.\pause What changed?\end{frame}\begin{frame}{Experiment}Change one variable.\end{frame}\begin{frame}{Explain}Compare the results.\end{frame}</script></tp-beamer>
 */
export class TpBeamer extends TpLatex {
	protected override convertDocument(
		source: string,
		options: Parameters<typeof renderBeamer>[1],
	): DocumentFragment {
		const fragment = this.ownerDocument.createDocumentFragment();
		if (source.trim()) fragment.append(renderBeamer(source, options));
		return fragment;
	}
	private get navigation() {
		const deck = this.querySelector(
			":scope > .tp-latex-output > article.tp-beamer-player",
		);
		return deck ? getBeamerNavigation(deck) : undefined;
	}
	/** Reveal the next overlay or advance to the next frame. */
	public next(): void {
		this.navigation?.next();
	}
	/** Return to the previous overlay or frame. */
	public previous(): void {
		this.navigation?.previous();
	}
	/** Select a frame by its one-based number. Out-of-range numbers are ignored. */
	public goToFrame(frame: number, revealAll = false): void {
		this.navigation?.goToFrame(frame, revealAll);
	}
}
if (!customElements.get("tp-beamer"))
	customElements.define("tp-beamer", TpBeamer);
declare global {
	interface HTMLElementTagNameMap {
		"tp-beamer": TpBeamer;
	}
}
