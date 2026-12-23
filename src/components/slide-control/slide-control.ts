/**
 * @module components/slide-control
 * @summary Presentation mode selector and speaker note controls.
 */

// tp-docgen:dependencies:start
/**
 * @tp-dependency tp-base
 * @summary Shared base class for tp-* components.
 */
/**
 * @tp-dependency tp-dropdown
 * @summary Dropdown menu component.
 */
/**
 * @tp-dependency tp-icon-button
 * @summary Accessible icon button component.
 */
/**
 * @tp-dependency tp-slide-note
 * @summary Collapsible speaker notes with speech playback and presentation docking.
 */
// tp-docgen:dependencies:end

import { type TpComponentStyle, TpRenderable } from "../base/base.js";
import type { TpDropdown } from "../dropdown/dropdown.js";
import "../dropdown/dropdown.js";
import "../icon-button/icon-button.js";
import "../slide-note/slide-note.js";
import type { TpMarkupMultiSlides } from "../markup-multi-slides/markup-multi-slides.js";
import {
	SlidePlayback,
	type SlidePlaybackState,
} from "../markup-multi-slides/slide-playback.js";
import style from "./slide-control.css?inline";

type Mode = "manual" | "timing" | "notes";

/**
 * The custom `<tp-slide-control>` element selects a presentation mode and toggles the current slide note.
 *
 * @tagname tp-slide-control
 * @summary Selects a presentation mode and toggles the current slide note.
 * @attr {"manual" | "timing" | "notes"} value = "manual" - Selected mode. Narration uses notes.
 * @attr {number} timing = 5000 - Milliseconds per step in a Beamer presentation.
 * @cssprop [--tp-slide-control-note-width=32rem] Maximum width of the Beamer note panel.
 * @event tp-slide-control-change Emitted when a mode is selected.
 * @eventdetail tp-slide-control-change { value: "manual" | "timing" | "notes" }
 * @accessibility The trigger opens a keyboard accessible menu with the current mode marked.
 * @accessibilityresponsibility Provide equivalent text for narrated content.
 * @keyboard {Enter / Space} Opens the menu or selects a command.
 * @keyboard {ArrowDown / ArrowUp} Moves between commands.
 * @keyboard {Escape} Closes the menu.
 * @example
 * <tp-slide-control value="timing"></tp-slide-control>
 */
