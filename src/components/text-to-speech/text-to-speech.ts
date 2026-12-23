/**
 * @module components/text-to-speech
 * @summary Reads textual component content aloud with the Web Speech API.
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
 * @tp-dependency tp-button-group
 * @summary Button group component for organizing multiple buttons.
 */
/**
 * @tp-dependency tp-dropdown
 * @summary Dropdown menu component.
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
 * @tp-dependency tp-typewriting
 * @summary Progressively reveals text one letter or one word at a time.
 */
/**
 * @credit tp-utilities https://www.npmjs.com/package/@tp/tp-utilities
 * @summary Shared parsers, games and rendering utilities.
 */
// tp-docgen:dependencies:end

import "../button/button.js";
import { TpDeclarativeTextSource } from "../../utilities/declarative-text-source.js";
import speechControlsStyle from "../../utilities/speech-controls.css?inline";
import { readSpeechText } from "../../utilities/speech-text.js";
import { type TpComponentStyle, TpRenderable } from "../base/base.js";
import "../button-group/button-group.js";
import type { TpDropdown } from "../dropdown/dropdown.js";
import "../dropdown/dropdown.js";
import "../icon-button/icon-button.js";
import "../icon/icon.js";
import type { TpTypewriting } from "../typewriting/typewriting.js";
import "../typewriting/typewriting.js";
import { kokoroVoices, synthesizeKokoro } from "./kokoro.js";
import { narrationWave, noteFilename } from "./kokoro-files.js";
import {
	pauseMilliseconds,
	speechSequence,
	spokenSpeechText,
	visibleSpeechText,
} from "./speech-sequence.js";
import style from "./text-to-speech.css?inline";

type SpeechState = "idle" | "speaking" | "paused";
type SpeechGlobals = {
	speechSynthesis?: SpeechSynthesis;
	SpeechSynthesisUtterance?: typeof SpeechSynthesisUtterance;
};

/**
 * The custom `<tp-text-to-speech>` element reads text aloud.
 *
 * @tagname tp-text-to-speech
 * @cssprop --tp-dropdown-available-height Available vertical space for the scrollable menu.
 * @cssprop --tp-dropdown-padding Padding around the dropdown menu.
 * @summary Reads text aloud.
 * @attr {string} legend = "Text to speech" - Caption of the fieldset surrounding the controls.
 * @attr {string} src = "" - Text file loaded relative to the containing document.
 * @attr {string} value = "" - Text supplied directly as an attribute.
 * @attr {string} for = "" - ID of an element supplying readable text; overrides local sources and synchronizes word boundaries when the target is tp-typewriting.
 * @attr {boolean} show-text = false - Displays the source text alongside the playback controls.
 * @attr {boolean} lite = false - Replaces playback controls with a single speak/stop icon button.
 * @attr {"browser" | "kokoro"} engine = "browser" - Speech engine. Kokoro generates English or French audio locally on demand.
 * @attr {string} audio = "" - Recording URL. Falls back to speech synthesis on failure.
 * @attr {string} voice = "" - Preferred installed voice name or language tag.
 * @attr {number} rate = 1 - Speech rate from 0.1 to 10.
 * @attr {number} pause-between-lines = 0 - Silence in milliseconds between nonempty lines; an explicit [pause=...] overrides it at a line boundary.
 * @attr {number} pause-per-blank-line = 1000 - Additional milliseconds for each blank or whitespace-only line between spoken passages; consecutive blank lines accumulate.
 * @attr {number} pause-after-comma = 200 - Additional silence in milliseconds after commas at a word boundary; zero preserves browser prosody without adding a timer.
 * @attr {number} pause-after-semicolon = 400 - Additional silence in milliseconds after semicolons at a word boundary; zero preserves browser prosody without adding a timer.
 * @attr {number} pause-after-colon = 400 - Additional silence in milliseconds after colons at a word boundary; zero preserves browser prosody without adding a timer.
 * @attr {number} pause-after-sentence = 600 - Additional silence in milliseconds after sentence punctuation (. ! ? and ellipses) at a word boundary; zero preserves browser prosody without adding a timer.
 * @attr {number} pitch = 1 - Speech pitch from 0 to 2.
 * @attr {number} volume = 1 - Speech volume from 0 to 1.
 * @attr {boolean} autoplay = false - Starts reading after the source is loaded when browser policy permits it.
 * @event tp-text-to-speech-start Emitted when speech starts.
 * @eventdetail tp-text-to-speech-start { text: string }
 * @event tp-text-to-speech-end Emitted when the complete reading finishes.
 * @eventdetail tp-text-to-speech-end { text: string }
 * @event tp-text-to-speech-trigger Emitted when a named trigger command is reached during playback; commands are never spoken or shown.
 * @eventdetail tp-text-to-speech-trigger { name: string; offset: number }
 * @event tp-text-to-speech-pause Emitted when active playback is paused.
 * @eventdetail tp-text-to-speech-pause { }
 * @event tp-text-to-speech-resume Emitted when paused playback resumes.
 * @eventdetail tp-text-to-speech-resume { }
 * @event tp-text-to-speech-stop Emitted when active playback is cancelled, including source changes.
 * @eventdetail tp-text-to-speech-stop { }
 * @event tp-text-to-speech-ready Emitted when the current source is loaded and the controls are ready.
 * @eventdetail tp-text-to-speech-ready { }
 * @event tp-text-to-speech-error Emitted when loading or speech synthesis fails.
 * @eventdetail tp-text-to-speech-error { error: string }
 * @accessibility Uses labelled tp-button controls and announces its current state through a polite status region.
 * @accessibilityresponsibility Do not use synthesized speech as the only way to provide information; retain equivalent visible text.
 * @keyboard {Enter / Space} Activates the native button inside each tp-button control.
 * @example
 * <tp-text-to-speech lang="en-GB" show-text="">
 *   <script type="tp/txt">
 *     Welcome to tp-components. This example uses the browser speech synthesis service.
 *   </script>
 * </tp-text-to-speech>
 */
