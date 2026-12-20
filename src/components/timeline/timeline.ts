/**
 * @module components/timeline
 * @summary Chronological events arranged around a timeline.
 */
// tp-docgen:dependencies:start
/**
 * @tp-dependency tp-base
 * @summary Shared base class for tp-* components.
 */
/**
 * @tp-dependency tp-button
 * @summary Button component that supports native button and link rendering.
 */
/**
 * @tp-dependency tp-callout
 * @summary Callout component for highlighted contextual content.
 */
/**
 * @tp-dependency tp-icon
 * @summary SVG icon component with inline, URL, and registry sources.
 */
/**
 * @tp-dependency tp-icon-button
 * @summary Accessible icon button component.
 */
/**
 * @tp-dependency tp-slider
 * @summary Arranges content in a horizontally or vertically scrollable strip.
 */
/**
 * @credit tp-utilities https://www.npmjs.com/package/@tp/tp-utilities
 * @summary Shared parsers, games and rendering utilities.
 */
/**
 * @credit DOMPurify https://github.com/cure53/DOMPurify
 * @summary HTML sanitization.
 */
// tp-docgen:dependencies:end

import { resolveComponentSourceUrl } from "../../utilities/source-url.js";
import { type TpComponentStyle, TpRenderable } from "../base/base.js";
import "../button/button.js";
import "../callout/callout.js";
import "../icon/icon.js";

import {
	importTimeline,
	renderTimelineMarkup,
	type TimelineSlide,
	timelineCoordinate,
	timelineEntries,
} from "./timeline-data.js";
import "../slider/slider.js";
import DOMPurify from "dompurify";
import style from "./timeline.css?inline";
import "../icon-button/icon-button.js";

function plain(value?: string): string {
	const el = document.createElement("template");
	el.innerHTML = DOMPurify.sanitize(value || "", { ALLOWED_TAGS: [] });
	return el.content.textContent || "";
}

/** Builds native timeline items while preserving their authored content. */
function timelineItems(source: Element): HTMLLIElement[] {
	const entries = timelineEntries(source);
	if (
		entries.some(
			(entry) =>
				!entry
					.get("time")
					?.some(
						(node) => node.textContent?.trim() || node instanceof Element,
					) ||
				!entry
					.get("title")
					?.some((node) => node.textContent?.trim() || node instanceof Element),
		)
	) {
		throw new Error("Each timeline event requires Time and Title entries.");
	}
	return entries.map((fields) => {
		const event = document.createElement("li");
		const time = document.createElement("div");
		time.className = "tp-timeline-time";
		time.append(...(fields.get("time") ?? []));
		const marker = document.createElement("div");
		marker.className = "tp-timeline-marker";
		marker.setAttribute("aria-hidden", "true");
		const icon = document.createElement("span");
		icon.className = "tp-timeline-icon";
		icon.append(...(fields.get("icon") ?? []));
		marker.append(icon);
		const body = document.createElement("div");
		body.className = "tp-timeline-body";
		const title = document.createElement("div");
		title.className = "tp-timeline-title";
		title.append(...(fields.get("title") ?? []));
		body.append(title);
		if (fields.has("content")) {
			const content = document.createElement("div");
			content.className = "tp-timeline-content";
			content.append(...(fields.get("content") ?? []));
			body.append(content);
			content.querySelector('slot[name="title"]')?.replaceWith(title);
		}
		event.append(time, marker, body);
		return event;
	});
}

/** Axis along which events are arranged. */
export type TpTimelineOrientation = "vertical" | "horizontal";

