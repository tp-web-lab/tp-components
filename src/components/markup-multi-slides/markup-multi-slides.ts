/**
 * @module components/markup-multi-slides
 * @summary presents multi-format pages as a responsive slide deck.
 */

// tp-docgen:dependencies:start
/**
 * @tp-dependency tp-control
 * @summary Selects which interface controllers appear in a compact toolbar.
 */
/**
 * @tp-dependency tp-icon-button
 * @summary Accessible icon button component.
 */
/**
 * @tp-dependency tp-markup-multi-pages
 * @summary Multi-page documentation with support for multiple markup languages.
 */
/**
 * @tp-dependency tp-menu
 * @summary Accessible menu component.
 */
/**
 * @tp-dependency tp-numberfield
 * @summary Numeric field with an optional native range slider.
 */
/**
 * @tp-dependency tp-slide-note
 * @summary Collapsible speaker notes with speech playback and presentation docking.
 */
/**
 * @tp-dependency tp-text-to-speech
 * @summary Reads textual component content aloud with the Web Speech API.
 */
/**
 * @credit tp-utilities https://www.npmjs.com/package/@tp/tp-utilities
 * @summary Shared parsers, games and rendering utilities.
 */
// tp-docgen:dependencies:end

import {
	isSlideStep,
	type SlideMove,
	SlideNavigation,
} from "@tp/tp-utilities/slides";
import "../control/control.js";
import "../icon-button/icon-button.js";
import type { TpComponentStyle } from "../base/base.js";
import { TpMarkupMultiPages } from "../markup-multi-pages/markup-multi-pages.js";
import "../numberfield/numberfield.js";
import "../menu/menu.js";
import "../slide-note/slide-note.js";
import { TpTextToSpeech } from "../text-to-speech/text-to-speech.js";
import style from "./markup-multi-slides.css?inline";
import { type SlideAutoMode, SlidePlayback } from "./slide-playback.js";

/**
 * The custom `<tp-markup-multi-slides>` element presents multi-format pages as a responsive slide deck.
 *
 * @summary Presents multi-format pages as a responsive slide deck.
 * @cssprop [--tp-markup-multi-slides-content-width=65em] Maximum inline size of the slide content area.
 * @cssprop [--tp-markup-multi-slides-content-padding=clamp(1em, 3vw, 3em)] Padding on the two inline edges of the slide content area.
 * @cssprop [--tp-markup-multi-slides-font-size=clamp(1rem, calc(0.65rem + 1.15vw), 2.5rem)] Base font size of the slide content, used to scale its text and em-based dimensions.
 * @cssprop [--tp-markup-multi-slides-title-size=2.488em] Font size of level-one headings in the slide content.
 * @cssprop [--tp-markup-multi-slides-image-height=13em] Maximum height of slide images at viewport widths above 650px.
 * @cssprop [--tp-markup-multi-slides-image-height-small=10em] Maximum height of slide images at viewport widths of 650px or less.
 * @cssprop [--tp-markup-multi-slides-svg-height=22em] Maximum height of SVG illustrations embedded in slide content by tp-include.
 * @attr {"" | "notes" | "timing"} auto = "" - Enables automatic playback controls. notes follows the current tp-text-to-speech[data-slide-notes] and its [trigger=clic] commands; timing advances each progressive step on a clock. Absent or invalid values keep manual navigation.
 * @attr {number} timing = 5000 - Positive integer milliseconds per progressive step in timing mode, also used when notes are absent or finished.
 * @tagname tp-markup-multi-slides
 * @example
 * <tp-markup-multi-slides repository="/docs/components/markup-multi-slides/docs" label="Mixed markup slides"></tp-markup-multi-slides>
 */
export class TpMarkupMultiSlides extends TpMarkupMultiPages {
	protected static override readonly componentStyle: TpComponentStyle = {
		id: "tp-markup-multi-slides-styles",
		cssText: style,
	};

	public static override get observedAttributes(): string[] {
		return [...TpMarkupMultiPages.observedAttributes, "auto", "timing"];
	}

