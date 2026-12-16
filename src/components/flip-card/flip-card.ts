/**
 * @module components/flip-card
 * @summary Card with a cyclic sequence of faces.
 */

// tp-docgen:dependencies:start
/**
 * @tp-dependency tp-base
 * @summary Shared base class for tp-* components.
 */
/**
 * @tp-dependency tp-icon-button
 * @summary Accessible icon button component.
 */
/**
 * @tp-dependency tp-numberfield
 * @summary Numeric field with an optional native range slider.
 */
// tp-docgen:dependencies:end

import { TpNumberfield } from "../numberfield/numberfield.js";
import style from "./flip-card.css?inline";
import "../icon-button/icon-button.js";
import { type TpComponentStyle, TpRenderable } from "../base/base.js";

type FlipCardSide = "recto" | "verso";
type FlipCardBlockPosition = "top" | "bottom" | "none";
type FlipCardInlinePosition = "start" | "center" | "end" | "none";

const FLIP_CARD_SIDES: FlipCardSide[] = ["recto", "verso"];

/**
 * The custom `<tp-flip-card>` element displays a card that cycles through its faces in order.
 *
 * @summary Displays a card that cycles through its faces in order.
 * @tagname tp-flip-card
 * @attr {boolean} disabled = false - Prevents the card from being flipped.
 * @attr {boolean} fit-content = false - Adapts the card dimensions to the verso of a definition list or the largest item of an ordered or unordered list.
 * @attr {boolean} flipped = false - Starts on the second face when present.
 * @attr {string} button-position = "bottom end" - Position of the flip button or slider, or none to hide it.
 *
 * @cssprop --tp-flip-card-aspect-ratio Card aspect ratio.
 * @cssprop --tp-flip-card-background Card face background.
 * @cssprop --tp-flip-card-border-color Card border color.
 * @cssprop --tp-flip-card-border-radius Card border radius.
 * @cssprop --tp-flip-card-button-offset Distance between the button and the card edge.
 * @cssprop --tp-flip-card-padding Card face padding.
 * @cssprop --tp-flip-card-width Card width.
 * @event tp-flip-card-change Emitted on each flip. The flipped flag is true away from the first face.
 * @eventdetail tp-flip-card-change { flipped: boolean }
 * @example
 * <tp-flip-card>
 * <dl>
 *   <dt>recto</dt><dd><p>This is the content <strong>recto...</strong></p></dd>
 *   <dt>verso</dt><dd><p>...and here is the content <strong>verso.</strong></p></dd>
 * </dl>
 * </tp-flip-card>
 */
export class TpFlipCard extends TpRenderable {
	protected static override readonly componentStyle: TpComponentStyle = {
		id: "tp-flip-card-styles",
		cssText: style,
	};

	public static get observedAttributes(): string[] {
		return [
			...TpRenderable.observedAttributes,
			"disabled",
			"flipped",
			"button-position",
		];
	}

	private faces: HTMLElement[] = [];
	private index = 0;

	public get disabled(): boolean {
		return this.hasAttribute("disabled");
	}

	public set disabled(value: boolean) {
		this.toggleAttribute("disabled", value);
	}

	public get flipped(): boolean {
		return this.hasAttribute("flipped");
	}

	public set flipped(value: boolean) {
		this.toggleAttribute("flipped", value);
	}

	public get buttonPosition(): string {
		return this.getAttribute("button-position") ?? "bottom end";
	}

	public set buttonPosition(value: string) {
		this.setAttribute("button-position", value);
	}

	protected override connectedCallback(): void {
		super.connectedCallback();
		this.classList.add("tp-flip-card");

		if (this.dataset.tpFlipCardRendered !== "true") {
			this.render();
		}

		this.syncState();
	}

	public attributeChangedCallback(): void {
		if (this.isConnected && this.dataset.tpFlipCardRendered === "true") {
			this.syncState();
		}
	}