export class TpTextToSpeech extends TpRenderable {
	protected static override readonly componentStyle: TpComponentStyle = [
		{ id: "tp-text-to-speech-styles", cssText: style },
		{ id: "tp-speech-controls-styles", cssText: speechControlsStyle },
	];

	/** Counter ensuring that each settings trigger has a distinct anchor. */
	private static settingsSequence = 0;
	/** Stable identifier shared by the settings trigger and its dropdown. */
	private readonly settingsId =
		`tp-speech-settings-${++TpTextToSpeech.settingsSequence}`;
	/** Speech engine observed while the component is connected. */
	private observedSynthesis: SpeechSynthesis | undefined;
	/** Refreshes compatible voices when the browser publishes its voice catalogue. */
	private readonly onVoicesChanged = (): void => {
		this.refreshVoiceMenu();
	};
	/** Attributes whose changes can update the source, rendering or speech. */
	public static get observedAttributes(): string[] {
		return [
			...TpRenderable.observedAttributes,
			"legend",
			"src",
			"for",
			"value",
			"show-text",
			"lite",
			"engine",
			"audio",
			"voice",
			"rate",
			"pitch",
			"volume",
			"autoplay",
			"pause-between-lines",
			"pause-per-blank-line",
			"pause-after-comma",
			"pause-after-semicolon",
			"pause-after-colon",
			"pause-after-sentence",
		];
	}

	/** Shared reader for `src`, `value`, script and direct-text sources. */
	private readonly source = new TpDeclarativeTextSource(this, {
		scriptTypes: ["tp/txt", "tp/text-to-speech"],
		textContentFallback: true,
		ignoreSelector: "[data-tp-speech-ui]",
	});
	/** Text currently available to the speech engine. */
	private text = "";
	/** Strong reference retained while the browser is speaking. */
	private utterance: SpeechSynthesisUtterance | null = null;
	private recording: HTMLAudioElement | null = null;
	private playbackId = 0;
	private playbackActive = false;
	private advancePlayback: (() => void) | null = null;
	private pauseTimer: ReturnType<typeof setTimeout> | null = null;
	private pauseRemaining = 0;
	private pauseStarted = 0;
	/** Silence between nonempty lines, in milliseconds. */
	public get pauseBetweenLines(): number {
		return pauseMilliseconds(this.getAttribute("pause-between-lines") ?? "0");
	}
	public set pauseBetweenLines(value: number) {
		this.setAttribute("pause-between-lines", String(value));
	}
	/** Additional milliseconds for each blank line between spoken passages. */
	public get pausePerBlankLine(): number {
		return pauseMilliseconds(
			this.getAttribute("pause-per-blank-line") ?? "1000",
		);
	}
	public set pausePerBlankLine(value: number) {
		this.setAttribute("pause-per-blank-line", String(value));
	}

	/** Additional milliseconds after commas. */
	public get pauseAfterComma(): number {
		return pauseMilliseconds(this.getAttribute("pause-after-comma") ?? "200");
	}
	public set pauseAfterComma(value: number) {
		this.setAttribute("pause-after-comma", String(value));
	}

	/** Additional milliseconds after semicolons. */
	public get pauseAfterSemicolon(): number {
		return pauseMilliseconds(
			this.getAttribute("pause-after-semicolon") ?? "400",
		);
	}
	public set pauseAfterSemicolon(value: number) {
		this.setAttribute("pause-after-semicolon", String(value));
	}

	/** Additional milliseconds after colons. */
	public get pauseAfterColon(): number {
		return pauseMilliseconds(this.getAttribute("pause-after-colon") ?? "400");
	}
	public set pauseAfterColon(value: number) {
		this.setAttribute("pause-after-colon", String(value));
	}