	/** Configured playback mode; an empty value preserves manual navigation. */
	public get auto(): SlideAutoMode {
		const value = this.getAttribute("auto");
		return value === "notes" || value === "timing" ? value : "";
	}
	public set auto(value: SlideAutoMode) {
		if (value) this.setAttribute("auto", value);
		else this.removeAttribute("auto");
	}

	/** Milliseconds before revealing the next step or moving to the next slide. */
	public get timing(): number {
		const value = this.getAttribute("timing") ?? "";
		return /^\d+$/.test(value) &&
			Number(value) > 0 &&
			Number(value) <= 2_147_483_647
			? Number(value)
			: 5000;
	}
	public set timing(value: number) {
		this.setAttribute("timing", String(value));
	}

	/** Starts or resumes the configured automatic playback after user activation. */
	public playAuto(): void {
		this.syncAutomatic();
		this.playback.play();
	}
	/** Freezes the current voice or the remaining clock interval. */
	public pauseAuto(): void {
		this.playback.pause();
	}
	/** Cancels automatic playback while retaining the current slide and reveals. */
	public stopAuto(): void {
		this.automaticHash = null;
		this.playback.stop();
	}

	private readonly playback = new SlidePlayback(
		() => {
			this.automaticNavigation = true;
			try {
				const result = this.moveProgress(1);
				if (result === "slide")
					this.automaticHash =
						this.ownerDocument.defaultView?.location.hash ?? null;
				return result;
			} finally {
				this.automaticNavigation = false;
			}
		},
		() => this.syncAutoControls(),
		() => {
			this.slides.restart();
			this.showFragments(false);
			this.updateNavigationControls();
		},
	);
	private automaticNavigation = false;
	private automaticHash: string | null = null;
	private handleAutoRoute = (): void => {
		const hash = this.ownerDocument.defaultView?.location.hash;
		if (hash === this.automaticHash) {
			this.automaticHash = null;
			return;
		}
		this.stopAuto();
	};

	protected override attributeChangedCallback(name: string): void {
		super.attributeChangedCallback(name);
		if (name === "repository" && this.playback) this.stopAuto();
		if ((name === "auto" || name === "timing") && this.playback) {
			this.playback.configure(this.auto, this.timing);
			this.scheduleNavigationSync();
		}
	}

	private handleManualNavigation = (event: Event): void => {
		if (this.automaticNavigation) return;
		const target = event.target;
		if (
			!(target instanceof Element) ||
			target.closest(
				"tp-text-to-speech, [data-slide-notes-panel], [data-slide-auto-action], summary",
			)
		)
			return;
		if (
			target.closest(
				".tp-markup-multi-pages-content, .tp-markup-multi-pages-sidebar a, [data-slide-direction], .tp-markup-multi-slides-navigation tp-numberfield, [data-action=home], [data-action=code]",
			)
		)
			this.stopAuto();
	};

	/** Allocate a distinct datalist for each presentation in the same document. */
	private static nextTicksId = 0;
	/** Stable identifier retained across slide changes. */
	private readonly ticksId =
		`tp-slide-ticks-${++TpMarkupMultiSlides.nextTicksId}`;
	private navigationObserver: MutationObserver | null = null;
	private navigationSyncPending = false;
	private progressElements: HTMLElement[] = [];
	private readonly slides = new SlideNavigation();
	private progressPage = "";
	private revealOnLoad: string | null = null;
	private fragmentSteps: number[] = [];

	protected override connectedCallback(): void {
		const mode = new URL(this.ownerDocument.URL).searchParams.get("mode");
		if (mode === "manual") this.auto = "";
		else if (mode === "notes" || mode === "timing") this.auto = mode;
		super.connectedCallback();
		this.classList.add("tp-markup-multi-slides-host");
		this.ownerDocument.addEventListener("keydown", this.handleKeydown);
		this.addEventListener("click", this.handleProgressClick);
		this.addEventListener("contextmenu", this.handleProgressContextMenu);
		this.addEventListener("click", this.handleManualNavigation, true);
		this.addEventListener("input", this.handleManualNavigation, true);
		this.ownerDocument.defaultView?.addEventListener(
			"hashchange",
			this.handleAutoRoute,
		);
		this.observeNavigation();
		this.scheduleNavigationSync();
	}

