/** @module components/draft */

// tp-docgen:dependencies:start
/**
 * @tp-dependency tp-base
 * @summary Shared base class for tp-* components.
 */
// tp-docgen:dependencies:end

import { type TpComponentStyle, TpRenderable } from "../base/base.js";
import style from "./draft.css?inline";

const svgNS = "http://www.w3.org/2000/svg";

/**
 * The custom `<tp-draft>` element displays a framed text stamp on a transparent background.
 *
 * @summary Displays a framed text stamp on a transparent background.
 * @tagname tp-draft
 * @accessibility Uses the stamp text as the accessible label of the SVG.
 * @accessibilityresponsibility Choose a short label that conveys the document status and position the stamp clear of essential text.
 * @attr {string} for = "" - ID of the element to stamp at its center, with an optional leading hash. An empty value keeps the stamp inline.
 * @attr {boolean} pill = false - Rounds the ends of the stamp frame.
 * @attr {number} rotate = 0 - Clockwise rotation in degrees about the center of the stamp.
 * @attr {number} scale = 1 - Positive multiplier applied to the natural stamp dimensions.
 * @cssprop [--tp-draft-z-index=11000] Stacking order of the stamp within its stacking context.
 * @cssprop [--tp-draft-width=auto] Display width; use 100% to fill the available line.
 * @cssprop [--tp-draft-color=var(--tp-brand-text-colorful, currentColor)] Ink color for the label and default border.
 * @cssprop [--tp-draft-border-color=var(--tp-draft-color)] Color of the stamp outline.
 * @cssprop [--tp-draft-border-width=2px] Thickness of the inside border in SVG units.
 * @cssprop [--tp-draft-border-dasharray=none] SVG stroke dash pattern for the outline.
 * @see tp-save-image - Saves the stamp in SVG, PNG or WebP format.
 * @example
 * <tp-box>
 *   <tp-lorem-ipsum id="draft-preview" length="5" seed="42"></tp-lorem-ipsum>
 *   <tp-draft for="draft-preview" rotate="-8" style="--tp-draft-width: 100%">DRAFT</tp-draft>
 * </tp-box>
 */
export class TpDraft extends TpRenderable {
	protected static override readonly componentStyle: TpComponentStyle = {
		id: "tp-draft-styles",
		cssText: style,
	};
	public static get observedAttributes(): string[] {
		return ["for", "pill", "rotate", "scale"];
	}

	private readonly layer = document.createElement("span");
	private frameRequest = 0;
	private readonly source = document.createElement("span");
	private readonly svg = document.createElementNS(svgNS, "svg");
	private readonly group = document.createElementNS(svgNS, "g");
	private readonly frame = document.createElementNS(svgNS, "svg");
	private readonly border = document.createElementNS(svgNS, "rect");
	private readonly ink = document.createElementNS(svgNS, "text");
	private measurementObserver?: ResizeObserver;
	private readonly observer = new MutationObserver(() => this.render());

	public get htmlFor(): string {
		return this.getAttribute("for")?.trim() ?? "";
	}
	public set htmlFor(value: string) {
		this.setAttribute("for", value);
	}

	public get pill(): boolean {
		return this.getBooleanAttribute("pill");
	}
	public set pill(value: boolean) {
		this.setBooleanAttribute("pill", value);
	}

	public get rotate(): number {
		const value = Number(this.getAttribute("rotate"));
		return Number.isFinite(value) ? value : 0;
	}
	public set rotate(value: number) {
		this.setAttribute("rotate", String(value));
	}
	public get scale(): number {
		const value = Number(this.getAttribute("scale"));
		return Number.isFinite(value) && value > 0 ? value : 1;
	}
	public set scale(value: number) {
		this.setAttribute("scale", String(value));
	}

	constructor() {
		super();
		this.source.hidden = true;
		this.source.setAttribute("data-tp-draft-source", "");
		this.svg.setAttribute("data-tp-draft-generated", "");
		this.svg.setAttribute("role", "img");
		this.layer.setAttribute("data-tp-draft-generated", "");
		this.layer.append(this.svg);
		this.frame.setAttribute("overflow", "hidden");
		this.border.setAttribute("width", "100%");
		this.border.setAttribute("height", "100%");
		this.border.setAttribute("fill", "none");
		this.ink.setAttribute("font-family", "sans-serif");
		this.ink.setAttribute("font-size", "24");
		this.ink.setAttribute("font-weight", "bold");
		this.frame.append(this.border, this.ink);
		this.group.append(this.frame);
		this.svg.append(this.group);
	}

	protected override connectedCallback(): void {
		super.connectedCallback();
		this.render();
		this.trackAnchor();
	}
	protected disconnectedCallback(): void {
		this.measurementObserver?.disconnect();
		this.observer.disconnect();
		this.ownerDocument.defaultView?.cancelAnimationFrame(this.frameRequest);
	}
	protected attributeChangedCallback(name: string): void {
		if (!this.isConnected) return;
		if (name === "for") this.trackAnchor();
		else this.render();
	}