	/** Additional milliseconds after sentence punctuation (. ! ? and ellipses). */
	public get pauseAfterSentence(): number {
		return pauseMilliseconds(
			this.getAttribute("pause-after-sentence") ?? "600",
		);
	}
	public set pauseAfterSentence(value: number) {
		this.setAttribute("pause-after-sentence", String(value));
	}

	/** Sequence used to discard stale asynchronous loads. */
	private updateToken = 0;
	/** Linked visual text, controlled only while this component owns it. */
	private linkedTypewriting: TpTypewriting | null = null;
	/** Document element supplying the current reading, whether animated or static. */
	private linkedTarget: Element | null = null;
	/** Stops a reading when the linked author text changes. Visual reveal attributes are ignored. */
	private readonly linkedObserver = new MutationObserver(() => {
		if (
			this.linkedTarget &&
			(!this.linkedTarget.isConnected || this.readLinkedText() !== this.text)
		)
			void this.updateText();
	});
	/** ID of any document element supplying the speech text. */
	public get htmlFor(): string {
		return this.getAttribute("for") ?? "";
	}
	/** Changes the linked text source. */
	public set htmlFor(value: string) {
		this.setStringAttribute("for", value);
	}
	/** Resolves the reference without interpreting the ID as a CSS selector. */
	private resolveTarget(): Element | null {
		const target = this.htmlFor
			? this.ownerDocument.getElementById(this.htmlFor)
			: null;
		// The loader and static imports can evaluate the module under different URLs.
		// Only the constructor registered in the target's realm defines its identity.
		const registered =
			this.ownerDocument.defaultView?.customElements.get("tp-typewriting");
		const next =
			target?.localName === "tp-typewriting" &&
			registered &&
			target instanceof registered
				? (target as TpTypewriting)
				: null;
		if (target !== this.linkedTarget) {
			this.stop();
			this.linkedObserver.disconnect();
			this.linkedTypewriting?.detachSpeech(this);
			this.linkedTypewriting = next;
			this.linkedTarget = target;
			next?.attachSpeech(this);
			if (target && target !== this)
				this.linkedObserver.observe(target, {
					childList: true,
					subtree: true,
					characterData: true,
					attributes: true,
					attributeFilter: ["hidden", "aria-hidden", "style", "class"],
				});
		}
		if (this.htmlFor && !target)
			throw new Error(`No element found with id "${this.htmlFor}".`);
		if (target === this)
			throw new Error("The speech component cannot reference itself.");
		return target;
	}
	/** Preserves exact speech offsets for typewriting, and extracts readable text otherwise. */
	private readLinkedText(): string {
		return (
			this.linkedTypewriting?.getSpeechText() ??
			(this.linkedTarget ? readSpeechText(this.linkedTarget) : "")
		);
	}

	/** External text source URL. */
	public get src(): string {
		return this.getAttribute("src") ?? "";
	}
	/** Updates the external text source URL. */
	public set src(value: string) {
		this.setStringAttribute("src", value);
	}
	/** Text supplied directly through the `value` attribute. */
	public get value(): string {
		return this.getAttribute("value") ?? "";
	}
	/** Updates the text supplied through the `value` attribute. */
	public set value(value: string) {
		this.setStringAttribute("value", value);
	}
	/** Whether the source text is rendered visibly. */
	public get showText(): boolean {
		return this.hasAttribute("show-text");
	}
	/** Shows or hides the visible source text. */
	public set showText(value: boolean) {
		this.setBooleanAttribute("show-text", value);
	}

	/** Whether only the compact speak/stop control is displayed. */
	public get lite(): boolean {
		return this.hasAttribute("lite");
	}
	/** Enables or disables the compact playback control. */
	public set lite(value: boolean) {
		this.setBooleanAttribute("lite", value);
	}
	/** Selects the native browser engine or the experimental local Kokoro model. */
	public get engine(): "browser" | "kokoro" {
		return this.getAttribute("engine") === "kokoro" ? "kokoro" : "browser";
	}
	public set engine(value: "browser" | "kokoro") {
		this.setAttribute("engine", value);
	}
	private generation: AbortController | null = null;
	private prepared: {
		key: string;
		controller: AbortController;
		wav: Promise<Blob>;
	} | null = null;

	private get managedNote(): boolean {
		return (
			this.localName === "tp-slide-note" &&
			this.engine === "kokoro" &&
			(!this.audio || Boolean(noteFilename(this.audio)))
		);
	}
	private generateWave(text: string, language: string, signal: AbortSignal) {
		return this.managedNote
			? narrationWave(this.audio, text, language, this.voice, this.rate, signal)
			: synthesizeKokoro(text, language, this.voice, this.rate, signal);
	}
	/** @internal Warm the next detached Beamer reader without playing it. */
	public prepareNarration(inheritedLanguage: string): void {
		const text = spokenSpeechText(this.value).trim();
		if (!this.managedNote || !text) return;
		const language = this.lang || inheritedLanguage || this.speechLanguage();
		const key = JSON.stringify([
			text,
			language,
			this.voice,
			this.rate,
			this.audio,
		]);
		if (this.prepared?.key === key) return;
		this.cancelPreparation();
		const controller = new AbortController();
		const wav = this.generateWave(text, language, controller.signal);
		this.prepared = { key, controller, wav };
		// A speculative failure must not stop the current slide. Retry on demand.
		void wav.catch(() => {
			if (this.prepared?.controller === controller) this.prepared = null;
		});
	}