	public override disconnectedCallback(): void {
		this.playback.dispose();
		this.ownerDocument.defaultView?.removeEventListener(
			"hashchange",
			this.handleAutoRoute,
		);
		this.removeEventListener("click", this.handleManualNavigation, true);
		this.removeEventListener("input", this.handleManualNavigation, true);
		this.navigationObserver?.disconnect();
		this.navigationObserver = null;
		this.ownerDocument.removeEventListener("keydown", this.handleKeydown);
		this.removeEventListener("click", this.handleProgressClick);
		this.removeEventListener("contextmenu", this.handleProgressContextMenu);
		super.disconnectedCallback();
	}

	private handleKeydown = (event: KeyboardEvent): void => {
		if (
			event.defaultPrevented ||
			!["ArrowLeft", "ArrowRight", "Enter", " ", "Backspace"].includes(
				event.key,
			) ||
			event.altKey ||
			event.ctrlKey ||
			event.metaKey ||
			event.shiftKey ||
			this.closest("[hidden]") !== null
		)
			return;

		const target = event.target;
		if (
			target instanceof Element &&
			target.closest(
				"input, textarea, select, button, a, tp-control, tp-menu, [contenteditable], tp-code-editor, [data-slide-notes-panel], [data-slide-notes]",
			) !== null
		)
			return;

		this.stopAuto();
		const handled =
			event.key === "ArrowLeft" || event.key === "Backspace"
				? this.rewindProgress()
				: this.advanceProgress();
		if (!handled) return;
		event.preventDefault();
	};

	private handleProgressClick = (event: MouseEvent): void => {
		const target = event.target;
		if (
			!(target instanceof Element) ||
			target.closest(".tp-markup-multi-pages-content") === null
		)
			return;
		if (
			target.closest(
				"a, button, input, textarea, select, summary, [contenteditable], tp-code-editor, [data-slide-notes-panel], [data-slide-notes]",
			) !== null
		)
			return;
		this.advanceProgress();
	};

	private handleProgressContextMenu = (event: MouseEvent): void => {
		const target = event.target;
		if (
			!(target instanceof Element) ||
			target.closest(".tp-markup-multi-pages-content") === null
		)
			return;
		if (
			target.closest(
				"a, button, input, textarea, select, summary, [contenteditable], tp-code-editor, [data-slide-notes-panel], [data-slide-notes]",
			) !== null
		)
			return;
		this.stopAuto();
		if (!this.rewindProgress()) return;
		event.preventDefault();
	};

	/** Reveals the next fragment or opens the next slide; returns whether navigation advanced. */
	public advanceProgress(): boolean {
		return this.moveProgress(1) !== "end";
	}

	/** Hides the last revealed fragment or opens the previous slide; returns whether navigation moved. */
	public rewindProgress(): boolean {
		return this.moveProgress(-1) !== "end";
	}

	private moveProgress(direction: -1 | 1): SlideMove["kind"] {
		const change = this.slides.move(direction);
		if (change.kind === "step") {
			this.showFragments(change.visible, change.step);
			this.updateNavigationControls();
		} else if (change.kind === "slide") {
			const destination = this.querySelectorAll<HTMLAnchorElement>(
				".tp-markup-multi-pages-sidebar a[href]",
			)[change.index];
			if (!destination) return "end";
			this.revealOnLoad = change.revealAll ? destination.href : null;
			destination.click();
		}
		return change.kind;
	}

	private showFragments(visible: boolean, step?: number): void {
		for (const element of this.progressElements) {
			if (step !== undefined && Number(element.dataset.slideStep) !== step)
				continue;
			element.toggleAttribute("data-slide-fragment-hidden", !visible);
			if (visible) element.removeAttribute("aria-hidden");
			else element.setAttribute("aria-hidden", "true");
		}
	}