/**
 * The custom `<tp-timeline>` element arranges chronological events on a vertical or horizontal timeline.
 *
 * @summary Arranges chronological events on a vertical or horizontal timeline.
 * @tagname tp-timeline
 * @attr {boolean} interactive = false - Displays definition-list entries one at a time with a date navigator.
 * @attr {string} orientation = "horizontal" - Explicit axis. The player defaults to vertical when the viewport or component is 768 px wide or narrower.
 * @attr {string} src = "" - URL of TimelineJS JSON or CSV data, or HTML, AsciiDoc, LaTeX, Markdown or reStructuredText timeline entries.
 * @attr {string} value = "" - Inline TimelineJS JSON or CSV data.
 * @keyboard {ArrowUp / ArrowDown} Selects the previous or next date in a vertical player.
 * @keyboard {Home / End} Selects the first or last event on the date strip or the focused axis.
 * @accessibility Presents events as an ordered list in author order; decorative markers are hidden from assistive technology.
 * @keyboard {Tab} Focuses the horizontal event list and any interactive event content.
 * @keyboard {ArrowLeft / ArrowRight} Selects an adjacent event on the horizontal player axis or scrolls the focused static horizontal list.
 * @example
 * <tp-timeline>
 *   <dl>
 *     <dt>Time</dt><dd>09:00</dd>
 *     <dt>Icon</dt><dd><tp-icon name="home"></tp-icon></dd>
 *     <dt>Title</dt><dd>Welcome</dd>
 *     <dt>Content</dt><dd>Meet the team and explore the project.</dd>
 *   </dl>
 *   <dl>
 *     <dt>Time</dt><dd>10:00</dd>
 *     <dt>Title</dt><dd>Workshop</dd>
 *     <dt>Content</dt><dd>Build your first component together.</dd>
 *   </dl>
 *   <dl>
 *     <dt>Time</dt><dd>12:00</dd>
 *     <dt>Title</dt><dd>Closing session</dd>
 *   </dl>
 * </tp-timeline>
 */
export class TpTimeline extends TpRenderable {
	protected static override readonly componentStyle: TpComponentStyle = {
		id: "tp-timeline-styles",
		cssText: style,
	};

	/** Watches for event lists supplied after connection. */
	private readonly observer = new MutationObserver(() => this.render());

	/** Attributes whose changes affect the layout. */
	public static get observedAttributes(): string[] {
		return [
			...TpRenderable.observedAttributes,
			"orientation",
			"src",
			"value",
			"interactive",
		];
	}

	/** Returns the axis, falling back to horizontal for unknown values. */
	public get orientation(): TpTimelineOrientation {
		if (!this.hasAttribute("orientation") && (this.interactive || this.panel)) {
			const viewport = this.ownerDocument.documentElement.clientWidth;
			const width = Math.min(
				this.clientWidth || Infinity,
				viewport || Infinity,
			);
			return width <= 768 ? "vertical" : "horizontal";
		}
		return this.getAttribute("orientation") === "vertical"
			? "vertical"
			: "horizontal";
	}

	/** Changes the timeline axis without recreating event content. */
	public set orientation(value: TpTimelineOrientation) {
		this.setAttribute("orientation", value);
	}

	/** Installs shared styles and converts the author-provided event lists. */
	protected override connectedCallback(): void {
		super.connectedCallback();
		this.render();
		this.addEventListener("keydown", this.handleKeydown);
	}

	/** Stops watching detached content; connection resumes observation. */
	public disconnectedCallback(): void {
		this.request?.abort();
		this.dateResize?.disconnect();
		if (this.panel) this.sourceKey = "detached";
		this.observer.disconnect();
		this.removeEventListener("keydown", this.handleKeydown);
	}

	/** Scrolls only the focused horizontal list, leaving nested controls untouched. */
	private readonly handleKeydown = (event: KeyboardEvent): void => {
		const list = this.querySelector<HTMLOListElement>(":scope > ol");
		if (
			!list ||
			event.target !== list ||
			this.orientation !== "horizontal" ||
			event.altKey ||
			event.ctrlKey ||
			event.metaKey ||
			event.shiftKey
		)
			return;
		if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
		event.preventDefault();
		this.scrollPage(event.key === "ArrowRight" ? 1 : -1);
	};
	/** Scrolls the horizontal timeline by one keyboard step. */
	scrollPage(direction: 1 | -1): void {
		const list = this.querySelector<HTMLOListElement>(":scope > ol");
		if (list && this.orientation === "horizontal")
			list.scrollLeft += direction * Math.max(80, list.clientWidth * 0.8);
	}