	/** @internal Discard the unused result when navigation changes. */
	public cancelPreparation(): void {
		this.prepared?.controller.abort();
		this.prepared = null;
	}
	private preview: { key: string; url: string } | null = null;
	private clearPreview(): void {
		if (this.preview) URL.revokeObjectURL(this.preview.url);
		this.preview = null;
		this.querySelector("[data-kokoro-download]")?.remove();
	}
	/** Recording played in preference to synthesized speech. */
	public get audio(): string {
		return this.getAttribute("audio")?.trim() ?? "";
	}
	public set audio(value: string) {
		this.setStringAttribute("audio", value);
	}
	/** Preferred installed voice name or language tag. */
	public get voice(): string {
		return this.getAttribute("voice") ?? "";
	}
	/** Updates the preferred voice. */
	public set voice(value: string) {
		this.setStringAttribute("voice", value);
	}
	/** Speech rate constrained to the Web Speech API range. */
	public get rate(): number {
		return this.numberAttribute("rate", 1, 0.1, 10);
	}
	/** Updates the speech rate. */
	public set rate(value: number) {
		this.setAttribute("rate", String(value));
	}
	/** Speech pitch constrained to the Web Speech API range. */
	public get pitch(): number {
		return this.numberAttribute("pitch", 1, 0, 2);
	}
	/** Updates the speech pitch. */
	public set pitch(value: number) {
		this.setAttribute("pitch", String(value));
	}
	/** Speech volume constrained to the Web Speech API range. */
	public get volume(): number {
		return this.numberAttribute("volume", 1, 0, 1);
	}
	/** Updates the speech volume. */
	public set volume(value: number) {
		this.setAttribute("volume", String(value));
	}
	/** Whether speech starts automatically after loading. */
	public get autoplay(): boolean {
		return this.hasAttribute("autoplay");
	}
	/** Enables or disables automatic speech. */
	public set autoplay(value: boolean) {
		this.setBooleanAttribute("autoplay", value);
	}

	/** Initializes shared styles, source observation and rendering when connected. */
	protected override connectedCallback(): void {
		super.connectedCallback();
		this.classList.add("tp-text-to-speech");
		this.observedSynthesis = this.getSpeechGlobals().speechSynthesis;
		this.observedSynthesis?.addEventListener(
			"voiceschanged",
			this.onVoicesChanged,
		);
		this.source.observe(() => {
			void this.updateText();
		});
		void this.updateText();
	}

	/** Reacts to source and visible-text attribute changes after connection. */
	protected attributeChangedCallback(name: string): void {
		if (name === "legend") {
			const legend = this.querySelector(".tp-speech-fieldset > legend");
			if (legend)
				legend.textContent = this.getAttribute("legend") ?? "Text to speech";
			return;
		}
		if (!this.isConnected) return;
		if (name === "src" || name === "value" || name === "for")
			void this.updateText();

		if (name === "show-text") this.render();
		if (
			name === "pause-between-lines" ||
			name === "pause-per-blank-line" ||
			name.startsWith("pause-after-")
		)
			this.stop();
		if (
			name === "engine" ||
			(this.engine === "kokoro" &&
				["lang", "voice", "rate", "audio"].includes(name))
		) {
			this.stop();
			this.clearPreview();
		}
		if (name === "engine" || name === "lite" || name === "audio") {
			if (name !== "engine") this.stop();
			this.render();
		}
		if (name === "lang" || name === "voice") this.refreshVoiceMenu();
	}

	/** Releases source observation and speech synthesis when disconnected. */
	public disconnectedCallback(): void {
		this.cancelPreparation();
		this.clearPreview();
		this.source.disconnect();
		this.observedSynthesis?.removeEventListener(
			"voiceschanged",
			this.onVoicesChanged,
		);
		this.observedSynthesis = undefined;
		this.stop();
		this.linkedObserver.disconnect();
		this.linkedTypewriting?.detachSpeech(this);
		this.linkedTypewriting = null;
		this.linkedTarget = null;
		this.updateToken += 1;
	}

	/** Plays the recording when provided, otherwise reads the text using speech synthesis. */
	public async speak(): Promise<void> {
		try {
			const target = this.resolveTarget();
			if (target) this.text = this.readLinkedText();
		} catch (error) {
			this.stop();
			this.reportError(error instanceof Error ? error.message : String(error));
			return;
		}
		this.stop();
		if (this.audio && (!this.managedNote || !this.text))
			return this.playMedia(this.audio);
		return this.synthesize();
	}