export class TpSlideControl extends TpRenderable {
	protected static override readonly componentStyle: TpComponentStyle = {
		id: "tp-slide-control-styles",
		cssText: style,
	};
	private static serial = 0;
	private readonly uid = `tp-slide-control-${++TpSlideControl.serial}`;
	private readonly menu = this.ownerDocument.createElement(
		"tp-dropdown",
	) as TpDropdown;
	private readonly trigger = this.ownerDocument.createElement("tp-icon-button");
	private readonly playButton =
		this.ownerDocument.createElement("tp-icon-button");
	private readonly stopButton =
		this.ownerDocument.createElement("tp-icon-button");
	private note: HTMLElementTagNameMap["tp-slide-note"] | null = null;
	private slidePanel:
		| HTMLDetailsElement
		| HTMLElementTagNameMap["tp-slide-note"]
		| null = null;
	private frame: HTMLElement | null = null;
	private activeNotes: HTMLElement[] = [];
	private upcoming?: () => HTMLElement[];
	private prepared: {
		notes: HTMLElement[];
		reader: HTMLElementTagNameMap["tp-slide-note"];
	} | null = null;
	private advancing = false;
	private advance?: () => boolean;
	private readonly playback = new SlidePlayback(
		() => {
			this.advancing = true;
			try {
				return this.advance?.() ? "step" : "end";
			} finally {
				this.advancing = false;
			}
		},
		() => {
			if (this.playback.state === "stopped") this.discardUpcoming();
			this.paintTransport(this.playback.state);
		},
	);
	private readonly observer = new MutationObserver(() => this.paintNote());
	public static override get observedAttributes() {
		return ["value", "timing"];
	}
	public get value(): Mode {
		const value = this.getAttribute("value");
		return value === "timing" || value === "notes" ? value : "manual";
	}
	public set value(value: Mode) {
		this.setAttribute("value", value);
	}
	public get timing(): number {
		const n = Number(this.getAttribute("timing"));
		return Number.isSafeInteger(n) && n > 0 ? n : 5000;
	}
	public set timing(n: number) {
		this.setAttribute("timing", String(n));
	}
	private get deck() {
		return this.hasAttribute("data-slide-mode-menu")
			? this.closest<TpMarkupMultiSlides>(".tp-markup-multi-slides-host")
			: null;
	}
	protected override connectedCallback() {
		super.connectedCallback();
		this.render();
		if (this.frame) this.syncReader();
	}
	public disconnectedCallback() {
		this.observer.disconnect();
		this.menu.hide();
		this.playback.dispose();
	}
	protected override attributeChangedCallback() {
		if (this.isConnected) this.render();
	}
	protected override render() {
		if (!this.trigger.id) {
			this.trigger.id = `${this.uid}-button`;
			this.trigger.setAttribute("library", "components");
			this.trigger.setAttribute("name", "slide-control");
			this.trigger.setAttribute("label", "Slide controls");
			this.trigger.addEventListener("click", () => this.toggleMenu());
			this.menu.id = this.uid;
			this.menu.setAttribute("anchor", `#${this.trigger.id}`);
			this.menu.setAttribute("placement", "top");
			this.menu.setAttribute("outside-click", "");
			this.menu.innerHTML =
				'<ul aria-label="Presentation mode"><li data-mode="manual">Manual</li><li data-mode="timing">Timing</li><li data-mode="notes">Narration</li><li data-action="toggle-note">Note</li></ul>';
			this.menu.addEventListener("tp-dropdown-toggle", () =>
				this.syncTrigger(),
			);
			this.menu.addEventListener("click", (e) => this.activate(e));
			this.menu.addEventListener("keydown", (e) => {
				if (e.key === "Enter" || e.key === " ") this.activate(e);
				if (e.key === "Escape") this.focusButton();
			});
			this.playButton.dataset.slideAutoAction = "play";
			this.stopButton.dataset.slideAutoAction = "stop";
			this.stopButton.setAttribute("name", "stop");
			this.stopButton.setAttribute("label", "Stop automatic playback");
			this.playButton.addEventListener("click", () =>
				this.playButton.getAttribute("aria-pressed") === "true"
					? this.pauseAuto()
					: this.playAuto(),
			);
			this.stopButton.addEventListener("click", () => this.stopAuto());
			this.replaceChildren(
				this.playButton,
				this.stopButton,
				this.trigger,
				this.menu,
			);
		}
		this.syncTrigger();
		for (const item of this.menu.querySelectorAll<HTMLElement>("[data-mode]")) {
			if (item.dataset.mode === this.value) {
				if (!item.hasAttribute("aria-current"))
					item.setAttribute("aria-current", "true");
			} else item.removeAttribute("aria-current");
		}
		this.playback.configure(
			this.value === "manual" ? "" : this.value,
			this.timing,
		);
		this.paintTransport(this.playback.state);
		this.paintNote();
	}
	private syncTrigger() {
		for (const target of [this.trigger, this.trigger.querySelector("button")]) {
			target?.setAttribute("aria-haspopup", "menu");
			target?.setAttribute("aria-expanded", String(this.menu.open));
			target?.setAttribute("aria-controls", this.uid);
		}
	}
	private focusButton() {
		this.trigger.querySelector("button")?.focus({ preventScroll: true });
	}
	/** Opens or closes the presentation menu. */
	public toggleMenu() {
		this.menu.open = !this.menu.open;
		if (this.menu.open)
			this.menu
				.querySelector<HTMLElement>("[aria-current]")
				?.focus({ preventScroll: true });
	}
	private activate(e: Event) {
		const item = (e.target as Element).closest<HTMLElement>("li");
		if (!item) return;
		const mode = item.dataset.mode;
		if (mode === "manual" || mode === "timing" || mode === "notes")
			this.selectMode(mode);
		else if (item.dataset.action === "toggle-note") this.toggleNote();
		this.focusButton();
	}
	/** Selects a playback mode without starting playback. */
	public selectMode(value: Mode) {
		this.value = value;
		this.dispatchEvent(
			new CustomEvent("tp-slide-control-change", {
				bubbles: true,
				detail: { value },
			}),
		);
	}
	/** Toggles the note independently of playback. */
	public toggleNote() {
		if (this.deck) this.deck.toggleNote();
		else this.note?.toggleNotes();
		this.paintNote();
	}
	/** Starts or resumes timed or narrated playback. */
	public playAuto() {
		if (this.deck) this.deck.playAuto();
		else if (this.frame) this.playback.play();
	}
	/** Suspends playback. */
	public pauseAuto() {
		if (this.deck) this.deck.pauseAuto();
		else this.playback.pause();
	}
	/** Cancels playback without moving the presentation. */
	public stopAuto() {
		if (this.deck) this.deck.stopAuto();
		else this.playback.stop();
	}
	/** @internal Reflect the multi-slides host without changing the route. */
	public syncSlides(
		value: Mode,
		state: SlidePlaybackState,
		note: HTMLDetailsElement | HTMLElementTagNameMap["tp-slide-note"] | null,
	) {
		if (this.value !== value) this.value = value;
		this.slidePanel = note;
		this.paintNote();
		this.paintTransport(state);
	}
	private paintTransport(state: SlidePlaybackState) {
		const hide = this.value === "manual" || (!this.frame && !this.deck);
		this.playButton.hidden = hide;
		this.stopButton.hidden = hide;
		const playing = state === "playing";
		if (this.playButton.getAttribute("aria-pressed") !== String(playing)) {
			this.playButton.setAttribute("name", playing ? "pause" : "play");
			this.playButton.setAttribute(
				"label",
				playing ? "Pause automatic playback" : "Play automatically",
			);
			this.playButton.setAttribute("aria-pressed", String(playing));
		}
		this.stopButton.toggleAttribute("disabled", state === "stopped");
	}
	private paintNote() {
		const panel = this.slidePanel ?? this.note;
		const item = this.menu.querySelector('[data-action="toggle-note"]');
		if (!item) return;
		item.setAttribute("aria-expanded", String(panel?.open ?? false));
		item.setAttribute("aria-disabled", String(!panel));
		if (panel) {
			if (!panel.id) panel.id = `${this.uid}-note`;
			item.setAttribute("aria-controls", panel.id);
		} else item.removeAttribute("aria-controls");
	}
	private sameNotes(a: HTMLElement[], b: HTMLElement[]) {
		return a.length === b.length && a.every((note, i) => note === b[i]);
	}