	/** Reflects layout changes while retaining event nodes and their state. */
	protected attributeChangedCallback(): void {
		if (this.isConnected) this.render();
		this.updateOrientation();
	}

	/** Applies the effective orientation and makes horizontal overflow keyboard-scrollable. */
	private updateOrientation(): void {
		const orientation = this.orientation;
		this.dataset.orientation = orientation;
		const nav = this.panel?.querySelector(":scope > nav");
		const slider = nav?.querySelector("tp-slider");
		if (slider && slider.getAttribute("orientation") !== orientation) {
			slider.setAttribute("orientation", orientation);
			nav
				?.querySelector("[data-axis]")
				?.setAttribute("aria-orientation", orientation);
			const vertical = orientation === "vertical";
			const [previous, next] =
				nav?.querySelectorAll(":scope > tp-icon-button") ?? [];
			previous?.setAttribute("name", vertical ? "chevron-up" : "chevron-left");
			next?.setAttribute("name", vertical ? "chevron-down" : "chevron-right");
			this.alignDate();
		}
		const list = this.querySelector<HTMLOListElement>(":scope > ol");
		if (list) {
			if (orientation === "horizontal" && !this.panel && !this.interactive)
				list.tabIndex = 0;
			else list.removeAttribute("tabindex");
		}
	}

	private request?: AbortController;
	private dateResize?: ResizeObserver;
	private panel?: HTMLElement;
	private stage?: HTMLElement;
	private slides: TimelineSlide[] = [];
	private current = -1;
	private mediaBase = "";
	private sourceKey?: string;

	/** Zero-based selected slide, or -1 outside the data player. */
	get selectedIndex(): number {
		return this.current;
	}

	/** Inline TimelineJS JSON or CSV. */
	get value(): string {
		return this.getAttribute("value") ?? "";
	}
	set value(data: string) {
		this.setAttribute("value", data);
	}

	private get locale() {
		return this.closest("[lang]")?.getAttribute("lang") || "en";
	}
	/** Displays the authored events one at a time. */
	get interactive(): boolean {
		return this.hasAttribute("interactive");
	}
	set interactive(value: boolean) {
		this.toggleAttribute("interactive", value);
	}