	private async synthesize(started = false): Promise<void> {
		if (this.engine !== "kokoro") return this.speakText(started);
		const text = spokenSpeechText(this.text).trim();
		if (!text) return;
		const language = this.speechLanguage();
		const key = JSON.stringify([
			text,
			language,
			this.voice,
			this.rate,
			this.audio,
		]);
		if (this.preview?.key === key) return this.playMedia(this.preview.url);
		this.clearPreview();
		if (this.prepared?.key !== key) this.cancelPreparation();
		const prepared = this.prepared;
		this.prepared = null;
		const controller = prepared?.controller ?? new AbortController();
		this.generation = controller;
		this.playbackActive = true;
		this.setState(
			"speaking",
			"Preparing Kokoro… First use downloads about 110 MB.",
		);
		try {
			const wav = await (prepared?.wav ??
				this.generateWave(text, language, controller.signal));
			if (controller.signal.aborted) return;
			const url = URL.createObjectURL(wav);
			this.preview = { key, url };
			const link = this.ownerDocument.createElement("a");
			link.dataset.kokoroDownload = "";
			link.href = url;
			link.download = noteFilename(this.audio) ?? `kokoro-${language}.wav`;
			link.textContent = "Download WAV";
			this.querySelector(".tp-text-to-speech-controls")?.append(link);
			if (this.dataset.state === "paused")
				this.advancePlayback = () => this.playMedia(url);
			else this.playMedia(url);
		} catch (error) {
			if (controller.signal.aborted) return;
			this.playbackActive = false;
			this.reportError(
				`Kokoro: ${error instanceof Error ? error.message : String(error)}`,
			);
		} finally {
			if (this.generation === controller) this.generation = null;
		}
	}

	private playMedia(url: string): void {
		this.advancePlayback = null;
		const media = this.ownerDocument.createElement("audio");
		this.recording = media;
		this.playbackActive = true;
		this.setState("speaking");
		media.volume = this.volume;
		media.onplaying = () => {
			if (this.recording !== media) return;
			media.onplaying = null;
			this.emit("tp-text-to-speech-start", {
				text: spokenSpeechText(this.text),
			});
		};
		media.onended = () => {
			if (this.recording !== media) return;
			this.releaseRecording();
			this.finishPlayback();
		};
		media.onerror = () => this.fallback(media);
		media.src = url;
		this.playRecording(media);
	}

	private playRecording(media: HTMLAudioElement): void {
		void media.play().catch((error: unknown) => {
			// Pausing a pending play request rejects its promise.
			if (error instanceof DOMException && error.name === "AbortError") return;
			this.fallback(media);
		});
	}

	private releaseRecording(): void {
		const media = this.recording;
		if (!media) return;
		this.recording = null;
		media.onerror = media.onplaying = media.onended = null;
		media.pause();
		media.removeAttribute("src");
		media.load();
	}

	private fallback(media: HTMLAudioElement): void {
		if (media !== this.recording) return;
		if (this.preview && media.src === this.preview.url) {
			this.releaseRecording();
			this.playbackActive = false;
			this.reportError(
				"Kokoro playback blocked. Press Speak again or download the WAV.",
			);
			return;
		}
		const started = media.onplaying === null;
		this.releaseRecording();
		const retry = () => {
			this.advancePlayback = null;
			void this.synthesize(started);
		};
		if (this.dataset.state === "paused") this.advancePlayback = retry;
		else retry();
	}

	private finishPlayback(): void {
		this.playbackActive = false;
		this.advancePlayback = null;
		this.linkedTypewriting?.endSpeech(this);
		this.setState("idle");
		this.emit("tp-text-to-speech-end", { text: spokenSpeechText(this.text) });
	}

