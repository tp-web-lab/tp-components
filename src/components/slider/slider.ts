/**
 * @module components/slider
 * @summary Arranges content in a horizontally or vertically scrollable strip.
 */

// tp-docgen:dependencies:start
/**
 * @tp-dependency tp-base
 * @summary Shared base class for tp-* components.
 */
// tp-docgen:dependencies:end

import { type TpComponentStyle, TpRenderable } from "../base/base.js";
import style from "./slider.css?inline";

/**
 * The custom `<tp-slider>` element arranges content in a horizontally or vertically scrollable strip.
 *
 * Reactive attributes:
 * - `slider-height`
 * - `item-width`
 * - `gap`
 * - `scrollbar`
 * - `scrollbar-track-color`
 * - `scrollback-thumb-color`
 * @summary Arranges content in a horizontally or vertically scrollable strip.
 * @tagname tp-slider
 * @cssprop --tp-slider-scrollbar-size Thickness of the scrollbar.
 * @cssprop --tp-slider-scrollbar-track-color Background of the scrollbar track.
 * @cssprop --tp-slider-scrollbar-thumb-color Fill color of the scrollbar thumb.
 * @attr {"horizontal" | "vertical"} orientation = "horizontal" - Scrolling direction. Vertical sliders need a bounded slider-height.
 * @attr {string} gap = "1rem" - Gap between items, using --tp-slider-gap when absent.
 * @attr {string} item-width = "auto" - Preferred width of non-image items. By default, each item uses its own width or content-based size.
 * @attr {string} slider-height = "auto" - Height of the scrolling area. By default, follows the content height.
 * @attr {boolean} scrollbar = false - Shows the scrollbar when present and hides it when absent, regardless of the attribute's text value.
 * @attr {string} scrollbar-track-color = "transparent" - Scrollbar track color, using --tp-slider-scrollbar-track-color when absent.
 * @attr {string} scrollback-thumb-color = "var(--tp-neutral-fill-mid)" - Scrollbar thumb color, using --tp-slider-scrollbar-thumb-color when absent. Defaults to the theme's neutral scrollbar color.
 * @keyboard {Tab} Moves focus to the slider, then to its focusable children.
 * @keyboard {ArrowLeft / ArrowRight} Scrolls the focused slider left or right by 80% of its visible width.
 * @keyboard {ArrowUp / ArrowDown} Scrolls the focused vertical slider up or down by 80% of its visible height.
 * @keyboard {Home / End} Scrolls the focused slider to the start or end of its content, respecting text direction.
 *  @cssprop [--tp-slider-gap=1rem] Horizontal space between adjacent slider items.
 * @cssprop [--tp-slider-item-width=auto] Preferred width of each slider item; auto preserves its intrinsic width.
 * @cssprop [--tp-slider-native-scrollbar-size=0px] Measured native scrollbar thickness, written internally to reserve space without duplicating the browser gutter.
 * @example
 * <tp-box style="max-inline-size: 28rem">
 *   <tp-slider scrollbar="" item-width="10rem" gap="1rem" style="max-block-size: 8rem">
 *     <tp-box>First</tp-box><tp-box>Second</tp-box><tp-box>Third</tp-box><tp-box>Fourth</tp-box>
 *   </tp-slider>
 * </tp-box>
 */
export class TpSlider extends TpRenderable {
	protected static override readonly componentStyle: TpComponentStyle = {
		id: "tp-slider-styles",
		cssText: style,
	};

	private resizeObserver: ResizeObserver | null = null;
	private mutationObserver: MutationObserver | null = null;

	private readonly handleScroll = (): void => {
		this.updateOverflowState();
	};

	/** Scrolls only when the slider itself has focus, preserving child controls. */
	private readonly handleKeydown = (event: KeyboardEvent): void => {
		if (
			event.target !== this ||
			event.altKey ||
			event.ctrlKey ||
			event.metaKey ||
			event.shiftKey ||
			!this.overflowing
		)
			return;
		const vertical = this.orientation === "vertical";
		switch (event.key) {
			case "ArrowUp":
				if (!vertical) return;
				this.scrollPage(-1);
				break;
			case "ArrowDown":
				if (!vertical) return;
				this.scrollPage(1);
				break;
			case "ArrowLeft":
				if (vertical) return;
				this.scrollPage(-1);
				break;
			case "ArrowRight":
				if (vertical) return;
				this.scrollPage(1);
				break;
			case "Home":
				this.scrollToStart();
				break;
			case "End":
				this.scrollToEnd();
				break;
			default:
				return;
		}
		event.preventDefault();
	};
	/** Scrolls by four fifths of the visible width or height. */
	scrollPage(direction: 1 | -1): void {
		const vertical = this.orientation === "vertical";
		this.scrollToPosition(
			vertical
				? this.scrollTop + direction * this.clientHeight * 0.8
				: this.scrollLeft + direction * this.clientWidth * 0.8,
		);
	}
	/** Scrolls to the beginning of the slider. */
	scrollToStart(): void {
		this.scrollToPosition(0);
	}
	/** Scrolls to the end of the slider, respecting right-to-left layout. */
	scrollToEnd(): void {
		this.scrollToPosition(
			this.orientation === "horizontal" &&
				getComputedStyle(this).direction === "rtl"
				? -Infinity
				: Infinity,
		);
	}
	private scrollToPosition(position: number): void {
		if (!this.overflowing) return;
		const vertical = this.orientation === "vertical";
		const limit = vertical
			? this.scrollHeight - this.clientHeight
			: this.scrollWidth - this.clientWidth;
		const rtl = !vertical && getComputedStyle(this).direction === "rtl";
		// Immediate scrolling also respects reduced-motion preferences.
		const next = Math.max(
			rtl ? -limit : 0,
			Math.min(rtl ? 0 : limit, position),
		);
		if (vertical) this.scrollTop = next;
		else this.scrollLeft = next;
	}

