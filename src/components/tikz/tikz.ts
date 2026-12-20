/**
 * @module components/tikz
 * @summary Compiles TikZ drawings into SVG with Unicode text, colors and directional fading.
 */
// tp-docgen:dependencies:start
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
// tp-docgen:dependencies:end

import fontsAsset from "@tp/tp-latex/tikz-fonts.css?url&no-inline";
import { normalizeTikzScale, TikzFrame } from "@tp/tp-latex/tikz-frame";
import engineAsset from "@tp/tp-latex/tikzjax.js?url&no-inline";
import { dedent } from "../../utilities/code.js";
import { componentScriptSelector } from "../../utilities/component-script.js";
import { fetchSourceFile } from "../../utilities/source-file.js";
import { resolveComponentSourceUrl } from "../../utilities/source-url.js";
import { type TpComponentStyle, TpRenderable } from "../base/base.js";
import style from "./tikz.css?inline";

const tikzjaxURL = new URL(engineAsset, import.meta.url).href;
const textFontsURL = new URL(fontsAsset, import.meta.url).href;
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
export class TpTikz extends TpRenderable {
	protected static override readonly componentStyle: TpComponentStyle = {
		id: "tp-tikz-styles",
		cssText: style,
	};

	public static get observedAttributes(): string[] {
		return ["src", "value", "libraries", "label", "scale", "eager"];
	}
	private revision = 0;
	private activated = false;
	private visibility?: IntersectionObserver;
	private request?: AbortController;
	private snapshot: string | undefined;
	private readonly drawing = new TikzFrame(this, {
		engineURL: tikzjaxURL,
		fontsURL: textFontsURL,
	});
	private readonly output = this.drawing.output;

	/** Loads immediately, including when outside the viewport. @attr eager */
	public get eager(): boolean {
		return this.hasAttribute("eager");
	}
	public set eager(value: boolean) {
		this.toggleAttribute("eager", value);
	}
	public get src(): string {
		return this.getAttribute("src") ?? "";
	}
	public set src(value: string) {
		this.setAttribute("src", value);
	}
	public get value(): string {
		return this.getAttribute("value") ?? this.snapshot ?? "";
	}
	public set value(value: string) {
		this.setAttribute("value", value);
	}
	public get libraries(): string {
		return this.getAttribute("libraries") ?? "";
	}
	public set libraries(value: string) {
		this.setAttribute("libraries", value);
	}
	public get scale(): number {
		return normalizeTikzScale(this.getAttribute("scale"));
	}
	public set scale(value: number) {
		this.setAttribute("scale", String(value));
	}
	public get label(): string {
		return this.getAttribute("label") ?? "TikZ drawing";
	}
	public set label(value: string) {
		this.setAttribute("label", value);
	}
	protected override connectedCallback(): void {
		super.connectedCallback();
		this.snapshot ??= dedent(
			this.querySelector(componentScriptSelector(this, "tp/tikz"))
				?.textContent ??
				this.textContent ??
				"",
		);
		if (!this.output.isConnected) {
			const source =
				this.querySelector(":scope > [data-tp-tikz-source]") ||
				document.createElement("div");
			source.setAttribute("data-tp-tikz-source", "");
			source.setAttribute("hidden", "");
			for (const child of [...this.childNodes])
				if (child !== source && child !== this.output) source.append(child);
			this.append(source, this.output);
		}
		void this.render();
	}
	protected disconnectedCallback(): void {
		this.visibility?.disconnect();
		this.visibility = undefined;
		this.activated = false;
		this.removeAttribute("aria-busy");
		this.revision++;
		this.request?.abort();
		this.drawing.clear();
	}
	protected attributeChangedCallback(name: string): void {
		if (name === "eager" && this.activated) return;
		if (name === "scale") {
			this.drawing.setScale(this.scale);
			return;
		}
		if (name === "label") {
			this.drawing.setLabel(this.label);
			if (this.visibility) this.output.textContent = this.label;
			return;
		}
		if (this.isConnected) void this.render();
	}

	protected override async render(): Promise<void> {
		if (!this.isConnected) return;
		if (!this.activated) {
			if (!this.eager && typeof IntersectionObserver !== "undefined") {
				if (!this.visibility) {
					this.output.textContent = this.label;
					const observer = new IntersectionObserver((entries) => {
						if (this.visibility !== observer || !this.isConnected) return;
						if (!entries.some((entry) => entry.isIntersecting)) return;
						observer.disconnect();
						this.visibility = undefined;
						this.activated = true;
						void this.render();
					});
					this.visibility = observer;
					observer.observe(this);
				}
				return;
			}
			this.visibility?.disconnect();
			this.visibility = undefined;
			this.activated = true;
		}
		const revision = ++this.revision;
		this.request?.abort();
		this.request = new AbortController();
		this.drawing.clear();
		this.setAttribute("aria-busy", "true");
		this.output.textContent = "Loading TikZ…";
		try {
			let source = this.value;
			if (this.src.trim()) {
				const response = await fetchSourceFile(
					resolveComponentSourceUrl(this, this.src),
					{ signal: this.request.signal },
				);
				if (!response.ok)
					throw new Error(`Unable to load TikZ (${response.status}).`);
				source = await response.text();
			}
			if (revision !== this.revision || !this.isConnected) return;
			this.drawing.render(source, this.libraries, this.label, this.scale);
		} catch (error) {
			if (revision === this.revision && this.isConnected)
				this.drawing.fail(
					error instanceof Error ? error.message : String(error),
				);
		}
	}
}
if (!customElements.get("tp-tikz")) customElements.define("tp-tikz", TpTikz);

declare global {
	interface HTMLElementTagNameMap {
		"tp-tikz": TpTikz;
	}
}