	/** Advances one face and returns whether the card is away from the first face. */
	public flip(): boolean {
		if (this.faces.length > 1)
			this.showFace(((this.index + 1) % this.faces.length) + 1);
		return this.flipped;
	}

	/** Turns the card to a one-based face number. Ignores unavailable faces. */
	public showFace(number: number): void {
		const next = number - 1;
		if (
			this.disabled ||
			!Number.isInteger(number) ||
			!this.faces[next] ||
			next === this.index
		)
			return;

		// Select the requested face before reflecting flipped, even for direct jumps.
		this.syncState(next);
		this.flipped = next !== 0;
		this.dispatchEvent(
			new CustomEvent("tp-flip-card-change", {
				bubbles: true,
				detail: { flipped: this.flipped },
			}),
		);
	}

	private readFaces(list: Element | null): Node[][] | null {
		if (!list) {
			this.renderError(
				"tp-flip-card requires a definition list or an ordered or unordered list",
			);
			return null;
		}
		if (list.tagName !== "DL") {
			const items = Array.from(list.querySelectorAll(":scope > li"), (item) =>
				Array.from(item.childNodes),
			);
			if (items.length) return items;
			this.renderError("tp-flip-card requires at least one list item");
			return null;
		}

		const content = new Map<FlipCardSide, Node[]>();
		let currentSide: FlipCardSide | null = null;

		for (const child of Array.from(list.children)) {
			if (child.tagName === "DT") {
				const key = child.textContent?.trim().toLowerCase() ?? "";
				currentSide = FLIP_CARD_SIDES.includes(key as FlipCardSide)
					? (key as FlipCardSide)
					: null;
			} else if (child.tagName === "DD" && currentSide) {
				const nodes = content.get(currentSide) ?? [];
				nodes.push(...Array.from(child.childNodes));
				content.set(currentSide, nodes);
			}
		}

		if (!content.has("recto") || !content.has("verso")) {
			this.renderError("tp-flip-card requires recto and verso content");
			return null;
		}
		return FLIP_CARD_SIDES.map((side) => content.get(side) ?? []);
	}

	protected override render(): void {
		const list = this.querySelector(":scope > dl, :scope > ol, :scope > ul");
		const content = this.readFaces(list);
		if (!content) return;
		const scene = document.createElement("div");
		scene.className = "tp-flip-card-scene";
		scene.addEventListener("click", () => {
			if (this.normalizedButtonPosition()[0] === "none") this.flip();
		});
		scene.addEventListener("keydown", (event) => {
			if (
				this.normalizedButtonPosition()[0] === "none" &&
				event.target === scene &&
				(event.key === "Enter" || event.key === " ")
			) {
				event.preventDefault();
				this.flip();
			}
		});
		// An editor owns these list nodes and needs their identities for text selections.
		const editableList =
			list instanceof HTMLOListElement &&
			list.classList.contains("tp-flip-card-inner")
				? list
				: null;
		const inner = editableList ?? document.createElement("div");
		inner.classList.add("tp-flip-card-inner");

		const pair = content.length === 2;
		// Size list cards with the actual faces so interactive content is never cloned.
		const series = list?.tagName !== "DL";
		scene.classList.toggle("tp-flip-card-series", series);
		this.faces = content.map((nodes, index) => {
			const face =
				editableList?.querySelectorAll<HTMLElement>(":scope > li")[index] ??
				document.createElement("div");
			const side = pair ? FLIP_CARD_SIDES[index] : String(index + 1);
			face.className = "tp-flip-card-face";
			if (pair) face.classList.add(`tp-flip-card-${side}`);
			face.dataset.side = side;
			if (!editableList) {
				face.append(...nodes);
				inner.append(face);
			}
			return face;
		});

		scene.append(inner);
		if (!series && content[1]) {
			const sizer = document.createElement("div");
			sizer.className = "tp-flip-card-sizer";
			sizer.setAttribute("aria-hidden", "true");
			sizer.append(...content[1].map((node) => node.cloneNode(true)));
			this.replaceChildren(sizer, scene);
		} else {
			this.replaceChildren(scene);
		}
		if (pair) {
			const button = document.createElement("tp-icon-button");
			button.className = "tp-flip-card-button";
			button.setAttribute("type", "button");
			button.setAttribute("name", "card-flip");
			button.setAttribute("size", "m");
			button.addEventListener("click", () => this.flip());
			this.append(button);
		} else if (content.length > 2) {
			const slider = document.createElement("tp-numberfield");
			slider.className = "tp-flip-card-button";
			slider.range = true;
			slider.lite = true;
			slider.dots = true;
			slider.min = "1";
			slider.max = String(content.length);
			slider.step = "1";
			slider.value = "1";
			slider.setAttribute("aria-label", "Face");
			const select = () => this.showFace(Number(slider.value));
			slider.addEventListener("input", select);
			slider.addEventListener("change", select);
			this.append(slider);
		}
		this.dataset.tpFlipCardRendered = "true";
	}