	private async speakText(started = false): Promise<void> {
		const globals = this.getSpeechGlobals();
		const synthesis = globals.speechSynthesis;
		const Utterance = globals.SpeechSynthesisUtterance;
		if (!synthesis || !Utterance || !this.text) {
			if (this.playbackActive) {
				this.playbackActive = false;
				this.reportError(
					"Recording unavailable and no speech fallback is available.",
				);
			}
			return;
		}
		const steps = speechSequence(this.text, this.pauseBetweenLines, {
			blankLine: this.pausePerBlankLine,
			comma: this.pauseAfterComma,
			semicolon: this.pauseAfterSemicolon,
			colon: this.pauseAfterColon,
			sentence: this.pauseAfterSentence,
		});
		if (!steps.some((step) => "text" in step || "trigger" in step)) {
			if (this.playbackActive) this.finishPlayback();
			return;
		}
		const id = this.playbackId;
		this.playbackActive = true;
		this.setState("speaking");
		const voices =
			this.voice.trim() ||
			steps.some((step) => "text" in step && step.voice !== undefined)
				? await this.loadVoices(synthesis)
				: [];
		const requested = this.voice.trim().toLowerCase();
		const voice =
			voices.find((candidate) => candidate.name.toLowerCase() === requested) ??
			voices.find((candidate) => candidate.lang.toLowerCase() === requested) ??
			null;
		if (id !== this.playbackId) return;
		this.linkedTypewriting?.beginSpeech(this);
		let index = 0;
		this.advancePlayback = () => {
			if (id !== this.playbackId || this.dataset.state === "paused") return;
			while (index < steps.length) {
				const step = steps[index++];
				if (!step) break;
				if ("trigger" in step) {
					this.emit("tp-text-to-speech-trigger", {
						name: step.trigger,
						offset: step.offset,
					});
					if (id !== this.playbackId || this.dataset.state === "paused") return;
					continue;
				}
				if ("pause" in step) {
					if (!step.pause) continue;
					this.pauseRemaining = step.pause;
					this.schedulePause();
					return;
				}
				const utterance = new Utterance(step.text);
				this.utterance = utterance;
				const language = this.closest("[lang]")?.getAttribute("lang")?.trim();
				if (language) utterance.lang = language;
				utterance.rate = this.rate;
				utterance.pitch = this.pitch;
				utterance.volume = this.volume;
				const namedVoice =
					step.voice && step.voice.toLowerCase() !== "default"
						? voices.find(
								(candidate) =>
									candidate.name.toLowerCase() === step.voice?.toLowerCase(),
							)
						: undefined;
				const selectedVoice = namedVoice ?? voice;
				if (selectedVoice) utterance.voice = selectedVoice;
				if (namedVoice) utterance.lang = namedVoice.lang;
				utterance.addEventListener("start", () => {
					if (this.utterance !== utterance || started) return;
					started = true;
					this.emit("tp-text-to-speech-start", {
						text: spokenSpeechText(this.text),
					});
				});
				utterance.addEventListener("boundary", (event) => {
					if (
						this.utterance !== utterance ||
						this.dataset.state === "paused" ||
						event.name === "sentence"
					)
						return;
					this.linkedTypewriting?.revealSpeech(
						this,
						step.offset + event.charIndex,
					);
				});
				utterance.addEventListener("end", () => {
					if (this.utterance !== utterance) return;
					this.utterance = null;
					this.advancePlayback?.();
				});
				utterance.addEventListener("error", (event) => {
					if (this.utterance !== utterance) return;
					this.stop();
					this.reportError(event.error || "Speech synthesis failed.");
				});
				synthesis.speak(utterance);
				return;
			}
			this.finishPlayback();
		};
		this.advancePlayback();
	}

	/** Waits between utterances; user Pause freezes the remaining silence. */
	private schedulePause(): void {
		this.pauseStarted = Date.now();
		this.pauseTimer = setTimeout(() => {
			this.pauseTimer = null;
			this.pauseRemaining = 0;
			this.advancePlayback?.();
		}, this.pauseRemaining);
	}

	/** Pauses speech or a scheduled silence. */
	public pause(): void {
		if (!this.playbackActive || this.dataset.state === "paused") return;
		if (this.recording) this.recording.pause();
		else if (this.pauseTimer !== null) {
			clearTimeout(this.pauseTimer);
			this.pauseTimer = null;
			this.pauseRemaining = Math.max(
				0,
				this.pauseRemaining - (Date.now() - this.pauseStarted),
			);
		} else if (this.utterance) this.getSpeechGlobals().speechSynthesis?.pause();
		this.setState("paused");
		this.emit("tp-text-to-speech-pause", {});
	}

	/** Resumes speech or the remainder of a scheduled silence. */
	public resume(): void {
		if (!this.playbackActive || this.dataset.state !== "paused") return;
		this.setState("speaking");
		this.emit("tp-text-to-speech-resume", {});
		if (!this.playbackActive || this.getAttribute("data-state") !== "speaking")
			return;
		if (this.recording) this.playRecording(this.recording);
		else if (this.utterance) this.getSpeechGlobals().speechSynthesis?.resume();
		else if (this.pauseRemaining > 0) this.schedulePause();
		else this.advancePlayback?.();
	}

	/** Cancels speech, queued segments and scheduled silence. */
	public stop(): void {
		const wasActive = this.playbackActive;
		this.releaseRecording();
		this.generation?.abort();
		this.generation = null;
		this.playbackId++;
		this.playbackActive = false;
		this.advancePlayback = null;
		if (this.pauseTimer !== null) clearTimeout(this.pauseTimer);
		this.pauseTimer = null;
		this.pauseRemaining = 0;
		this.utterance = null;
		this.getSpeechGlobals().speechSynthesis?.cancel();
		this.linkedTypewriting?.endSpeech(this);
		if (this.isConnected) this.setState("idle");
		if (wasActive) this.emit("tp-text-to-speech-stop", {});
	}

	/** Returns text from the highest-priority declarative source. */
	private async getText(): Promise<string> {
		const target = this.resolveTarget();
		if (target) return this.readLinkedText();
		return (await this.source.read({ cache: "no-store" })).trim();
	}