	private syncPlayer(): boolean {
		const src = this.getAttribute("src");
		const input =
			this.getAttribute("value") ??
			this.querySelector(
				':scope > script:is([type="tp/timeline"],[type="tp/tp-timeline"],[type="application/json"])',
			)?.textContent;
		const list = this.querySelector<HTMLOListElement>(
			":scope > ol:not([data-imported])",
		);
		let native =
			this.interactive && !src && input == null && list?.children.length
				? list
				: undefined;
		const key = src
			? `url:${src}`
			: input != null
				? `data:${input}`
				: native
					? `list:${native.children.length}`
					: undefined;
		if (key === this.sourceKey && (!native || native === this.stage))
			return key !== undefined;
		this.sourceKey = key;
		this.request?.abort();
		this.dateResize?.disconnect();
		this.querySelector(":scope > ol[data-imported]")?.remove();
		if (this.stage?.localName === "ol") {
			this.stage.removeAttribute("data-stage");
			for (const item of this.stage.children) {
				const marker = item.querySelector(
					".tp-timeline-title > [data-title-marker]",
				);
				if (marker) {
					marker.removeAttribute("data-title-marker");
					item.querySelector(":scope > .tp-timeline-body")?.before(marker);
				}
				for (const name of [
					"data-frame",
					"data-slide",
					"inert",
					"aria-hidden",
					"data-direction",
				])
					item.removeAttribute(name);
			}
		}
		this.stage = undefined;
		this.panel?.remove();
		this.panel = undefined;
		this.current = -1;
		this.slides = [];
		this.toggleAttribute("data-timeline-player", key !== undefined);
		if (key === undefined) return false;
		const controller = new AbortController();
		this.request = controller;
		const panel = document.createElement("section");
		panel.dataset.timelinePanel = "";
		panel.setAttribute("data-tp-generated", "");
		this.panel = panel;
		this.append(panel);
		panel.textContent = "Loading…";
		const load = async () => {
			let source = input ?? "";
			let base = this.baseURI;

			if (src) {
				const url = resolveComponentSourceUrl(this, src);
				if (!["https:", "http:"].includes(url.protocol))
					throw Error("Invalid source URL");
				const response = await fetch(url.href, { signal: controller.signal });
				if (!response.ok) throw Error(`HTTP ${response.status}`);
				source = await response.text();
				if (controller.signal.aborted) return;
				base = response.url || url.href;
				const extension = url.pathname.split(".").pop()?.toLowerCase() ?? "";
				if (
					[
						"html",
						"htm",
						"adoc",
						"asciidoc",
						"tex",
						"latex",
						"md",
						"markdown",
						"rst",
						"rest",
					].includes(extension)
				) {
					const lists = await renderTimelineMarkup(
						source,
						new URL(base),
						extension,
					);
					if (controller.signal.aborted) return;
					native = document.createElement("ol");
					native.setAttribute("data-imported", "");
					native.setAttribute("aria-label", "Timeline events");
					for (const dl of lists) native.append(...timelineItems(dl));
					panel.before(native);
				}
			}
			if (controller.signal.aborted) return;
			this.mediaBase = base;
			const items = native ? Array.from(native.children) : [];
			this.slides = native
				? items.map((item) => {
						const time = item.querySelector(".tp-timeline-time");
						const label = time?.textContent?.trim() || "";
						const point = timelineCoordinate(
							time?.querySelector("time")?.dateTime || label,
						);
						return {
							label,
							point,
							text: {
								headline:
									item.querySelector(".tp-timeline-title")?.textContent || "",
							},
						};
					})
				: importTimeline(source, this.locale);
			panel.toggleAttribute(
				"data-media",
				this.slides.some((slide) => Boolean(slide.media?.url)),
			);
			panel.innerHTML =
				'<div data-stage aria-live="polite" aria-atomic="true"></div><nav><tp-icon-button name="chevron-left"></tp-icon-button><div data-track><div data-axis></div><tp-slider data-dates></tp-slider></div><tp-icon-button name="chevron-right"></tp-icon-button></nav>';
			panel.querySelector("nav")?.setAttribute("aria-label", "Chronology");
			const [prev, next] = panel.querySelectorAll("tp-icon-button");
			prev?.setAttribute("label", "Previous");
			next?.setAttribute("label", "Next");
			prev?.addEventListener("click", () => this.previousEvent());
			next?.addEventListener("click", () => this.nextEvent());
			const proportional = this.slides.every(
				(slide, i) =>
					slide.point !== undefined &&
					(i === 0 || slide.point >= (this.slides[i - 1]?.point ?? 0)),
			);
			const points = this.slides.map((slide, i) =>
				native && !proportional ? i : slide.point,
			);
			const first = points.find((p) => p !== undefined) ?? 0;
			const last = points.at(-1) ?? first;
			for (const [i, point] of points.entries()) {
				if (point === undefined) continue;
				const tick = document.createElement("span");
				tick.dataset.tick = String(i);
				tick.style.setProperty(
					"--tp-timeline-tick",
					`${last === first ? 50 : (100 * (point - first)) / (last - first)}%`,
				);
				panel.querySelector("[data-axis]")?.append(tick);
			}
			const axis = panel.querySelector<HTMLElement>("[data-axis]");
			if (axis?.childElementCount) this.enableCursor(axis);
			const stage = panel.querySelector<HTMLElement>("[data-stage]");
			this.stage = native ?? stage ?? undefined;
			if (native) {
				stage?.remove();
				native.setAttribute("data-stage", "");
				native.removeAttribute("tabindex");
			}
			const strip = panel.querySelector<HTMLElement>("[data-dates]");
			if (!strip) return;
			for (const [i, event] of this.slides.entries()) {
				const item = items[i];
				if (item) {
					const marker = item.querySelector(":scope > .tp-timeline-marker");
					const icon = marker?.firstElementChild;
					if (
						marker &&
						(icon?.childElementCount || icon?.textContent?.trim())
					) {
						marker.setAttribute("data-title-marker", "");
						item.querySelector(".tp-timeline-title")?.prepend(marker);
					}
					item.setAttribute("data-frame", "");
					item.setAttribute("inert", "");
					item.setAttribute("aria-hidden", "true");
				} else stage?.append(this.createSlide(event));
				const dateButton = document.createElement("tp-button");
				dateButton.size = "s";
				dateButton.textContent = event.label || "Overview";
				strip.append(dateButton);
				dateButton.variant = "brand";
				const button = dateButton.querySelector("button");
				if (!button) continue;
				button.setAttribute(
					"aria-label",
					`${button.textContent} · ${plain(event.text?.headline)}`,
				);
				button.addEventListener("click", () => this.selectEvent(i));
				button.addEventListener("keydown", (e) => {
					if (!this.selectWithKey(e, i)) return;
					strip
						.querySelector<HTMLButtonElement>('[aria-current="step"]')
						?.focus({ preventScroll: true });
				});
			}
			this.updateOrientation();
			this.selectEvent(0);
			if (typeof ResizeObserver !== "undefined") {
				this.dateResize = new ResizeObserver(() => {
					this.updateOrientation();
					this.alignDate();
				});
				this.dateResize.observe(this);
				this.dateResize.observe(this.ownerDocument.documentElement);
				this.dateResize.observe(strip);
				for (const button of strip.children) this.dateResize.observe(button);
			}
		};
		void load().catch((error) => {
			if (!controller.signal.aborted) {
				panel.setAttribute("role", "alert");
				panel.textContent = `Timeline unavailable · ${error}`;
			}
		});
		return true;
	}

