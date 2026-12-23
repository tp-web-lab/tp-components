/**
 * @module components/latex
 * @summary Renders LaTeX documents and Beamer presentations with interactive components, MathJax formulas and TikZ figures.
 */

import { pageNumbering } from "../../utilities/book-numbering.js";
import { componentScriptSelector } from "../../utilities/component-script.js";
import {
	expandMarkupIncludes,
	extractMarkupIncludes,
} from "../../utilities/markup-includes.js";
import { fetchSourceFile } from "../../utilities/source-file.js";
// tp-docgen:dependencies:start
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
// tp-docgen:dependencies:end

import { renderLatexToFragment } from "@tp/tp-latex";
import { dedent } from "../../utilities/code.js";
import {
	fetchLatexBibliographyFiles,
	fetchLatexListingFiles,
} from "../../utilities/latex-listing-files.js";
import { highlightLatexListings } from "../../utilities/latex-listings.js";
import {
	getComponentSourceBaseUrl,
	resolveComponentSourceUrl,
} from "../../utilities/source-url.js";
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
import style from "./latex.css?inline";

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
export class TpLatex extends TpRenderable {
	protected static override readonly componentStyle: TpComponentStyle = {
		id: "tp-latex-styles",
		cssText: style,
	};

	public static get observedAttributes(): string[] {
		return ["src", "value"];
	}
	private readonly output = document.createElement("div");
	private snapshot: string | undefined;
	private revision = 0;
	private request?: AbortController;
	/** Center slide content vertically without resetting the current step. */
	public get centered(): boolean {
		return this.hasAttribute("centered");
	}
	public set centered(value: boolean) {
		this.toggleAttribute("centered", value);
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
	protected override connectedCallback(): void {
		super.connectedCallback();
		this.snapshot ??= dedent(
			this.querySelector(componentScriptSelector(this, "tp/latex"))
				?.textContent ??
				this.textContent ??
				"",
		);
		this.output.className = "tp-latex-output";
		this.output.setAttribute("data-tp-reference-scope", "");
		this.replaceChildren(this.output);
		void this.render();
	}
	protected attributeChangedCallback(): void {
		if (this.isConnected) void this.render();
	}
	protected disconnectedCallback(): void {
		this.revision++;
		this.request?.abort();
	}
	/** Convert the loaded document after resolving external resources. */
	protected convertDocument(
		source: string,
		options: Parameters<typeof renderLatexToFragment>[1],
	): DocumentFragment {
		return renderLatexToFragment(source, options);
	}
	protected override async render(): Promise<void> {
		const revision = ++this.revision;
		const eventPrefix = this.localName;
		this.request?.abort();
		this.request = new AbortController();
		this.setAttribute("aria-busy", "true");
		this.removeAttribute(`data-${eventPrefix}-rendered`);
		try {
			let source = this.value;
			if (this.src.trim()) {
				const url = resolveComponentSourceUrl(this, this.src);
				const response = await fetchSourceFile(url, {
					signal: this.request.signal,
				});
				if (!response.ok)
					throw new Error(`Unable to load LaTeX (${response.status}).`);
				source = await response.text();
				if (revision !== this.revision || !this.isConnected) return;
				this.output.setAttribute("data-tp-source", url.href);
			} else this.output.removeAttribute("data-tp-source");
			if (revision !== this.revision || !this.isConnected) return;
			if (extractMarkupIncludes(source, "latex").includes.length) {
				source = await expandMarkupIncludes(
					source,
					"latex",
					this.src.trim()
						? resolveComponentSourceUrl(this, this.src).href
						: (this.getAttribute("data-tp-listing-base") ??
								getComponentSourceBaseUrl(this)),
				);
			}
			if (revision !== this.revision || !this.isConnected) return;
			const listingFiles = /\\lstinputlisting\b/.test(source)
				? await fetchLatexListingFiles(
						source,
						this.getAttribute("data-tp-listing-base") ??
							resolveComponentSourceUrl(this, this.src || ".").href,
						this.request.signal,
					)
				: undefined;
			if (revision !== this.revision || !this.isConnected) return;
			const bibliographyFiles = /\\bibliography\b/.test(source)
				? await fetchLatexBibliographyFiles(
						source,
						this.getAttribute("data-tp-listing-base") ??
							(this.src.trim()
								? resolveComponentSourceUrl(this, this.src).href
								: getComponentSourceBaseUrl(this)),
						this.request.signal,
					)
				: undefined;
			if (revision !== this.revision || !this.isConnected) return;
			const fragment = this.convertDocument(source, {
				bibliographyFiles,
				listingFiles,
				bibliography: "components",
				equations: "components",
			});
			const holder = document.createElement("div");
			pageNumbering.get(this)?.(fragment);
			holder.append(fragment);
			const html = holder.innerHTML;
			if (
				holder.querySelector('code[data-tp-latex-listing][class*="language-"]')
			)
				await highlightLatexListings(holder);
			if (revision !== this.revision || !this.isConnected) return;
			this.output.replaceChildren(...holder.childNodes);
			this.setAttribute(`data-${eventPrefix}-rendered`, "");
			this.removeAttribute("aria-busy");
			this.dispatchEvent(
				new CustomEvent(`${eventPrefix}-rendered`, {
					bubbles: true,
					detail: { html },
				}),
			);
		} catch (error) {
			if (revision !== this.revision || !this.isConnected) return;
			this.removeAttribute("aria-busy");
			const message = error instanceof Error ? error.message : String(error);
			const alert = document.createElement("p");
			alert.setAttribute("role", "alert");
			alert.textContent = message;
			this.output.replaceChildren(alert);
			this.dispatchEvent(
				new CustomEvent(`${eventPrefix}-error`, {
					bubbles: true,
					detail: { message },
				}),
			);
		}
	}
}
if (!customElements.get("tp-latex")) customElements.define("tp-latex", TpLatex);
declare global {
	interface HTMLElementTagNameMap {
		"tp-latex": TpLatex;
	}
}
