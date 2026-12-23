/**
 * @module components/latex
 * @summary Renders LaTeX documents and Beamer presentations with interactive components, MathJax formulas and TikZ figures.
 */
/**
 * @tp-dependency tp-base
 * @summary Shared base class for tp-* components.
 */
/**
 * @tp-dependency tp-biblio
 * @summary Defines a hidden bibliography entry for reference tooltips and generated lists.
 */
/**
 * @tp-dependency tp-code-editor
 * @summary CodeMirror-based code editor component.
 */
/**
 * @tp-dependency tp-control
 * @summary Selects which interface controllers appear in a compact toolbar.
 */
/**
 * @tp-dependency tp-icon-button
 * @summary Accessible icon button component.
 */
/**
 * @tp-dependency tp-listof
 * @summary Builds a list of reference entries or links to labelled document elements.
 */
/**
 * @tp-dependency tp-math
 * @summary Displays mathematical expressions as inline formulas or separate equations.
 */
/**
 * @tp-dependency tp-numberfield
 * @summary Numeric field with an optional native range slider.
 */
/**
 * @tp-dependency tp-ref
 * @summary Displays an inline reference with the corresponding HTML content in a tooltip.
 */
/**
 * @tp-dependency tp-slide-control
 * @summary Presentation mode selector and speaker note controls.
 */
/**
 * @tp-dependency tp-theorem
 * @summary Theorems, definitions, examples, remarks and proofs.
 */
/**
 * @tp-dependency tp-tikz
 * @summary Compiles TikZ drawings into SVG with Unicode text, colors and directional fading.
 */
/**
 * @credit tp-latex https://www.npmjs.com/package/@tp/tp-latex
 * @summary LaTeX.js conversion and patched TikZJax assets.
 */
/**
 * @credit tp-utilities https://www.npmjs.com/package/@tp/tp-utilities
 * @summary Shared parsers, games and rendering utilities.
 */
/**
 * @credit highlight.js https://highlightjs.org/
 * @summary Source-code syntax highlighting.
 */
import { renderLatexToFragment } from "@tp/tp-latex";
import { type TpComponentStyle, TpRenderable } from "../base/base.js";
import "../math/math.js";
import "../icon-button/icon-button.js";
import "../control/control.js";
import "../slide-control/slide-control.js";
import "../numberfield/numberfield.js";
import "../theorem/theorem.js";
import "../ref/ref.js";
import "../biblio/biblio.js";
import "../listof/listof.js";
import "../code-editor/code-editor.js";
import "../tikz/tikz.js";
/**
 * The custom `<tp-latex>` element renders LaTeX documents, Beamer presentations, mathematical formulas and TikZ drawings.
 *
 * @summary Renders LaTeX documents, Beamer presentations, mathematical formulas and TikZ drawings.
 * @tagname tp-latex
 * @accessibility Exposes the busy state while processing the LaTeX source.
 * @accessibilityresponsibility Use structured headings and provide text alternatives for figures and diagrams.
 * @cssprop [--tp-latex-listing-tab-size=2] Width of a tab character in a LaTeX code listing, measured in spaces.
 * @cssprop [--tp-beamer-font-size=24px] Base font size of Beamer slides, excluding the editor and navigation.
 * @cssprop --tp-beamer-fullscreen-font-size Overrides the responsive size of slide text in fullscreen.
 * @attr {boolean} centered = false - Vertically centers Beamer content between the title and navigation.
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
    /** Center slide content vertically without resetting the current step. */
    get centered(): boolean;
    set centered(value: boolean);
    get src(): string;
    set src(value: string);
    get value(): string;
    set value(value: string);
    protected connectedCallback(): void;
    protected attributeChangedCallback(): void;
    protected disconnectedCallback(): void;
    /** Convert the loaded document after resolving external resources. */
    protected convertDocument(source: string, options: Parameters<typeof renderLatexToFragment>[1]): DocumentFragment;
    protected render(): Promise<void>;
}
declare global {
    interface HTMLElementTagNameMap {
        "tp-latex": TpLatex;
    }
}