	// Track layout shifts as well as scrolling, including a target inserted after the stamp.
	private readonly trackAnchor = (): void => {
		const view = this.ownerDocument.defaultView;
		if (!view) return;
		view.cancelAnimationFrame(this.frameRequest);
		const id = this.htmlFor.replace(/^#/, "");
		if (!id) {
			this.layer.removeAttribute("style");
			this.layer.hidden = false;
			this.removeAttribute("data-tp-draft-anchored");
			return;
		}
		if (!this.hasAttribute("data-tp-draft-anchored"))
			this.setAttribute("data-tp-draft-anchored", "");
		const target = this.ownerDocument.getElementById(id);
		const bounds =
			target && !this.contains(target) ? target.getBoundingClientRect() : null;
		const hidden = !bounds || (!bounds.width && !bounds.height);
		if (this.layer.hidden !== hidden) this.layer.hidden = hidden;
		if (bounds && !hidden) {
			const origin = this.getBoundingClientRect();
			// The positioned host is a one-pixel reference box, also inside scaled containers.
			const sx = origin.width || 1;
			const sy = origin.height || 1;
			const left = (bounds.left + bounds.width / 2 - origin.left) / sx;
			const top = (bounds.top + bounds.height / 2 - origin.top) / sy;
			const width = bounds.width / sx;
			const geometry = `left:${left}px;top:${top}px;width:${width}px`;
			if (this.layer.getAttribute("style") !== geometry)
				this.layer.setAttribute("style", geometry);
		}
		this.frameRequest = view.requestAnimationFrame(this.trackAnchor);
	};

	protected override render(): void {
		this.observer.disconnect();
		if (
			this.childNodes.length !== 2 ||
			this.firstChild !== this.source ||
			this.lastChild !== this.layer
		) {
			const nodes: Node[] = [];
			for (const node of this.childNodes) {
				if (node === this.source) nodes.push(...this.source.childNodes);
				else if (node !== this.layer) nodes.push(node);
			}
			this.source.replaceChildren(...nodes);
			this.replaceChildren(this.source, this.layer);
		}
		this.observer.observe(this, { childList: true });
		this.observer.observe(this.source, {
			childList: true,
			characterData: true,
			subtree: true,
		});
		const label = (this.source.textContent ?? "").trim().replace(/\s+/gu, " ");
		this.svg.setAttribute("aria-label", label);
		this.ink.textContent = label;
		this.ink.removeAttribute("x");
		this.ink.removeAttribute("y");
		const measured = this.ink.getBBox?.();
		const box =
			measured && measured.width > 0 && measured.height > 0
				? measured
				: undefined;
		if (box || !label) {
			this.measurementObserver?.disconnect();
		} else if (typeof ResizeObserver !== "undefined" && this.ink.getBBox) {
			// A hidden viewer reports empty glyph bounds until its preview is displayed.
			this.measurementObserver ??= new ResizeObserver(() => {
				if (this.isConnected && this.ink.getBBox().height > 0) this.render();
			});
			this.measurementObserver.observe(this.svg);
		}
		const width = (box?.width || label.length * 16) + 20;
		const height = (box?.height || 28) + 12;
		this.ink.setAttribute("x", String(10 - (box?.x ?? 0)));
		this.ink.setAttribute("y", String(6 - (box?.y ?? -22)));
		if (this.pill) {
			const radius = Math.min(width, height) / 2;
			this.border.setAttribute("rx", String(radius));
			// Keep only the inner half of the stroke around the entire capsule.
			this.border.setAttribute(
				"clip-path",
				`inset(0 round ${radius}px) fill-box`,
			);
		} else {
			this.border.removeAttribute("rx");
			this.border.removeAttribute("clip-path");
		}
		this.frame.setAttribute("width", String(width));
		this.frame.setAttribute("height", String(height));
		this.frame.setAttribute("x", String(-width / 2));
		this.frame.setAttribute("y", String(-height / 2));
		const angle = this.rotate % 360;
		const radians = (angle * Math.PI) / 180;
		const w =
			width * Math.abs(Math.cos(radians)) +
			height * Math.abs(Math.sin(radians));
		const h =
			width * Math.abs(Math.sin(radians)) +
			height * Math.abs(Math.cos(radians));
		this.group.setAttribute("transform", `rotate(${angle})`);
		this.svg.setAttribute("viewBox", `${-w / 2} ${-h / 2} ${w} ${h}`);
		this.svg.setAttribute("width", String(w * this.scale));
		this.svg.setAttribute("height", String(h * this.scale));
	}

	/** @summary Returns a standalone transparent SVG with the displayed dimensions and resolved ink and border colors. */
	public exportSvg(): string {
		this.render();
		const clone = this.svg.cloneNode(true) as SVGSVGElement;
		clone.removeAttribute("data-tp-draft-generated");
		const bounds = this.svg.getBoundingClientRect();
		if (bounds.width && bounds.height) {
			clone.setAttribute("width", String(bounds.width));
			clone.setAttribute("height", String(bounds.height));
		}
		const rect = clone.querySelector("rect");
		const text = clone.querySelector("text");
		const outline = getComputedStyle(this.border);
		for (const property of ["stroke", "stroke-width", "stroke-dasharray"]) {
			const value = outline.getPropertyValue(property);
			if (value) rect?.setAttribute(property, value);
		}
		text?.setAttribute(
			"fill",
			getComputedStyle(this.ink).fill || "currentColor",
		);
		return new XMLSerializer().serializeToString(clone);
	}
}
if (!customElements.get("tp-draft")) customElements.define("tp-draft", TpDraft);
declare global {
	interface HTMLElementTagNameMap {
		"tp-draft": TpDraft;
	}
}