	/** Keep every slide in the same grid cell to reserve the tallest intrinsic height. */
	private createSlide(slide: TimelineSlide): HTMLElement {
		const area = document.createElement("div");
		area.dataset.frame = "";
		area.setAttribute("aria-hidden", "true");
		area.setAttribute("inert", "");
		const media = slide.media;
		if (media?.url) {
			try {
				const url = new URL(media.url, this.mediaBase);
				if (["https:", "http:"].includes(url.protocol)) {
					const figure = document.createElement("figure");
					const img = document.createElement("img");
					img.alt = plain(media.alt || media.caption || slide.text?.headline);
					img.dataset.source = url.href;
					const caption = document.createElement("figcaption");
					caption.textContent = [plain(media.caption), plain(media.credit)]
						.filter(Boolean)
						.join(" · ");
					figure.append(img, caption);
					area.append(figure);
				}
			} catch {
				/* Malformed media must not block navigation. */
			}
		}
		const details = document.createElement("div");
		const title = document.createElement("strong");
		title.textContent = plain(slide.text?.headline);
		const body = document.createElement("div");
		body.innerHTML = DOMPurify.sanitize(slide.text?.text || "", {
			ALLOWED_TAGS: [
				"p",
				"br",
				"em",
				"strong",
				"b",
				"i",
				"sup",
				"sub",
				"blockquote",
				"a",
			],
			ALLOWED_ATTR: ["href"],
			ALLOW_DATA_ATTR: false,
		});
		details.append(title, body);
		area.append(details);
		return area;
	}

