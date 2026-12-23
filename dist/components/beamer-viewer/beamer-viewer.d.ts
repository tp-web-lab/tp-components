/**
 * @module components/beamer-viewer
 * @summary Editable Beamer presentations.
 */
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
import { type MarkupViewerExample, TpMarkupViewer } from "../markup-viewer/markup-viewer.js";
import "../beamer/beamer.js";
import { type TpScreenDevice } from "../screen/devices.js";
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
export declare class TpBeamerViewer extends TpMarkupViewer<"render", string | undefined> {
    protected readonly sourceLanguage = "stex";
    protected get sourceLabel(): string;
    protected readonly viewerClassName = "tp-beamer-viewer";
    protected readonly outputModes: readonly [{
        readonly value: "render";
        readonly label: "Presentation";
    }];
    static get observedAttributes(): string[];
    get value(): string;
    set value(value: string);
    /** Slide format override, independent of the current frame and overlay. */
    get device(): TpScreenDevice;
    set device(value: TpScreenDevice);
    get centered(): boolean;
    set centered(value: boolean);
    /** The current presentation, replaced on each run. */
    get presentation(): HTMLElementTagNameMap["tp-beamer"] | null;
    protected attributeChangedCallback(name: string): void;
    protected get initialValue(): string | null;
    protected readInlineSource(): MarkupViewerExample<string | undefined>;
    protected extractExamples(example: MarkupViewerExample<string | undefined>): MarkupViewerExample<string | undefined>[];
    protected createExternalContext(url: URL): string;
    protected renderOutput(source: string, _mode: "render", container: HTMLElement, context: string | undefined): Promise<void>;
}
declare global {
    interface HTMLElementTagNameMap {
        "tp-beamer-viewer": TpBeamerViewer;
    }
}
