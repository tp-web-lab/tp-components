/**
 * @module components/latex
 * @summary Renders LaTeX documents with interactive components, MathJax formulas and TikZ figures.
 */
import { type TpComponentStyle, TpRenderable } from "../base/base.js";
import "../math/math.js";
import "../theorem/theorem.js";
import "../ref/ref.js";
import "../biblio/biblio.js";
import "../listof/listof.js";
import "../code-editor/code-editor.js";
import "../tikz/tikz.js";
/**
 * The custom `<tp-latex>` element renders LaTeX documents, mathematical formulas and TikZ drawings.
 *
 * @summary Renders LaTeX documents, mathematical formulas and TikZ drawings.
 * @tagname tp-latex
 * @accessibility Exposes the busy state while processing the LaTeX source.
 * @accessibilityresponsibility Use structured headings and provide text alternatives for figures and diagrams.
 * @cssprop [--tp-latex-listing-tab-size=2] Width of a tab character in a LaTeX code listing, measured in spaces.
 * @attr {string} src = "" - URL of a LaTeX document; takes precedence over value and inline source.
 * @attr {string} value = "" - LaTeX source; takes precedence over inline source when present.
 *  @event tp-latex-rendered Emitted after document conversion. Nested formulas and figures may still be rendering.
 * @eventdetail tp-latex-rendered { html: string }
 * @event tp-latex-error Emitted when loading or conversion fails.
 * @eventdetail tp-latex-error { message: string }
 * @see tp-tikz - Render a standalone TikZ drawing.
 * @example
 * <tp-latex><script type="tp/latex">\section{A first document}
 * The area of a circle is $A=\pi r^2$.</script></tp-latex>
 */
export declare class TpLatex extends TpRenderable {
    protected static readonly componentStyle: TpComponentStyle;
    static get observedAttributes(): string[];
    private readonly output;
    private snapshot;
    private revision;
    private request?;
    get src(): string;
    set src(value: string);
    get value(): string;
    set value(value: string);
    protected connectedCallback(): void;
    protected attributeChangedCallback(): void;
    protected disconnectedCallback(): void;
    protected render(): Promise<void>;
}
declare global {
    interface HTMLElementTagNameMap {
        "tp-latex": TpLatex;
    }
}