	/** Refreshes component state after resolving its current text. */
	private async updateText(): Promise<void> {
		this.clearPreview();
		this.removeAttribute("data-tp-speech-ready");
		if (this.playbackActive) this.stop();
		const token = ++this.updateToken;
		try {
			const text = await this.getText();
			if (token !== this.updateToken) return;
			this.text = text;
			this.render();
			this.setAttribute("data-tp-speech-ready", "");
			this.emit("tp-text-to-speech-ready", {});
			if (this.autoplay) void this.speak();
		} catch (error) {
			if (token !== this.updateToken) return;
			this.text = "";
			this.render();
			this.reportError(error instanceof Error ? error.message : String(error));
		}
	}

	/** Renders visible text, playback controls and the status region. */
	protected override render(): void {
		// Initial attribute callbacks may render before connectedCallback during upgrade.
		// Preserve author content before replacing the light DOM in every render path.
		this.source.capture();
		const globals = this.getSpeechGlobals();
		const supported =
			this.engine === "kokoro" ||
			Boolean(this.audio) ||
			(globals.speechSynthesis !== undefined &&
				globals.SpeechSynthesisUtterance !== undefined);
		this.innerHTML = `<fieldset data-tp-speech-ui class="tp-speech-fieldset"><legend></legend>
      <p data-tp-speech-ui class="tp-text-to-speech-text" data-role="text"${this.showText ? "" : " hidden"}></p>
      ${
				this.lite
					? `
      <tp-icon-button data-tp-speech-ui data-action="toggle-speech" name="speakerphone" library="tp" label="Speak"></tp-icon-button>
      <span data-tp-speech-ui class="tp-visually-hidden" data-role="status" role="status" aria-live="polite"></span>`
					: `
      <tp-button-group data-tp-speech-ui class="tp-text-to-speech-controls tp-speech-controls" role="group" aria-label="Text-to-speech controls">
        <tp-icon-button id="${this.settingsId}" name="settings" library="tp" label="Speech voice settings" aria-haspopup="menu" aria-expanded="false" aria-controls="${this.settingsId}-menu"></tp-icon-button>
        <tp-button size="s" data-action="speak">Speak</tp-button>
        <tp-button size="s" data-action="pause">Pause</tp-button>
        <tp-button size="s" data-action="resume">Resume</tp-button>
        <tp-button size="s" data-action="stop">Stop</tp-button>
        <span data-tp-speech-ui class="tp-text-to-speech-status tp-speech-status" data-role="status" role="status" aria-live="polite"></span>
      </tp-button-group>
      <tp-dropdown data-tp-speech-ui id="${this.settingsId}-menu" anchor="#${this.settingsId}" outside-click><ul aria-label="Speech voice"></ul></tp-dropdown>
`
			}</fieldset>`;
		this.attributeChangedCallback("legend");
		const textElement = this.querySelector('[data-role="text"]');
		if (textElement !== null)
			textElement.textContent = visibleSpeechText(this.text);
		const liteButton = this.querySelector<HTMLElement>(
			'[data-action="toggle-speech"]',
		);
		liteButton?.toggleAttribute(
			"disabled",
			!supported || (!this.audio && this.text === ""),
		);
		liteButton?.addEventListener("click", () => {
			if (!supported || (!this.audio && this.text === "")) return;
			if (this.playbackActive) this.stop();
			else void this.speak();
		});
		const trigger = this.querySelector(
			`tp-icon-button[id="${this.settingsId}"]`,
		);
		const dropdown = this.querySelector<TpDropdown>(
			`.tp-speech-fieldset > tp-dropdown[id="${this.settingsId}-menu"]`,
		);
		trigger?.toggleAttribute("disabled", !supported);
		trigger?.addEventListener("click", () => {
			if (supported) dropdown?.toggle();
		});
		dropdown?.addEventListener("tp-dropdown-toggle", () => {
			trigger?.setAttribute("aria-expanded", String(dropdown.open));
		});
		this.refreshVoiceMenu();
		for (const button of this.querySelectorAll<HTMLElement>("tp-button"))
			button.toggleAttribute(
				"disabled",
				!supported || (!this.audio && this.text === ""),
			);
		for (const action of ["speak", "pause", "resume", "stop"] as const) {
			this.querySelector(`[data-action="${action}"]`)?.addEventListener(
				"click",
				() => {
					void this[action]();
				},
			);
		}
		this.setState(
			this.playbackActive
				? this.dataset.state === "paused"
					? "paused"
					: "speaking"
				: "idle",
			supported
				? undefined
				: "Speech synthesis is unavailable in this browser.",
		);
	}

	private speechLanguage(): string {
		return (
			this.closest("[lang]")?.getAttribute("lang")?.trim() ||
			this.ownerDocument.defaultView?.navigator.language ||
			"en"
		);
	}