	private syncState(next = this.flipped ? this.index || 1 : 0): void {
		const count = this.faces.length;
		if (count < 2) return;
		const scene = this.querySelector<HTMLElement>(
			":scope > .tp-flip-card-scene",
		);
		const inner = scene?.querySelector<HTMLElement>(
			":scope > .tp-flip-card-inner",
		);
		const button = this.querySelector<HTMLElement>(
			":scope > .tp-flip-card-button",
		);
		if (!inner || !scene || !button) return;
		// Turn on every step, including the wrap from an odd number of faces.
		if (next !== this.index) inner.toggleAttribute("data-turned");
		const turned = inner.hasAttribute("data-turned");
		for (const [i, face] of this.faces.entries()) {
			const active = i === next;
			if (next !== this.index || !face.hasAttribute("aria-hidden")) {
				face.toggleAttribute(
					"data-inactive",
					count > 2 && !active && i !== this.index,
				);
				face.toggleAttribute("data-back", active ? turned : !turned);
			}
			face.tabIndex = active ? 0 : -1;
			face.inert = !active;
			face.setAttribute("aria-hidden", String(!active));
		}
		this.index = next;
		const [block, inline] = this.normalizedButtonPosition();
		const buttonHidden = block === "none";
		const label =
			count > 2
				? `Show face ${((next + 1) % count) + 1} of ${count}`
				: next !== 0
					? "Show recto"
					: "Show verso";
		button.dataset.block = block;
		button.dataset.inline = inline;
		button.hidden = buttonHidden;
		if (button instanceof TpNumberfield) {
			button.value = String(next + 1);
		} else {
			button.setAttribute("label", label);
			button.setAttribute("aria-pressed", String(next !== 0));
		}
		button.toggleAttribute("disabled", this.disabled);
		if (buttonHidden) scene.setAttribute("role", "button");
		else scene.removeAttribute("role");
		scene.tabIndex = buttonHidden && !this.disabled ? 0 : -1;
		scene.setAttribute("aria-disabled", String(this.disabled));
		scene.setAttribute("aria-label", label);
	}

	private normalizedButtonPosition(): [
		FlipCardBlockPosition,
		FlipCardInlinePosition,
	] {
		const tokens = this.buttonPosition.trim().toLowerCase().split(/\s+/);
		if (tokens.includes("none")) return ["none", "none"];
		const block =
			tokens.find(
				(token): token is FlipCardBlockPosition =>
					token === "top" || token === "bottom",
			) ?? "bottom";
		const inline =
			tokens.find(
				(token): token is FlipCardInlinePosition =>
					token === "start" || token === "center" || token === "end",
			) ?? "end";
		return [block, inline];
	}

	private renderError(message: string): void {
		const error = document.createElement("div");
		error.className = "tp-flip-card-error";
		error.textContent = `Error: ${message}`;
		this.replaceChildren(error);
	}
}

if (!customElements.get("tp-flip-card")) {
	customElements.define("tp-flip-card", TpFlipCard);
}
