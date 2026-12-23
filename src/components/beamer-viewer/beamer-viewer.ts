/**
 * @module components/beamer-viewer
 * @summary Editable Beamer presentations.
 */
// tp-docgen:dependencies:start
/**
 * @tp-dependency tp-base
 * @summary Shared base class for tp-* components.
 */
/**
 * @tp-dependency tp-beamer
 * @summary Interactive Beamer presentations.
 */
/**
 * @tp-dependency tp-divider
 * @summary Visual separator for menus, dropdowns, toolbars, and layouts.
 */
/**
 * @tp-dependency tp-fullscreen
 * @summary Fullscreen controller button.
 */
/**
 * @tp-dependency tp-icon
 * @summary SVG icon component with inline, URL, and registry sources.
 */
/**
 * @tp-dependency tp-icon-button
 * @summary Accessible icon button component.
 */
/**
 * @tp-dependency tp-switcher
 * @summary Switches between horizontal and vertical layouts based on available space.
 */
/**
 * @tp-dependency tp-toolbar
 * @summary Sticky toolbar with start / center / end sections,
 */
/**
 * @credit tp-latex https://www.npmjs.com/package/@tp/tp-latex
 * @summary LaTeX.js conversion and patched TikZJax assets.
 */
/**
 * @credit tp-utilities https://www.npmjs.com/package/@tp/tp-utilities
 * @summary Shared parsers, games and rendering utilities.
 */
// tp-docgen:dependencies:end

import { extractLatexExamples } from "@tp/tp-latex/viewer-examples";
import { dedent } from "../../utilities/code.js";
import { componentScriptSelector } from "../../utilities/component-script.js";
import { getComponentSourceBaseUrl } from "../../utilities/source-url.js";
import {
	type MarkupViewerExample,
	TpMarkupViewer,
} from "../markup-viewer/markup-viewer.js";
import "../beamer/beamer.js";

import { screenDevice, type TpScreenDevice } from "../screen/devices.js";

/**
 * The custom `<tp-beamer-viewer>` element displays editable Beamer source alongside an interactive presentation.
 *
 * @summary Displays editable Beamer source alongside an interactive presentation.
 * @tagname tp-beamer-viewer
 * @accessibility Run the edited source with Shift+Enter and navigate slides with the arrow keys.
 * @accessibilityresponsibility Include meaningful frame titles and descriptions of diagrams.
 * @attr {boolean} readonly = false - Prevents source edits while keeping the viewer controls available.
 * @attr {string} src = "" - Comma-separated URLs of Beamer examples.
 * @attr {string} value = "" - Initial Beamer source.
 * @attr {TpScreenDevice} device = "default" - Slide format from tp-screen. The default uses the document aspect ratio or 16:9.
 * @attr {boolean} centered = false - Center frame content vertically.
 * @attr {boolean} lite = false - Compact viewer controls.
 * @attr {"default" | "lite" | "simple"} mode = "default" - Standard controls, compact controls or just the editor and presentation.
 * @cssprop [--tp-beamer-viewer-language-icon-size=1.5em] Size of the source icon.
 * @cssprop [--tp-beamer-viewer-panel-gap=0] Space between panels.
 * @cssprop [--tp-beamer-viewer-panel-threshold=60rem] Width below which panels stack.
 * @keyboard {Shift+Enter} Run the current source.
 * @see tp-beamer - Present slides without an editor.
 * @see tp-latex-viewer - Edit general LaTeX documents.
 * @example
 * <tp-beamer-viewer>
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
 * </tp-beamer-viewer>
 */
export class TpBeamerViewer extends TpMarkupViewer<
	"render",
	string | undefined
> {
	protected readonly sourceLanguage = "stex";
	protected override get sourceLabel() {
		return "Beamer";
	}
	protected readonly viewerClassName = "tp-beamer-viewer";
	protected readonly outputModes = [
		{ value: "render", label: "Presentation" },
	] as const;
	public static override get observedAttributes() {
		return [
			...TpMarkupViewer.observedAttributes,
			"value",
			"centered",
			"device",
		];
	}
	public get value() {
		return this.getAttribute("value") ?? "";
	}
	public set value(value: string) {
		this.setAttribute("value", value);
	}
	/** Slide format override, independent of the current frame and overlay. */
	public get device(): TpScreenDevice {
		return screenDevice(this.getAttribute("device"));
	}
	public set device(value: TpScreenDevice) {
		this.setAttribute("device", value);
	}
	public get centered() {
		return this.hasAttribute("centered");
	}
	public set centered(value: boolean) {
		this.toggleAttribute("centered", value);
	}
	/** The current presentation, replaced on each run. */
	public get presentation() {
		return this.querySelector('[data-role="output"] > tp-beamer') as
			| HTMLElementTagNameMap["tp-beamer"]
			| null;
	}
	protected override attributeChangedCallback(name: string) {
		if (name === "device") {
			if (this.presentation) this.presentation.device = this.device;
			return;
		}
		if (name === "centered") {
			if (this.presentation) this.presentation.centered = this.centered;
			return;
		}
		super.attributeChangedCallback(name);
	}
	protected override get initialValue() {
		return this.getAttribute("value");
	}
	protected readInlineSource(): MarkupViewerExample<string | undefined> {
		const script = this.querySelector(
			componentScriptSelector(this, "tp/beamer", "tp/latex"),
		);
		return {
			label: "Example",
			source: dedent(script?.textContent ?? this.textContent ?? ""),
			context: undefined,
		};
	}
	protected override extractExamples(
		example: MarkupViewerExample<string | undefined>,
	) {
		const entries = extractLatexExamples(example.source);
		return entries.length
			? entries.map((entry) => ({ ...entry, context: example.context }))
			: [example];
	}
	protected createExternalContext(url: URL) {
		return url.href;
	}
	protected async renderOutput(
		source: string,
		_mode: "render",
		container: HTMLElement,
		context: string | undefined,
	) {
		const presentation = document.createElement("tp-beamer");
		presentation.value = source;
		presentation.centered = this.centered;
		presentation.device = this.device;
		presentation.setAttribute(
			"data-tp-listing-base",
			context ?? getComponentSourceBaseUrl(this),
		);
		container.replaceChildren(presentation);
	}
}
if (!customElements.get("tp-beamer-viewer"))
	customElements.define("tp-beamer-viewer", TpBeamerViewer);
declare global {
	interface HTMLElementTagNameMap {
		"tp-beamer-viewer": TpBeamerViewer;
	}
}
