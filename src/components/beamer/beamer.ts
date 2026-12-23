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

import {
	screenDevice,
	TP_SCREEN_DEVICES,
	type TpScreenDevice,
} from "../screen/devices.js";

/**
 * The custom `<tp-beamer>` element displays a Beamer presentation with slide and overlay navigation.
 *
 * @summary Displays a Beamer presentation with slide and overlay navigation.
 * @tagname tp-beamer
 * @accessibility Focus the presentation to navigate with the arrow keys.
 * @accessibilityresponsibility Give each frame a descriptive title and explain diagrams in text.
 * @attr {string} src = "" - URL of a Beamer document.
 * @attr {string} value = "" - A Beamer document or sequence of frames.
 * @attr {TpScreenDevice} device = "default" - Slide format from tp-screen. The default uses the document aspect ratio or 16:9.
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
 * <tp-beamer>
 *   <script type="tp/beamer">
 *     \begin{frame}{Observe}
 *       Look.
 *       \pause
 *       \begin{tikzpicture}
 *         \draw[->] (-2.4,0) -- (2.4,0) node[right] {$x$};
 *         \draw[->] (0,-0.4) -- (0,3.8) node[above] {$y$};
 *         \draw (0.08,1) -- (-0.08,1) node[left] {$1$};
 *         \draw[brand,very thick,domain=-1.5:1.5,samples=60] plot (\x,{\x*\x});
 *         \fill[brand] (0,0) circle (2.5pt);
 *         \node at (0,-0.8) {$y=x^2$};
 *       \end{tikzpicture}
 *     \end{frame}
 *
 *     \begin{frame}{Experiment}
 *       Change one variable.
 *       \pause
 *       \begin{tikzpicture}
 *         \draw[->] (-2.4,0) -- (2.4,0) node[right] {$x$};
 *         \draw[->] (0,-0.4) -- (0,3.8) node[above] {$y$};
 *         \draw (0.08,1) -- (-0.08,1) node[left] {$1$};
 *         \draw[danger,very thick,domain=-1.5:1.5,samples=60] plot (\x,{\x*\x+1});
 *         \fill[danger] (0,1) circle (2.5pt);
 *         \node at (0,-0.8) {$y=x^2+1$};
 *       \end{tikzpicture}
 *       \pause
 *       What changed?
 *     \end{frame}
 *
 *     \begin{frame}{Explain}
 *       Compare the results.
 *       \pause
 *       \begin{columns}
 *         \begin{column}{0.333\textwidth}
 *           \begin{tikzpicture}
 *             \draw[->] (-2.4,0) -- (2.4,0) node[right] {$x$};
 *             \draw[->] (0,-0.4) -- (0,3.8) node[above] {$y$};
 *             \draw (0.08,1) -- (-0.08,1) node[left] {$1$};
 *             \draw[brand,very thick,domain=-1.5:1.5,samples=60] plot (\x,{\x*\x});
 *             \fill[brand] (0,0) circle (2.5pt);
 *             \node at (0,-0.8) {$y=x^2$};
 *           \end{tikzpicture}
 *         \end{column}
 *         \begin{column}{0.333\textwidth}
 *           \begin{tikzpicture}
 *             \draw[->] (-2.4,0) -- (2.4,0) node[right] {$x$};
 *             \draw[->] (0,-0.4) -- (0,3.8) node[above] {$y$};
 *             \draw (0.08,1) -- (-0.08,1) node[left] {$1$};
 *             \draw[brand,very thick,domain=-1.5:1.5,samples=60] plot (\x,{\x*\x});
 *             \fill[brand] (0,0) circle (2.5pt);
 *             \draw[danger,very thick,domain=-1.5:1.5,samples=60] plot (\x,{\x*\x+1});
 *             \fill[danger] (0,1) circle (2.5pt);
 *             \node at (0,-0.8) {Both curves};
 *           \end{tikzpicture}
 *         \end{column}
 *         \begin{column}{0.333\textwidth}
 *           \begin{tikzpicture}
 *             \draw[->] (-2.4,0) -- (2.4,0) node[right] {$x$};
 *             \draw[->] (0,-0.4) -- (0,3.8) node[above] {$y$};
 *             \draw (0.08,1) -- (-0.08,1) node[left] {$1$};
 *             \draw[danger,very thick,domain=-1.5:1.5,samples=60] plot (\x,{\x*\x+1});
 *             \fill[danger] (0,1) circle (2.5pt);
 *             \node at (0,-0.8) {$y=x^2+1$};
 *           \end{tikzpicture}
 *         \end{column}
 *       \end{columns}
 *       \pause
 *       Adding 1 moves every point of the curve up one unit.\\
 *       The vertex moves from $(0,0)$ to $(0,1)$, and the parabolic shape stays the same.
 *     \end{frame}
 *   </script>
 * </tp-beamer>
 */
export class TpBeamer extends TpLatex {
	/** Slide format override, independent of the current frame and overlay. */
	public get device(): TpScreenDevice {
		return screenDevice(this.getAttribute("device"));
	}
	public set device(value: TpScreenDevice) {
		this.setAttribute("device", value);
	}
	public static override get observedAttributes() {
		return [...TpLatex.observedAttributes, "device"];
	}
	protected override attributeChangedCallback(name?: string): void {
		if (name === "device") {
			const deck = this.deck;
			if (deck) this.applyDevice(deck);
			return;
		}
		super.attributeChangedCallback();
	}
	private applyDevice(deck: HTMLElement): void {
		const { width, height } = TP_SCREEN_DEVICES[this.device];
		if (height)
			deck.style.setProperty("--tp-beamer-device-ratio", `${width}/${height}`);
		else deck.style.removeProperty("--tp-beamer-device-ratio");
	}
	protected override convertDocument(
		source: string,
		options: Parameters<typeof renderBeamer>[1],
	): DocumentFragment {
		const fragment = this.ownerDocument.createDocumentFragment();
		if (source.trim()) {
			const deck = renderBeamer(source, options);
			this.applyDevice(deck);
			fragment.append(deck);
		}
		return fragment;
	}
	private get deck() {
		return this.querySelector<HTMLElement>(
			":scope > .tp-latex-output > article.tp-beamer-player",
		);
	}
	private get navigation() {
		const deck = this.deck;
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
