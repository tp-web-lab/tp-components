/**
 * @module components/frame
 * @summary Displays content in a fixed-aspect-ratio frame.
 */

// tp-docgen:dependencies:start
/**
 * @tp-dependency tp-base
 * @summary Shared base class for tp-* components.
 */
// tp-docgen:dependencies:end

import { type TpComponentStyle, TpRenderable } from "../base/base.js";
import style from "./frame.css?inline";

/**
 * Représente une valeur d'aspect ratio valide.
 */
interface FrameAspectRatio {
	denominator: number;
	numerator: number;
	raw: string;
}

/**
 * Vérifie et parse une valeur d'aspect ratio au format `numerator:denominator`.
 *
 * Exemples valides :
 * - `16:9`
 * - `4:3`
 * - `1:1`
 *
 * Exemples invalides :
 * - `16/9`
 * - `abc`
 * - `16:0`
 * - `0:9`
 */
function parseAspectRatio(value: string): FrameAspectRatio | null {
	const match = /^(?<numerator>[1-9]\d*):(?<denominator>[1-9]\d*)$/.exec(
		value.trim(),
	);

	if (!match?.groups) {
		return null;
	}

	const numerator = Number(match.groups.numerator);
	const denominator = Number(match.groups.denominator);

	if (!Number.isInteger(numerator) || !Number.isInteger(denominator)) {
		return null;
	}

	if (numerator < 1 || denominator < 1) {
		return null;
	}

	return {
		denominator,
		numerator,
		raw: `${String(numerator)}:${String(denominator)}`,
	};
}

/**
 * The custom `<tp-frame>` element displays content in a fixed-aspect-ratio frame.
 *
 * @summary Displays content in a fixed-aspect-ratio frame.
 * @tagname tp-frame
 * @attr {string} aspect-ratio = "16:9" - Width-to-height ratio in numerator:denominator notation. When absent, uses the CSS defaults of 16 and 9.
 * @remarks
 * Centers its children and clips overflowing content. Direct image and video
 * children fill the frame using object-fit: cover, preserving their proportions
 * while cropping when necessary. Unlike tp-iframe, this component does not
 * create a separate document or browsing context.
 *  @cssprop [--tp-frame-denominator=9] Positive unitless height term of the width-to-height aspect ratio; updated by the ratio attribute.
 * @cssprop [--tp-frame-numerator=16] Positive unitless width term of the width-to-height aspect ratio; updated by the ratio attribute.
 * @example
 * <tp-frame aspect-ratio="16:9" style="max-width: 24rem;">
 *   <img src="/docs/medias/logos/logo-tp.svg" alt="tp-components logo">
 * </tp-frame>
 */
export class TpFrame extends TpRenderable {
	protected static override readonly componentStyle: TpComponentStyle = {
		id: "tp-frame-styles",
		cssText: style,
	};

	/**
	 * Liste des attributs observés.
	 */
	public static get observedAttributes(): string[] {
		return ["aspect-ratio"];
	}

	/**
	 * Explicit valid aspect ratio in numerator:denominator notation.
	 *
	 * Returns an empty string when absent or invalid, leaving the CSS defaults active.
	 */
	public get aspectRatio(): string {
		const value = this.getAttribute("aspect-ratio") ?? "";
		return parseAspectRatio(value)?.raw ?? "";
	}

	public set aspectRatio(value: string) {
		if (value === "") {
			this.removeAttribute("aspect-ratio");
			return;
		}

		const parsed = parseAspectRatio(value);
		if (parsed === null) {
			throw new TypeError(
				'The "aspect-ratio" attribute must be a string like "16:9", "4:3" or "1:1".',
			);
		}

		this.setAttribute("aspect-ratio", parsed.raw);
	}

	/**
	 * Injecte les styles globaux puis applique les styles réactifs.
	 */
	protected connectedCallback(): void {
		super.connectedCallback();
		this.render();
	}

	/**
	 * Réagit aux changements des attributs observés.
	 */
	protected attributeChangedCallback(): void {
		this.render();
	}

	/**
	 */
	public disconnectedCallback(): void {
		super.connectedCallback();
	}

	/**
	 * Met à jour les variables CSS de l'instance à partir de `aspect-ratio`.
	 *
	 * Si l'attribut est absent ou invalide, les variables CSS inline sont retirées
	 * afin de laisser agir les valeurs par défaut définies dans la feuille CSS.
	 */
	protected override render(): void {
		const parsed = parseAspectRatio(this.getAttribute("aspect-ratio") ?? "");

		if (parsed === null) {
			this.style.removeProperty("--tp-frame-numerator");
			this.style.removeProperty("--tp-frame-denominator");
			return;
		}

		this.style.setProperty("--tp-frame-numerator", String(parsed.numerator));
		this.style.setProperty(
			"--tp-frame-denominator",
			String(parsed.denominator),
		);
	}
}

if (!customElements.get("tp-frame")) {
	customElements.define("tp-frame", TpFrame);
}