	public static get observedAttributes(): string[] {
		return [
			"orientation",
			"slider-height",
			"item-width",
			"gap",
			"scrollbar",
			"scrollbar-track-color",
			"scrollback-thumb-color",
		];
	}

	public get orientation(): "horizontal" | "vertical" {
		return this.getAttribute("orientation") === "vertical"
			? "vertical"
			: "horizontal";
	}

	public set orientation(value: "horizontal" | "vertical") {
		this.setAttribute("orientation", value);
	}

	public get sliderHeight(): string {
		return this.getAttribute("slider-height") ?? "";
	}

	public set sliderHeight(value: string) {
		if (value === "") {
			this.removeAttribute("slider-height");
			return;
		}

		this.setAttribute("slider-height", value);
	}

	public get itemWidth(): string {
		return this.getAttribute("item-width") ?? "";
	}

	public set itemWidth(value: string) {
		if (value === "") {
			this.removeAttribute("item-width");
			return;
		}

		this.setAttribute("item-width", value);
	}

	public get gap(): string {
		return this.getAttribute("gap") ?? "";
	}

	public set gap(value: string) {
		if (value === "") {
			this.removeAttribute("gap");
			return;
		}

		this.setAttribute("gap", value);
	}

	public get scrollbar(): boolean {
		return this.hasAttribute("scrollbar");
	}

	public set scrollbar(value: boolean) {
		this.toggleAttribute("scrollbar", value);
	}

	public get scrollbarTrackColor(): string {
		return this.getAttribute("scrollbar-track-color") ?? "";
	}

	public set scrollbarTrackColor(value: string) {
		if (value === "") {
			this.removeAttribute("scrollbar-track-color");
			return;
		}

		this.setAttribute("scrollbar-track-color", value);
	}

	public get scrollbackThumbColor(): string {
		return this.getAttribute("scrollback-thumb-color") ?? "";
	}

	public set scrollbackThumbColor(value: string) {
		if (value === "") {
			this.removeAttribute("scrollback-thumb-color");
			return;
		}

		this.setAttribute("scrollback-thumb-color", value);
	}

	public get overflowing(): boolean {
		return this.orientation === "vertical"
			? this.scrollHeight > this.clientHeight
			: this.scrollWidth > this.clientWidth;
	}

	protected connectedCallback(): void {
		super.connectedCallback();
		this.render();
		this.updateOverflowState();
		this.observeLayout();
		if (!this.hasAttribute("tabindex")) this.tabIndex = 0;
		this.addEventListener("keydown", this.handleKeydown);
		this.addEventListener("scroll", this.handleScroll, { passive: true });
	}

	protected attributeChangedCallback(): void {
		this.render();
		this.updateOverflowState();
	}

	public disconnectedCallback(): void {
		this.removeEventListener("keydown", this.handleKeydown);
		this.resizeObserver?.disconnect();
		this.resizeObserver = null;
		this.mutationObserver?.disconnect();
		this.mutationObserver = null;
		this.removeEventListener("scroll", this.handleScroll);
	}

	private observeLayout(): void {
		if (typeof ResizeObserver !== "undefined") {
			this.resizeObserver = new ResizeObserver(() => {
				this.updateOverflowState();
			});
			this.resizeObserver.observe(this);
		}

		this.mutationObserver = new MutationObserver(() => {
			this.updateOverflowState();
		});

		this.mutationObserver.observe(this, {
			childList: true,
			subtree: false,
		});
	}

	protected override render(): void {
		if (this.sliderHeight === "") {
			this.style.removeProperty("block-size");
		} else {
			this.style.blockSize = this.sliderHeight;
		}

		if (this.itemWidth === "") {
			this.style.removeProperty("--tp-slider-item-width");
		} else {
			this.style.setProperty("--tp-slider-item-width", this.itemWidth);
		}

		if (this.gap === "") {
			this.style.removeProperty("--tp-slider-gap");
		} else {
			this.style.setProperty("--tp-slider-gap", this.gap);
		}

		if (this.scrollbarTrackColor === "") {
			this.style.removeProperty("--tp-slider-scrollbar-track-color");
		} else {
			this.style.setProperty(
				"--tp-slider-scrollbar-track-color",
				this.scrollbarTrackColor,
			);
		}

		if (this.scrollbackThumbColor === "") {
			this.style.removeProperty("--tp-slider-scrollbar-thumb-color");
		} else {
			this.style.setProperty(
				"--tp-slider-scrollbar-thumb-color",
				this.scrollbackThumbColor,
			);
		}
	}

	private updateOverflowState(): void {
		this.classList.toggle("overflowing", this.overflowing);
		// Reserve only the space that the native scrollbar does not occupy itself.
		// WebKit may use an overlay when scrollbar is enabled after initialization.
		const styles = getComputedStyle(this);
		const vertical = this.orientation === "vertical";
		const borders =
			(Number.parseFloat(
				vertical ? styles.borderLeftWidth : styles.borderTopWidth,
			) || 0) +
			(Number.parseFloat(
				vertical ? styles.borderRightWidth : styles.borderBottomWidth,
			) || 0);
		const nativeSize = Math.max(
			0,
			(vertical
				? this.offsetWidth - this.clientWidth
				: this.offsetHeight - this.clientHeight) - borders,
		);
		const value = `${nativeSize}px`;
		if (
			this.style.getPropertyValue("--tp-slider-native-scrollbar-size") !== value
		) {
			this.style.setProperty("--tp-slider-native-scrollbar-size", value);
		}
	}
}

if (!customElements.get("tp-slider")) {
	customElements.define("tp-slider", TpSlider);
}