	private selectWithKey(event: KeyboardEvent, index: number): boolean {
		if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey)
			return false;
		const vertical = this.orientation === "vertical";
		const target = (
			{
				[vertical ? "ArrowUp" : "ArrowLeft"]: index - 1,
				[vertical ? "ArrowDown" : "ArrowRight"]: index + 1,
				Home: 0,
				End: this.slides.length - 1,
			} as Record<string, number>
		)[event.key];
		if (target === undefined) return false;
		event.preventDefault();
		event.stopPropagation();
		this.selectEvent(target);
		return true;
	}

	private enableCursor(axis: HTMLElement): void {
		axis.tabIndex = 0;
		axis.setAttribute("role", "slider");
		axis.setAttribute("aria-label", "Timeline event");
		axis.setAttribute("aria-valuemin", "1");
		axis.setAttribute("aria-valuemax", String(this.slides.length));
		axis.addEventListener("keydown", (event) =>
			this.selectWithKey(event, this.current),
		);

		const ticks = Array.from(
			axis.querySelectorAll<HTMLElement>("[data-tick]"),
			(tick) => ({
				index: Number(tick.dataset.tick),
				fraction:
					Number.parseFloat(tick.style.getPropertyValue("--tp-timeline-tick")) /
					100,
			}),
		);
		const selectNearest = (event: PointerEvent) => {
			const bounds = axis.getBoundingClientRect();
			const vertical = this.orientation === "vertical";
			const length = vertical ? bounds.height : bounds.width;
			if (!length) return;
			const fraction =
				(vertical ? event.clientY - bounds.top : event.clientX - bounds.left) /
				length;
			const nearest = ticks.reduce((best, tick) =>
				Math.abs(tick.fraction - fraction) < Math.abs(best.fraction - fraction)
					? tick
					: best,
			);
			if (nearest.index !== this.current) this.selectEvent(nearest.index);
		};
		axis.addEventListener("pointerdown", (event) => {
			if (!event.isPrimary || event.button !== 0) return;
			axis.focus({ preventScroll: true });
			axis.setPointerCapture(event.pointerId);
			axis.setAttribute("data-dragging", "");
			selectNearest(event);
		});
		axis.addEventListener("pointermove", (event) => {
			if (axis.hasPointerCapture(event.pointerId)) selectNearest(event);
		});
		axis.addEventListener("lostpointercapture", () =>
			axis.removeAttribute("data-dragging"),
		);
	}

	/** Selects a data slide by its chronological index. */
	selectEvent(index: number): void {
		const slide = this.slides[index];
		const stage = this.stage;
		const area = stage?.children[index];
		if (!slide || !area || !this.panel) return;
		const previous = this.current;
		if (previous === index) {
			this.alignDate();
			return;
		}
		const old = stage?.children[previous];
		old?.removeAttribute("data-slide");
		old?.removeAttribute("data-direction");
		old?.setAttribute("inert", "");
		old?.setAttribute("aria-hidden", "true");
		area.removeAttribute("inert");
		area.removeAttribute("aria-hidden");
		area.setAttribute("data-slide", "");
		const image = stage?.localName === "ol" ? null : area.querySelector("img");
		if (image?.dataset.source) {
			image.src = image.dataset.source;
			delete image.dataset.source;
		}
		area.setAttribute(
			"data-direction",
			previous < 0 ? "initial" : index > previous ? "forward" : "backward",
		);
		this.current = index;
		for (const tick of this.panel.querySelectorAll<HTMLElement>("[data-tick]"))
			tick.toggleAttribute("data-active", tick.dataset.tick === String(index));
		const axis = this.panel.querySelector<HTMLElement>("[data-axis]");
		const tick = axis?.querySelector<HTMLElement>("[data-active]");
		axis?.toggleAttribute("data-positioned", !!tick);
		if (axis?.hasAttribute("role")) {
			axis.setAttribute("aria-valuenow", String(index + 1));
			axis.setAttribute(
				"aria-valuetext",
				[slide.label, plain(slide.text?.headline)]
					.filter(Boolean)
					.join(" · ") || "Overview",
			);
		}
		if (tick)
			axis?.style.setProperty(
				"--tp-timeline-position",
				tick.style.getPropertyValue("--tp-timeline-tick"),
			);
		const strip = this.panel.querySelector<HTMLElement>("[data-dates]");
		for (const [i, button] of Array.from(
			strip?.querySelectorAll("button") ?? [],
		).entries()) {
			button.closest("tp-button")?.toggleAttribute("outlined", i !== index);
			button.tabIndex = i === index ? 0 : -1;
			if (i === index) {
				button.setAttribute("aria-current", "step");
			} else button.removeAttribute("aria-current");
		}
		this.alignDate();
		const [prev, next] = this.panel.querySelectorAll("tp-icon-button");
		prev?.toggleAttribute("disabled", index === 0);
		next?.toggleAttribute("disabled", index === this.slides.length - 1);
	}

	private alignDate(): void {
		const strip = this.panel?.querySelector<HTMLElement>("[data-dates]");
		const button = strip?.querySelector<HTMLElement>('[aria-current="step"]');
		const axis = this.panel?.querySelector<HTMLElement>("[data-axis]");
		const active = axis?.querySelector<HTMLElement>("[data-active]");
		if (!strip || !button || !axis) return;
		const fraction = active
			? Number.parseFloat(active.style.getPropertyValue("--tp-timeline-tick")) /
				100
			: 0.5;
		const axisBounds = axis.getBoundingClientRect();
		const vertical = strip.getAttribute("orientation") === "vertical";
		const start = vertical ? "top" : "left";
		const length = vertical ? "height" : "width";
		const marker = axisBounds[start] + axisBounds[length] * fraction;
		const bounds = button.getBoundingClientRect();
		let anchor = bounds[start] + bounds[length] / 2;
		if (fraction === 0 && button.parentElement === strip.firstElementChild)
			anchor = bounds[start];
		if (fraction === 1 && button.parentElement === strip.lastElementChild)
			anchor = bounds[start] + bounds[length];
		if (vertical) strip.scrollTop += anchor - marker;
		else strip.scrollLeft += anchor - marker;
	}

	/** Selects the preceding slide when available. */
	previousEvent(): void {
		this.selectEvent(this.current - 1);
	}
	/** Selects the following slide when available. */
	nextEvent(): void {
		this.selectEvent(this.current + 1);
	}

	/** Consumes complete event lists and retains invalid author content with a diagnostic. */
	protected override render(): void {
		this.observer.disconnect();

		for (const error of this.querySelectorAll(":scope > [data-timeline-error]"))
			error.remove();
		const sources = Array.from(this.children).filter(
			(child) => child.localName === "dl",
		);
		let list = this.querySelector<HTMLOListElement>(
			":scope > ol:not([data-imported])",
		);
		for (const source of sources) {
			let items: HTMLLIElement[];
			try {
				items = timelineItems(source);
			} catch (error) {
				const message = document.createElement("tp-callout");
				message.setAttribute("variant", "warning");
				message.setAttribute("data-timeline-error", "");
				message.textContent = String((error as Error).message);
				this.append(message);
				continue;
			}
			if (!list) {
				list = document.createElement("ol");
				list.setAttribute("role", "list");
				list.setAttribute("aria-label", "Timeline events");
				this.prepend(list);
			}
			list.append(...items);
			source.remove();
		}
		this.syncPlayer();
		this.updateOrientation();
		this.observer.observe(this, { childList: true });
	}
}

// Register only once when modules are shared by several viewers.
if (!customElements.get("tp-timeline"))
	customElements.define("tp-timeline", TpTimeline);

// Expose the concrete element type to DOM APIs and TypeScript consumers.
declare global {
	interface HTMLElementTagNameMap {
		"tp-timeline": TpTimeline;
	}
}