	private observeNavigation(): void {
		this.navigationObserver?.disconnect();
		this.navigationObserver = new MutationObserver(() =>
			this.scheduleNavigationSync(),
		);
		this.navigationObserver.observe(this, {
			childList: true,
			subtree: true,
			attributes: true,
			attributeFilter: [
				"aria-current",
				"data-slide-step",
				"open",
				"data-tp-markdown-rendered",
				"data-tp-asciidoc-rendered",
				"data-tp-restructuredtext-rendered",
				"data-tp-latex-rendered",
				"data-tp-speech-ready",
			],
		});
	}

	private scheduleNavigationSync(): void {
		if (this.navigationSyncPending) return;
		this.navigationSyncPending = true;
		queueMicrotask(() => {
			this.navigationSyncPending = false;
			if (this.isConnected) this.syncNavigation();
		});
	}

	private syncNavigation(): void {
		this.syncModeMenu();
		for (const navigation of this.querySelectorAll(
			".tp-markup-multi-pages-page-nav",
		))
			navigation.remove();

		const links = Array.from(
			this.querySelectorAll<HTMLAnchorElement>(
				".tp-markup-multi-pages-sidebar a[href]",
			),
		);
		const index = links.findIndex(
			(link) => link.getAttribute("aria-current") === "page",
		);
		const existing = this.querySelector<HTMLElement>(
			".tp-markup-multi-slides-navigation",
		);

		const current = links[index];
		if (!current) {
			existing?.remove();
			return;
		}

		this.syncProgress(current.href, index, links.length);
		this.syncAutomatic();

		const signature = `${index}:${links.length}`;
		// Controllers create additional menus when readers enable tools.
		for (const menu of existing?.querySelectorAll("tp-control tp-dropdown") ??
			[]) {
			if (menu.getAttribute("placement") !== "top")
				menu.setAttribute("placement", "top");
		}
		if (existing?.dataset.signature === signature) return;
		if (existing) {
			this.syncSlideTicks(existing, links.length);
			const range = existing.querySelector("tp-numberfield");
			if (range) {
				range.max = String(links.length);
				range.value = String(index + 1);
			}
			existing.dataset.signature = signature;
			this.updateNavigationControls();
			return;
		}

		const navigation = document.createElement("nav");
		navigation.className = "tp-markup-multi-slides-navigation";
		navigation.dataset.signature = signature;
		navigation.setAttribute("aria-label", "Slide navigation");

		const range = document.createElement("tp-numberfield");
		range.range = true;
		range.dots = true;
		range.list = this.ticksId;
		range.min = "1";
		range.max = String(links.length);
		range.value = String(index + 1);
		range.setAttribute("aria-label", "Current slide");
		range.addEventListener("input", () => {
			this.querySelectorAll<HTMLAnchorElement>(
				".tp-markup-multi-pages-sidebar a[href]",
			)[Number(range.value) - 1]?.click();
		});

		const controls = document.createElement("span");
		controls.className = "tp-markup-multi-slides-controls";
		const controller = this.ownerDocument.createElement("tp-control");
		this.dataset.slideDeck = this.ticksId;
		controller.anchor = `[data-slide-deck="${this.ticksId}"]`;
		controls.append(
			this.createArrow("previous", "arrow-left", "Previous step or slide"),
			this.createCounter(),
			this.createArrow("next", "arrow-right", "Next step or slide"),
			controller,
		);

		navigation.append(range, controls);
		this.syncSlideTicks(navigation, links.length);
		this.querySelector(".tp-markup-multi-pages")?.append(navigation);
		this.updateNavigationControls();
		this.syncAutoControls();
	}

	/** Maintain one native tick mark per slide without recreating the slider. */
	private syncSlideTicks(navigation: HTMLElement, total: number): void {
		let ticks = navigation.querySelector("datalist");
		if (!ticks) {
			ticks = document.createElement("datalist");
			ticks.id = this.ticksId;
			navigation.append(ticks);
		}
		if (ticks.options.length === total) return;
		ticks.replaceChildren(
			...Array.from({ length: total }, (_, index) => {
				const option = document.createElement("option");
				option.value = String(index + 1);
				return option;
			}),
		);
	}