	private createReader(notes: HTMLElement[]) {
		const text = notes
			.map((note) => note.textContent.trim())
			.filter(Boolean)
			.join("\n");
		if (!text) return null;
		const reader = this.ownerDocument.createElement("tp-slide-note");
		const first = notes[0];
		if (first?.lang) reader.lang = first.lang;
		const { slideEngine, slideVoice, slideAudio } = first?.dataset ?? {};
		if (slideEngine === "kokoro" || slideEngine === "browser")
			reader.engine = slideEngine;
		if (slideVoice) reader.voice = slideVoice;
		if (notes.length === 1 && slideAudio) reader.audio = slideAudio;
		reader.value = text;
		reader.showText = true;
		reader.addEventListener("tp-text-to-speech-start", () => {
			if (reader === this.note && this.value === "notes")
				this.prepareUpcoming();
		});
		return reader;
	}

	private discardUpcoming() {
		this.prepared?.reader.cancelPreparation();
		this.prepared = null;
	}

	private prepareUpcoming() {
		const notes = this.upcoming?.() ?? [];
		if (
			this.sameNotes(notes, this.activeNotes) ||
			(this.prepared && this.sameNotes(notes, this.prepared.notes))
		)
			return;
		this.discardUpcoming();
		if (notes[0]?.dataset.slideEngine !== "kokoro") return;
		const reader = this.createReader(notes);
		if (!reader) return;
		reader.prepareNarration(this.closest<HTMLElement>("[lang]")?.lang ?? "");
		this.prepared = { notes, reader };
	}

	/** @internal Called by the optional Beamer integration after each navigation. */
	public syncBeamer(
		frame: HTMLElement,
		advance: () => boolean,
		upcoming?: () => HTMLElement[],
	) {
		this.advance = advance;
		this.upcoming = upcoming;
		const notes = Array.from(
			frame.querySelectorAll<HTMLElement>("aside[data-slide-notes]"),
		).filter((note) => !note.closest("[data-beamer-overlay][inert]"));
		const prepared =
			this.prepared && this.sameNotes(notes, this.prepared.notes)
				? this.prepared.reader
				: null;
		if (prepared) this.prepared = null;
		else this.discardUpcoming();
		if (!this.advancing) this.playback.stop();
		if (frame === this.frame && this.sameNotes(notes, this.activeNotes)) return;
		this.activeNotes = notes;
		this.frame = frame;
		const expanded = this.note?.open ?? false;
		this.observer.disconnect();
		this.note?.remove();
		this.note = prepared ?? this.createReader(notes);
		if (this.note) this.note.open = expanded;
		if (this.isConnected) this.syncReader();
	}
	private syncReader() {
		if (this.note) {
			this.append(this.note);
			this.observer.observe(this.note, {
				attributes: true,
				attributeFilter: ["open"],
			});
		}
		this.playback.sync(this.frame, this.note, true);
		this.paintNote();
		this.paintTransport(this.playback.state);
	}
}
if (!customElements.get("tp-slide-control"))
	customElements.define("tp-slide-control", TpSlideControl);
declare global {
	interface HTMLElementTagNameMap {
		"tp-slide-control": TpSlideControl;
	}
}
