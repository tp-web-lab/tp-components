/**
 * @module components/tikz
 * @summary Compiles TikZ drawings into SVG with Unicode text, colors and directional fading.
 */
/**
 * @tp-dependency tp-base
 * @summary Shared base class for tp-* components.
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
 * @credit TikZJax https://tikzjax.com/
 * @summary WebAssembly TeX engine, core dump and SVG conversion.
 */
import { type TpComponentStyle, TpRenderable } from "../base/base.js";
/**
 * The custom `<tp-tikz>` element renders TikZ drawings.
 *
 * @summary Renders TikZ drawings.
 * @tagname tp-tikz
 * @accessibility Exposes the busy state while rendering and provides a status region for feedback.
 * @accessibilityresponsibility Place a text equivalent of the diagram and its important relationships near the drawing.
 * @attr {boolean} eager = false - Loads and compiles immediately instead of waiting until the drawing enters the viewport.
 * @attr {string} src = "" - URL of a TikZ source file; takes precedence over value and inline source.
 * @attr {string} value = "" - TikZ source; takes precedence over inline source when present.
 * @attr {string} libraries = "" - Comma-separated TikZ libraries to load before the drawing.
 * @attr {number} scale = "1" - Positive display scale for the complete drawing, constrained to the available width.
 * @attr {string} label = "TikZ drawing" - Accessible title for the drawing frame.
 *  @event tp-tikz-rendered Emitted when the SVG drawing is ready.
 * @eventdetail tp-tikz-rendered void
 * @event tp-tikz-error Emitted when loading or compilation fails.
 * @eventdetail tp-tikz-error { message: string }
 * @see tp-latex - Render a complete LaTeX document containing TikZ figures.
 * @example
 * <tp-tikz scale="1.8" label="Linear, sine and exponential functions"><script type="tp/tikz">\begin{tikzpicture}[domain=0:4]
 *   \draw[very thin,color=gray] (-0.1,-1.1) grid (3.9,3.9);
 *
 *   \draw[->] (-0.2,0) -- (4.2,0) node[right] {$x$};
 *   \draw[->] (0,-1.2) -- (0,4.2) node[above] {$f(x)$};
 *
 *   \draw[color=red]    plot (\x,\x)             node[right] {$f(x) =x$};
 *   % \x r means to convert '\x' from degrees to _r_adians:
 *   \draw[color=blue]   plot (\x,{sin(\x r)})    node[right] {$f(x) = \sin x$};
 *   \draw[color=orange] plot (\x,{0.05*exp(\x)}) node[right] {$f(x) = \frac{1}{20} \mathrm e^x$};
 * \end{tikzpicture}</script></tp-tikz>
 */
export declare class TpTikz extends TpRenderable {
    protected static readonly componentStyle: TpComponentStyle;
    static get observedAttributes(): string[];
    private revision;
    private activated;
    private visibility?;
    private request?;
    private snapshot;
    private readonly drawing;
    private readonly output;
    /** Loads immediately, including when outside the viewport. @attr eager */
    get eager(): boolean;
    set eager(value: boolean);
    get src(): string;
    set src(value: string);
    get value(): string;
    set value(value: string);
    get libraries(): string;
    set libraries(value: string);
    get scale(): number;
    set scale(value: number);
    get label(): string;
    set label(value: string);
    protected connectedCallback(): void;
    protected disconnectedCallback(): void;
    protected attributeChangedCallback(name: string): void;
    protected render(): Promise<void>;
}
declare global {
    interface HTMLElementTagNameMap {
        "tp-tikz": TpTikz;
    }
}