	// A standalone slide can play narrated fragments without a sidebar.
	private syncProgress(page = "", index = 0, count = 1): void {
		const elements = Array.from(
			this.querySelectorAll<HTMLElement>(
				".tp-markup-multi-pages-content [data-slide-step]",
			),
		).filter((element) => {
			const step = Number(element.dataset.slideStep);
			return (
				isSlideStep(step) &&
				element.closest("[data-slide-notes], .tp-beamer-player") === null
			);
		});
		const steps = elements.map((element) => Number(element.dataset.slideStep));
		const unchanged =
			index === this.slides.index &&
			count === this.slides.count &&
			page === this.progressPage &&
			elements.length === this.progressElements.length &&
			elements.every(
				(element, i) =>
					element === this.progressElements[i] &&
					steps[i] === this.fragmentSteps[i],
			);
		if (unchanged) return;

		if (this.progressPage !== page && this.revealOnLoad !== page)
			this.revealOnLoad = null;
		this.showFragments(true);
		this.progressPage = page;
		this.progressElements = elements;
		this.fragmentSteps = steps;
		const reveal = this.revealOnLoad === page;
		this.slides.load(index, count, steps, reveal);
		for (const element of elements) element.hidden = false;
		this.showFragments(reveal);
		this.updateNavigationControls();
	}

	private syncAutomatic(): void {
		this.playback.configure(this.auto, this.timing);
		const page = this.querySelector(
			".tp-markup-multi-pages-content > :first-child",
		);
		const reader = page?.querySelector(
			"tp-slide-note, tp-text-to-speech[data-slide-notes]",
		);
		const markup =
			page?.matches(
				"tp-markdown, tp-asciidoc, tp-restructuredtext, tp-latex",
			) ?? false;
		const ready =
			page !== null &&
			(!markup ||
				page.matches(
					"[data-tp-markdown-rendered], [data-tp-asciidoc-rendered], [data-tp-restructuredtext-rendered], [data-tp-latex-rendered]",
				));
		if (ready && this.progressPage === this.revealOnLoad)
			this.revealOnLoad = null;
		this.playback.sync(
			page,
			reader instanceof TpTextToSpeech ? reader : null,
			ready,
		);
		this.syncAutoControls();
	}

	private syncModeMenu(): void {
		const layout = this.querySelector(".tp-markup-multi-pages-root");
		if (!layout) return;
		let menu = layout.querySelector<HTMLElement>(
			":scope > [data-slide-mode-menu]",
		);
		if (!menu) {
			menu = this.ownerDocument.createElement("tp-menu");
			menu.setAttribute("data-slide-mode-menu", "");
			menu.className = "tp-markup-multi-slides-mode-menu";
			menu.setAttribute("orientation", "horizontal");
			menu.setAttribute("aria-label", "Presentation mode");
			menu.innerHTML =
				'<ul><li data-mode="manual">Manual</li><li data-mode="timing">Timing</li><li data-mode="notes">Narration</li><li data-action="toggle-note">Note</li></ul>';
			menu.addEventListener("tp-menu-item-select", (event) => {
				const item = (event as CustomEvent<{ item: HTMLElement }>).detail.item;
				if (item.dataset.action === "toggle-note") {
					this.toggleNote();
				} else if (item.dataset.mode === "manual") this.auto = "";
				else if (
					item.dataset.mode === "notes" ||
					item.dataset.mode === "timing"
				)
					this.auto = item.dataset.mode;
				const mode = item.dataset.mode;
				if (mode === "manual" || mode === "timing" || mode === "notes") {
					const url = new URL(this.ownerDocument.URL);
					url.searchParams.set("mode", mode);
					if (["http:", "https:", "file:"].includes(url.protocol))
						this.ownerDocument.defaultView?.history.replaceState(
							this.ownerDocument.defaultView.history.state,
							"",
							url,
						);
				}
				this.syncModeMenu();
			});
			layout.append(menu);
		}
		const selected = this.auto || "manual";
		for (const item of menu.querySelectorAll<HTMLElement>("[data-mode]")) {
			if (item.dataset.mode === selected) {
				if (item.getAttribute("aria-current") !== "true")
					item.setAttribute("aria-current", "true");
			} else if (item.hasAttribute("aria-current"))
				item.removeAttribute("aria-current");
		}
		const note = this.querySelector<HTMLElement>(
			".tp-markup-multi-pages-content tp-slide-note",
		);
		const item = menu.querySelector('[data-action="toggle-note"]');
		item?.setAttribute(
			"aria-expanded",
			String(note?.hasAttribute("open") ?? false),
		);
		item?.setAttribute("aria-disabled", String(!note));
		if (note) {
			if (!note.id) note.id = `${this.ticksId}-note`;
			item?.setAttribute("aria-controls", note.id);
		} else item?.removeAttribute("aria-controls");
	}