	/** Lists voices in the lang family without changing the author's language. */
	private refreshVoiceMenu(): void {
		const menu = this.querySelector(
			`.tp-speech-fieldset > tp-dropdown[id="${this.settingsId}-menu"] > ul`,
		);
		if (!menu) return;
		const language = this.speechLanguage();
		const family = language.split("-")[0]?.toLowerCase();
		const voices =
			this.engine === "kokoro"
				? kokoroVoices(language)
				: (this.getSpeechGlobals().speechSynthesis?.getVoices() ?? [])
						.filter(
							(voice) => voice.lang.split("-")[0]?.toLowerCase() === family,
						)
						.sort(
							(left, right) =>
								left.name.localeCompare(right.name) ||
								left.lang.localeCompare(right.lang),
						);
		const options = [
			{
				name: "",
				label:
					this.engine === "kokoro"
						? "Automatic (Kokoro)"
						: "Automatic (browser default)",
			},
			...voices.map((voice) => ({
				name: voice.name,
				label: `${voice.name} (${voice.lang})`,
			})),
		];
		const items = options.map((option) => {
			const item = this.ownerDocument.createElement("li");
			const check = this.ownerDocument.createElement("tp-icon");
			check.setAttribute("name", "check");
			check.setAttribute("aria-hidden", "true");
			const label = this.ownerDocument.createElement("span");
			label.textContent = option.label;
			item.append(check, label);
			item.dataset.voice = option.name;
			if (option.name.toLowerCase() === this.voice.trim().toLowerCase())
				item.setAttribute("aria-current", "true");
			item.addEventListener("click", () => {
				this.stop();
				this.voice = option.name;
				this.querySelector<TpDropdown>(
					`.tp-speech-fieldset > tp-dropdown[id="${this.settingsId}-menu"]`,
				)?.hide();
				this.querySelector("tp-icon-button")?.querySelector("button")?.focus();
			});
			return item;
		});
		menu.replaceChildren(...items);
	}

	/** Updates the machine-readable state and its announced message. */
	private setState(state: SpeechState, message?: string): void {
		this.dataset.state = state;
		const liteButton = this.querySelector('[data-action="toggle-speech"]');
		liteButton?.toggleAttribute(
			"disabled",
			this.engine !== "kokoro" &&
				!this.audio &&
				(!this.getSpeechGlobals().speechSynthesis || !this.text),
		);
		liteButton?.setAttribute(
			"name",
			state === "idle" ? "speakerphone" : "speakerphone-off",
		);
		liteButton?.setAttribute("label", state === "idle" ? "Speak" : "Stop");
		const status = this.querySelector<HTMLElement>('[data-role="status"]');
		if (status !== null)
			status.textContent =
				message ??
				{ idle: "Ready.", speaking: "Speaking.", paused: "Paused." }[state];
	}

	/** Waits for browsers that populate their voice list asynchronously. */
	private async loadVoices(
		synthesis: SpeechSynthesis,
	): Promise<SpeechSynthesisVoice[]> {
		const available = synthesis.getVoices();
		if (available.length > 0) return available;
		return await new Promise((resolve) => {
			const timeout = setTimeout(() => {
				synthesis.removeEventListener("voiceschanged", handleVoicesChanged);
				resolve(synthesis.getVoices());
			}, 1000);
			const handleVoicesChanged = (): void => {
				const voices = synthesis.getVoices();
				if (voices.length === 0) return;
				synthesis.removeEventListener("voiceschanged", handleVoicesChanged);
				clearTimeout(timeout);
				resolve(voices);
			};
			synthesis.addEventListener("voiceschanged", handleVoicesChanged);
		});
	}

	/** Uses the window that owns the component and its user activation. */
	private getSpeechGlobals(): SpeechGlobals {
		return (this.ownerDocument.defaultView ?? globalThis) as SpeechGlobals;
	}

	/** Reads a finite numeric attribute within an accepted range. */
	private numberAttribute(
		name: string,
		fallback: number,
		minimum: number,
		maximum: number,
	): number {
		const attribute = this.getAttribute(name);
		if (attribute === null || attribute.trim() === "") return fallback;
		const value = Number(attribute);
		return Number.isFinite(value) && value >= minimum && value <= maximum
			? value
			: fallback;
	}

	/** Displays and emits a component error. */
	private reportError(error: string): void {
		this.setState("idle", `Error: ${error}`);
		this.emit("tp-text-to-speech-error", { error });
	}

	/** Emits a bubbling component event. */
	private emit(name: string, detail: object): void {
		this.dispatchEvent(new CustomEvent(name, { bubbles: true, detail }));
	}
}

// Guard registration so repeated imports and development reloads do not redefine the tag.
if (!customElements.get("tp-text-to-speech"))
	customElements.define("tp-text-to-speech", TpTextToSpeech);

// Teach TypeScript which concrete class document.createElement() returns for this tag.
declare global {
	interface HTMLElementTagNameMap {
		"tp-text-to-speech": TpTextToSpeech;
	}
}
