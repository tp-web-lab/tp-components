/**
 * @module components/divider
 * @summary Visual separator for menus, dropdowns, toolbars, and layouts.
 */

// tp-docgen:dependencies:start
/**
 * @tp-dependency tp-base
 * @summary Shared base class for tp-* components.
 */
// tp-docgen:dependencies:end

import { type TpComponentStyle, TpRenderable } from "../base/base.js";
import style from "./divider.css?inline";

export type TpDividerOrientation = "horizontal" | "vertical";

function isTpDividerOrientation(value: string): value is TpDividerOrientation {
	return value === "horizontal" || value === "vertical";
}

/**
 * The custom `<tp-divider>` element provides a visual separator.
 *
 * @summary Provides a visual separator.
 * @tagname tp-divider
 * @attr {string} orientation = "horizontal" - Divider orientation (`horizontal` or `vertical`).
 * @cssprop --tp-divider-color Divider line color.
 * @cssprop --tp-divider-thickness Divider line thickness.
 * @cssprop --tp-divider-margin-block Block margin around the divider.
 * @cssprop --tp-divider-margin-inline Inline margin around the divider.
 * @example
 * <tp-box>
 *       <p>Primary content group.</p>
 *       <tp-divider></tp-divider>
 *       <p>Secondary content group.</p>
 *     </tp-box>
 */
export class TpDivider extends TpRenderable {
	protected static override readonly componentStyle: TpComponentStyle = {
		id: "tp-divider-styles",
		cssText: style,
	};

	public static get observedAttributes(): string[] {
		return ["orientation"];
	}

	/**
	 * Returns the divider orientation.
	 *
	 * @summary Returns the configured orientation.
	 */
	public get orientation(): TpDividerOrientation {
		const value = this.getAttribute("orientation") ?? "horizontal";
		return isTpDividerOrientation(value) ? value : "horizontal";
	}

	/**
	 * Updates the divider orientation.
	 *
	 * @summary Sets the configured orientation.
	 * @param value Divider orientation.
	 */
	public set orientation(value: TpDividerOrientation) {
		this.setAttribute("orientation", value);
	}

	protected connectedCallback(): void {
		super.connectedCallback();
		this.render();
	}

	protected attributeChangedCallback(): void {
		if (!this.isConnected) {
			return;
		}

		this.render();
	}

	protected override render(): void {
		const orientation = this.orientation;

		if (this.getAttribute("orientation") !== orientation) {
			this.setAttribute("orientation", orientation);
		}

		this.setAttribute("role", "separator");
		this.setAttribute("aria-orientation", orientation);
	}
}

if (!customElements.get("tp-divider")) {
	customElements.define("tp-divider", TpDivider);
}

declare global {
	interface HTMLElementTagNameMap {
		"tp-divider": TpDivider;
	}
}