	private syncAutoControls(): void {
		const controls = this.querySelector(".tp-markup-multi-slides-controls");
		if (!controls) return;
		let buttons = controls.querySelector(".tp-markup-multi-slides-auto");
		if (!this.auto) {
			buttons?.remove();
			return;
		}
		if (!buttons) {
			buttons = this.ownerDocument.createElement("span");
			buttons.className = "tp-markup-multi-slides-auto";
			buttons.setAttribute("data-help-group", "Automatic playback");
			for (const action of ["play", "stop"] as const) {
				const button = this.ownerDocument.createElement("tp-icon-button");
				button.dataset.slideAutoAction = action;
				button.setAttribute("name", action === "play" ? "play" : "stop");
				button.setAttribute(
					"label",
					action === "play" ? "Play automatically" : "Stop automatic playback",
				);
				button.addEventListener("click", () => {
					if (action === "stop") this.stopAuto();
					else if (this.playback.state === "playing") this.pauseAuto();
					else this.playAuto();
				});
				buttons.append(button);
			}
			controls.prepend(buttons);
		}
		const play = buttons.querySelector('[data-slide-auto-action="play"]');
		const playing = this.playback.state === "playing";
		play?.setAttribute("name", playing ? "pause" : "play");
		play?.setAttribute(
			"label",
			playing ? "Pause automatic playback" : "Play automatically",
		);
		play?.setAttribute("aria-pressed", String(playing));
		buttons
			.querySelector('[data-slide-auto-action="stop"]')
			?.toggleAttribute("disabled", this.playback.state === "stopped");
		this.dataset.slidePlayback = this.playback.state;
	}

	private createArrow(
		direction: "previous" | "next",
		name: "arrow-left" | "arrow-right",
		label: string,
	): HTMLElement {
		const button = document.createElement("tp-icon-button");
		button.dataset.slideDirection = direction;
		button.setAttribute("name", name);
		button.setAttribute("label", label);
		button.setAttribute("color", "var(--tp-brand-text-colorful)");
		button.addEventListener("click", () => {
			if (direction === "previous") this.rewindProgress();
			else this.advanceProgress();
		});
		return button;
	}

	private updateNavigationControls(): void {
		const counter = this.querySelector(".tp-markup-multi-slides-counter");
		if (counter && counter.textContent !== this.slides.counter)
			counter.textContent = this.slides.counter;
		for (const direction of [-1, 1] as const) {
			const name = direction === -1 ? "previous" : "next";
			this.querySelector<HTMLElement>(
				`[data-slide-direction="${name}"]`,
			)?.toggleAttribute(
				"disabled",
				this.slides.preview(direction).kind === "end",
			);
		}
	}

	private createCounter(): HTMLElement {
		const counter = document.createElement("span");
		counter.className = "tp-markup-multi-slides-counter";
		counter.setAttribute("aria-live", "polite");
		counter.setAttribute("aria-atomic", "true");
		return counter;
	}

	/** Shows or hides the note for the current slide. */
	toggleNote(): void {
		this.querySelector(
			".tp-markup-multi-pages-content tp-slide-note",
		)?.toggleAttribute("open");
	}
}

if (!customElements.get("tp-markup-multi-slides")) {
	customElements.define("tp-markup-multi-slides", TpMarkupMultiSlides);
}

declare global {
	interface HTMLElementTagNameMap {
		"tp-markup-multi-slides": TpMarkupMultiSlides;
	}
}
