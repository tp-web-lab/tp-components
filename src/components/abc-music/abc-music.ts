/**
 * @module components/abc-music
 * @summary Sheet music from ABC notation with optional playback.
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
/**
 * @tp-dependency tp-save-audio
 * @summary Downloads an anchored audio as MP3, OGG or WAV.
 */
/**
 * @tp-dependency tp-save-image
 * @summary Downloads an anchored image as SVG, PNG or WebP.
 */
// tp-docgen:dependencies:end

import "../numberfield/numberfield.js";
import "../save-image/save-image.js";
import "../save-audio/save-audio.js";
import abcjs from "abcjs";
import { chooseSaveTarget, saveBlob } from "../../utilities/save-file.js";
import { isOnline, withNetworkTimeout } from "../../utilities/web-access.js";
import { TpRenderable } from "../base/base.js";
import type { TpSaveAudioFormat } from "../save-audio/save-audio.js";
import type { TpSaveImageFormat } from "../save-image/save-image.js";
import { LocalSynth, localPrograms, localWave } from "./local-synth.js";
import { encodeWav } from "./wav.js";
import "../icon-button/icon-button.js";
import style from "./abc-music.css?inline";

const tunings = [
	"guitar",
	"mandolin",
	"violin",
	"fiddle",
	"string-quartet",
] as const;

const selector =
	'script[type="tp/abc"], script[type="tp/abc-music"], script[type="tp/tp-abc-music"]';

/**
 * The custom `<tp-abc-music>` element displays a tune in ABC notation as scalable sheet music with optional playback.
 *
 * @summary Displays a tune in ABC notation as scalable sheet music with optional playback.
 * @attr {string} src = "" - URL of an ABC file, taking precedence over inline sources.
 * @attr {string} value = "" - ABC notation, taking precedence over an internal script.
 * @attr {boolean} play = false - Enable user-initiated playback.
 * @attr {boolean} cursor = false - Show a vertical cursor and highlight the sounding notes and their lyrics in the brand color during playback.
 * @attr {boolean} hide-measure = false - Hide the most recently completed measure during playback.
 * @attr {number} instrument = 0 - General MIDI program (0–127) used when the tune does not specify its own instrument.
 * @attr {number} transpose = 0 - Transpose the score and playback by a signed number of semitones (−48 to 48).
 * @attr {string} tablature = "none" - Show tablature for guitar, mandolin, violin, fiddle or string-quartet (four staves). Omit the attribute for notation only.
 * @attr {string} tune-id = "" - Select a tune by its ABC X: reference. Defaults to the first tune.
 * @attr {boolean} lite = false - With play enabled, show only the score and the return-to-start and play/pause buttons.
 * @tagname tp-abc-music
 * @accessibility Labels the playback slider and exposes elapsed and total time as text. Loading and playback messages use a status region.
 * @accessibilityresponsibility Provide a text description of the score and lyrics for readers who cannot see the notation or hear playback.
 * @keyboard {ArrowLeft / ArrowRight} Seek with the focused playback slider.
 * @example
 * <tp-abc-music play cursor value="X:1&#10;K:C&#10;C D E F G A B c|B A G F E D C2|&#10;w: c d e f g a b c b a g f e d c"></tp-abc-music>
 */
export class TpAbcMusic extends TpRenderable {
	protected static override readonly componentStyle = {
		id: "tp-abc-music-styles",
		cssText: style,
	};
	static get observedAttributes() {
		return [
			"value",
			"src",
			"play",

			"lite",
			"instrument",
			"transpose",
			"tablature",
			"tune-id",
		];
	}
	/** Whether to show only the two transport buttons when playback is enabled. */
	get lite(): boolean {
		return this.hasAttribute("lite");
	}
	set lite(value: boolean) {
		this.toggleAttribute("lite", value);
	}

	/** Inline ABC notation. */
	get value() {
		return this.getAttribute("value") ?? "";
	}
	set value(v: string) {
		this.setAttribute("value", v);
	}
	/** URL of the external score. */
	get src() {
		return this.getAttribute("src") ?? "";
	}
	set src(v: string) {
		this.setAttribute("src", v);
	}

	/** Enables playback. */
	get play() {
		return this.hasAttribute("play");
	}
	set play(v: boolean) {
		this.toggleAttribute("play", v);
	}

	/** Show a vertical cursor and highlight the sounding notes and their lyrics in the brand color during playback. */
	get cursor() {
		return this.hasAttribute("cursor");
	}
	set cursor(value: boolean) {
		this.toggleAttribute("cursor", value);
	}

	/** Hide the most recently completed measure during playback. */
	get hideMeasure() {
		return this.hasAttribute("hide-measure");
	}
	set hideMeasure(value: boolean) {
		this.toggleAttribute("hide-measure", value);
	}

	/** Default General MIDI program (0–127). Invalid values fall back to acoustic grand piano. */
	get instrument(): number {
		const raw = this.getAttribute("instrument")?.trim() ?? "";
		const program = Number(raw);
		return /^\d+$/.test(raw) && program <= 127 ? program : 0;
	}
	set instrument(program: number) {
		this.setAttribute("instrument", String(program));
	}

	/** Signed transposition in semitones. */
	get transpose(): number {
		const value = Number(this.getAttribute("transpose"));
		return Number.isInteger(value) ? Math.max(-48, Math.min(48, value)) : 0;
	}
	set transpose(value: number) {
		this.setAttribute("transpose", String(value));
	}
	/** Tablature preset for a single staff or a string quartet. A bare attribute selects guitar. */
	get tablature(): "none" | (typeof tunings)[number] {
		const name = this.getAttribute("tablature")?.trim().toLowerCase();
		return name === "" ? "guitar" : (tunings.find((t) => t === name) ?? "none");
	}
	set tablature(name: "none" | (typeof tunings)[number]) {
		if (name === "none") this.removeAttribute("tablature");
		else this.setAttribute("tablature", name);
	}
	private book: abcjs.AnalyzedTune[] = [];
	private selectedTune?: abcjs.AnalyzedTune;
	private picker = document.createElement("label");
	private tuneSelect = document.createElement("select");

	/** References and titles in source order for the loaded tune book. */
	get tunes(): ReadonlyArray<{ id: string; title: string }> {
		return this.book.map(({ id, title }) => ({ id, title }));
	}
	/** Effective X: reference, or the requested reference before the source loads. */
	get tuneId(): string {
		return this.selectedTune?.id ?? this.getAttribute("tune-id") ?? "";
	}
	set tuneId(id: string | number) {
		this.setAttribute("tune-id", String(id));
	}
	/** Selects a tune by its X: reference. Unknown references select the first tune. */
	selectTune(id: string | number): void {
		this.tuneId = id;
	}

	private tabSelect = document.createElement("select");
	private settingsRow = document.createElement("div");
	private settings = document.createElement("div");
	private shift = document.createElement("tp-numberfield");
	private programs = document.createElement("select");
	private loadedSource?: string;
	private setupSettings() {
		if (this.settings.childElementCount) return;
		this.settings.dataset.tpAbcSettings = "";
		this.shift.setAttribute("label", "Transpose (semitones)");
		this.shift.setAttribute("step", "1");
		this.shift.setAttribute("min", "-48");
		this.shift.setAttribute("max", "48");
		this.shift.addEventListener("change", () => {
			this.transpose = Number(this.shift.value);
			this.shift.value = String(this.transpose);
		});
		const label = document.createElement("label");
		label.textContent = "Instrument";
		this.programs.onchange = () => {
			this.instrument = Number(this.programs.value);
		};
		label.append(this.programs);
		const tabLabel = document.createElement("label");
		tabLabel.textContent = "Tablature";
		for (const name of ["none", ...tunings])
			this.tabSelect.append(
				new Option(
					name.charAt(0).toUpperCase() + name.slice(1).replace("-", " "),
					name,
				),
			);
		this.tabSelect.onchange = () => {
			this.tablature =
				tunings.find((t) => t === this.tabSelect.value) ?? "none";
		};
		tabLabel.append(this.tabSelect);
		this.settings.append(this.shift, label, tabLabel);
	}
	private score = document.createElement("div");
	private exports = document.createElement("div");
	private imageSave = document.createElement("tp-save-image");
	private audioSave = document.createElement("tp-save-audio");
	private midiSave = document.createElement("tp-icon-button");
	/** Synthesized audio is available as PCM WAV. */
	readonly audioFormats = ["wav"] as const;

	/** Export the full engraved score with its intrinsic dimensions. */
	exportSvg(): string {
		const svg = this.score.querySelector("svg")?.cloneNode(true) as
			| SVGSVGElement
			| undefined;
		if (!svg) throw new Error("No score to export.");
		svg.querySelector("[data-tp-abc-music-cursor]")?.remove();
		svg.removeAttribute("style");
		const [, , width, height] = (svg.getAttribute("viewBox") ?? "").split(
			/\s+/,
		);
		if (width && height) {
			svg.setAttribute("width", width);
			svg.setAttribute("height", height);
		}
		return new XMLSerializer().serializeToString(svg);
	}

	/** Save the currently displayed partition as SVG, PNG or WebP. */
	async saveImage(format: TpSaveImageFormat = "svg"): Promise<void> {
		if (this.tune) await this.imageSave.save(format);
	}

	private get exportName() {
		return this.selectedTune?.title?.replace(/[\\/:*?"<>|]/g, "-") || "score";
	}

	/** Save the full selected tune as WAV, without starting playback. */
	async saveAudio(
		format: TpSaveAudioFormat = "wav",
		filename = this.exportName,
	): Promise<boolean> {
		const tune = this.tune;
		if (!tune) return false;
		if (format !== "wav") throw new Error("The score can be exported as WAV.");
		const options = { program: this.instrument, midiTranspose: this.transpose };
		const ready = this.player?.getAudioBuffer();
		const target = await chooseSaveTarget({
			suggestedName: filename + ".wav",
			description: "Wave audio",
			mimeType: "audio/wav",
			extension: ".wav",
		});
		if (!target) return false;
		let buffer = ready;
		if (!buffer && this.useSamples) {
			try {
				abcjs.synth.registerAudioContext();
				const synth = new abcjs.synth.CreateSynth();
				const loaded = await withNetworkTimeout(
					synth.init({
						audioContext: abcjs.synth.activeAudioContext(),
						visualObj: tune,
						options,
						millisecondsPerMeasure: tune.millisecondsPerMeasure(),
					}),
				);
				if (!loaded.error.length) {
					await synth.prime();
					buffer = synth.getAudioBuffer();
				}
			} catch {
				// Fall back to the same sample-free synthesis as offline playback.
			}
		}
		buffer ??= await LocalSynth.renderBuffer(tune, options);
		await saveBlob(encodeWav(buffer), target);
		return true;
	}

	/** Save the selected tune as a Standard MIDI File. */
	async saveMidi(): Promise<void> {
		if (!this.tune) return;
		const file = abcjs.synth.getMidiFile(this.tune, {
			midiOutputType: "binary",
			program: this.instrument,
			midiTranspose: this.transpose,
		});
		const target = await chooseSaveTarget({
			suggestedName: this.exportName + ".mid",
			description: "MIDI sequence",
			mimeType: "audio/midi",
			extension: ".mid",
		});
		if (target)
			await saveBlob(new Blob([file], { type: "audio/midi" }), target);
	}

	private showExportError = () => {
		this.message.textContent = "Unable to save the selected tune.";
	};
	private message = document.createElement("div");
	private control = document.createElement("div");
	private back = document.createElement("tp-icon-button");
	private toggle = document.createElement("tp-icon-button");
	private progress = document.createElement("input");
	private clock = document.createElement("span");
	private events: abcjs.NoteTimingEvent[] = [];
	private duration = 0;
	private offset = 0;
	private paused = false;
	private endsAt = Infinity;
	private sounding = false;
	private tune?: abcjs.TuneObject;
	private player?: abcjs.MidiBuffer | LocalSynth;
	private cursorLine?: SVGLineElement;
	private frame?: number;

	/** Follow abcjs engraving coordinates using elapsed audio time, including after a background tab resumes. */
	private trackNotes(
		context: AudioContext | null,
		events: abcjs.NoteTimingEvent[],
	) {
		this.clearCursor();
		const started = (context?.currentTime ?? 0) - this.offset;
		const svg = this.score.querySelector("svg");
		if (!svg) return;
		const cursor = document.createElementNS(
			"http://www.w3.org/2000/svg",
			"line",
		);
		this.cursorLine = cursor;
		cursor.setAttribute("data-tp-abc-music-cursor", "");
		cursor.setAttribute("aria-hidden", "true");
		svg.append(cursor);
		let index = 0;
		let currentMeasure: string | undefined;
		let active: Element[] = [];
		let hidden: Element[] = [];
		const markEvent = (event: abcjs.NoteTimingEvent) => {
			for (const el of active) el.removeAttribute("data-tp-abc-active");
			const elements = event.elements?.flat() ?? [];
			active = elements.filter((el) => el.matches(".abcjs-note"));
			for (const el of active) el.setAttribute("data-tp-abc-active", "");
			// Prefer the engraved measure ID, which remains stable across systems and repeats.
			const measure =
				elements[0]?.getAttribute("class")?.match(/\babcjs-mm\d+\b/)?.[0] ??
				(event.measureNumber != null
					? "abcjs-mm" + event.measureNumber
					: undefined);
			if (!measure || measure === currentMeasure) return;
			for (const el of hidden) el.removeAttribute("data-tp-abc-previous");
			hidden = currentMeasure
				? Array.from(svg.querySelectorAll("." + currentMeasure))
				: [];
			for (const el of hidden) el.setAttribute("data-tp-abc-previous", "");
			currentMeasure = measure;
		};
		const advance = () => {
			if ((context && !this.sounding) || this.cursorLine !== cursor) return;
			const elapsed = ((context?.currentTime ?? 0) - started) * 1000;
			this.showTime(elapsed / 1000);
			let position: abcjs.NoteTimingEvent | undefined;
			while (index < events.length) {
				const event = events[index];
				if (!event || event.milliseconds > elapsed) break;
				index++;
				if (event.type === "end") {
					this.clearCursor();
					return;
				}
				markEvent(event);
				if (event.left != null && event.top != null && event.height != null)
					position = event;
			}
			if (
				position?.left != null &&
				position.top != null &&
				position.height != null
			) {
				const x = String(position.left - 2);
				cursor.setAttribute("x1", x);
				cursor.setAttribute("x2", x);
				cursor.setAttribute("y1", String(position.top));
				cursor.setAttribute("y2", String(position.top + position.height));
			}
			if (context && index < events.length)
				this.frame = requestAnimationFrame(advance);
		};
		advance();
	}
	private clearCursor() {
		if (this.frame !== undefined) cancelAnimationFrame(this.frame);
		this.frame = undefined;
		for (const el of this.score.querySelectorAll(
			"[data-tp-abc-active],[data-tp-abc-previous]",
		)) {
			el.removeAttribute("data-tp-abc-active");
			el.removeAttribute("data-tp-abc-previous");
		}
		this.cursorLine?.remove();
		this.cursorLine = undefined;
	}
	private request?: AbortController;
	private scriptObserver = new MutationObserver((records) => {
		if (
			!this.src.trim() &&
			!this.hasAttribute("value") &&
			records.some(
				(r) =>
					(r.target instanceof Element
						? r.target
						: r.target.parentElement
					)?.closest(selector)?.parentElement === this ||
					(r.target === this &&
						[...r.addedNodes, ...r.removedNodes].some(
							(n) => n instanceof Element && n.matches(selector),
						)),
			)
		)
			void this.render();
	});

	private retrySamplesAt = 0;
	private get useSamples() {
		return isOnline() && Date.now() >= this.retrySamplesAt;
	}
	private readonly connectionChanged = () => {
		this.retrySamplesAt = 0;
		const wasPlaying = !!this.player && !this.paused;
		if (this.sounding) this.pause();
		const offset = this.offset;
		this.stop();
		this.seek(offset);
		if (wasPlaying) void this.start();
	};
	protected override connectedCallback() {
		super.connectedCallback();
		this.retrySamplesAt = 0;
		window.addEventListener("online", this.connectionChanged);
		window.addEventListener("offline", this.connectionChanged);
		this.score.dataset.score = "";
		this.message.setAttribute("role", "status");
		this.control.dataset.tpAbcPlayer = "";
		this.control.setAttribute("role", "group");
		this.control.setAttribute("aria-label", "Score playback");
		this.back.name = "undo";
		this.back.setAttribute("label", "Return to start");
		this.back.title = "Return to start";
		this.back.onclick = () => this.rewind();
		this.toggle.onclick = () => {
			if (this.sounding) this.pause();
			else void this.start();
		};
		this.progress.type = "range";
		this.progress.min = "0";
		this.progress.step = "any";
		this.progress.oninput = () => this.seek(this.progress.valueAsNumber);
		this.progress.setAttribute("aria-label", "Playback progress");
		this.control.replaceChildren(
			this.back,
			this.toggle,
			this.progress,
			this.clock,
		);
		this.setupSettings();
		this.exports.dataset.tpAbcExports = "";
		this.imageSave.target = this;
		this.audioSave.target = this;
		this.audioSave.format = "wav";
		this.midiSave.name = "midi";
		this.midiSave.library = "languages";
		this.midiSave.setAttribute("title", "Save MIDI");
		this.midiSave.label = "Save MIDI";
		this.midiSave.onclick = () => {
			void this.saveMidi().catch(this.showExportError);
		};
		this.exports.addEventListener("tp-save-image-error", this.showExportError);
		this.exports.addEventListener("tp-save-audio-error", this.showExportError);
		this.exports.replaceChildren(this.imageSave, this.audioSave, this.midiSave);
		this.settingsRow.dataset.tpAbcSettingsRow = "";
		this.settingsRow.replaceChildren(this.settings, this.exports);
		this.picker.dataset.tpAbcBook = "";
		this.picker.replaceChildren("Tune", this.tuneSelect);
		this.tuneSelect.onchange = () => this.selectTune(this.tuneSelect.value);
		this.append(
			this.picker,
			this.score,
			this.control,
			this.settingsRow,
			this.message,
		);
		this.scriptObserver.observe(this, {
			childList: true,
			subtree: true,
			characterData: true,
		});
		void this.render();
	}
	disconnectedCallback() {
		window.removeEventListener("online", this.connectionChanged);
		window.removeEventListener("offline", this.connectionChanged);
		this.scriptObserver.disconnect();
		this.request?.abort();
		this.stop();
	}
	protected attributeChangedCallback(
		name: string,
		old: string | null,
		next: string | null,
	) {
		if (!this.isConnected || !this.contains(this.score) || old === next) return;
		if (name === "tune-id" && this.loadedSource === undefined) return;
		if (name === "transpose" || name === "tablature" || name === "tune-id") {
			void this.render(this.loadedSource);
			return;
		}
		if (name === "instrument") {
			this.stop();
			return;
		}
		if (name === "lite") {
			this.updatePresentation();
			return;
		}
		if (name === "play") {
			if (!this.play) this.stop();
			this.updateControl();
		} else void this.render();
	}
	private updatePresentation() {
		const compact = this.play && this.lite;
		this.progress.hidden = compact;
		this.clock.hidden = compact;
		this.picker.hidden = compact || this.book.length < 2;
		this.control.hidden = !this.play || !this.tune;
		this.settingsRow.hidden = compact || !this.tune;
		this.exports.hidden = this.settingsRow.hidden;
		this.settings.hidden = compact || this.control.hidden;
	}
	private webPrograms?: boolean;
	private updatePrograms() {
		if (this.webPrograms !== this.useSamples) {
			this.webPrograms = this.useSamples;
			this.programs.replaceChildren();
			if (this.useSamples) {
				const names: readonly string[] = abcjs.synth.instrumentIndexToName;
				for (const [program, name] of names.slice(0, 128).entries())
					this.programs.add(
						new Option(
							program + " · " + name.replaceAll("_", " "),
							String(program),
						),
					);
			} else {
				for (const { name, program } of localPrograms.values())
					this.programs.add(new Option(name, String(program)));
			}
		}
		this.programs.value = String(
			this.useSamples
				? this.instrument
				: localPrograms.get(localWave(this.instrument))?.program,
		);
	}
	private updateControl() {
		this.updatePresentation();
		if (this.shift.value !== String(this.transpose))
			this.shift.value = String(this.transpose);
		this.updatePrograms();
		this.tabSelect.value = this.tablature;
		const label = this.sounding ? "Pause" : this.paused ? "Resume" : "Play";
		this.toggle.name = this.sounding ? "pause" : "play";
		this.toggle.title = label;
		this.toggle.setAttribute("label", label);
		this.toggle.disabled = !!this.player && !this.paused && !this.sounding;
		this.showTime(this.offset);
	}
	private showTime(seconds: number) {
		const format = (n: number) =>
			Math.floor(n / 60) + ":" + String(Math.floor(n % 60)).padStart(2, "0");
		this.progress.max = String(this.duration || 1);
		this.progress.valueAsNumber = Math.min(seconds, this.duration);
		this.progress.style.setProperty(
			"--tp-abc-music-position",
			(this.duration
				? (100 * this.progress.valueAsNumber) / this.duration
				: 0) + "%",
		);
		const text =
			format(this.progress.valueAsNumber) + " / " + format(this.duration);
		if (this.clock.textContent !== text) {
			this.clock.textContent = text;
			this.progress.setAttribute("aria-valuetext", text);
		}
	}
	protected override async render(cached?: string) {
		this.loadedSource = cached;
		if (cached === undefined) {
			this.book = [];
			this.selectedTune = undefined;
			this.picker.hidden = true;
			this.tuneSelect.replaceChildren();
		}
		this.request?.abort();
		const request = new AbortController();
		this.request = request;
		this.tune = undefined;
		this.stop();
		this.score.replaceChildren();
		this.message.textContent = "";
		try {
			let source =
				cached ??
				this.getAttribute("value") ??
				Array.from(this.children).find((el) => el.matches(selector))
					?.textContent ??
				"";
			if (cached === undefined && this.src.trim()) {
				this.message.textContent = "Loading score…";
				const response = await fetch(this.src, { signal: request.signal });
				if (!response.ok)
					throw new Error("Unable to load ABC file (" + response.status + ").");
				source = await response.text();
			}
			if (request.signal.aborted) return;
			this.message.textContent = "";
			source = source
				.replace(/\r\n?/g, "\n")
				.replace(/^[ \t]+/gm, "")
				.trim();
			if (!source) return;
			this.loadedSource = source;
			if (cached === undefined) {
				this.book = new abcjs.TuneBook(source).tunes;
				this.updatePresentation();
				const groups = new Map<string, HTMLOptGroupElement>();
				for (const entry of this.book) {
					const header = entry.pure.split(/^K:/m, 1)[0] ?? "";
					const groupName = (header.match(/^G:(.+)$/m) ??
						header.match(/^R:(.+)$/m) ??
						header.match(/^C:(.+)$/m))?.[1]?.trim();
					let group = groupName ? groups.get(groupName) : undefined;
					if (groupName && !group) {
						group = document.createElement("optgroup");
						group.label = groupName;
						groups.set(groupName, group);
						this.tuneSelect.append(group);
					}
					const label = entry.title ? `${entry.id} · ${entry.title}` : entry.id;
					(group ?? this.tuneSelect).append(new Option(label, entry.id));
				}
			}
			const ref = this.getAttribute("tune-id")?.trim();
			this.selectedTune =
				this.book.find((entry) => entry.id === ref) ?? this.book[0];
			this.tuneSelect.value = this.selectedTune?.id ?? "";
			const [tune] = abcjs.renderAbc(
				this.score,
				this.book.length > 1 ? (this.selectedTune?.abc ?? source) : source,
				{
					responsive: "resize",
					visualTranspose: this.transpose,
					tablature:
						this.tablature === "none"
							? undefined
							: this.tablature === "string-quartet"
								? [
										{ instrument: "violin", label: "Violin I" },
										{ instrument: "violin", label: "Violin II" },
										{
											instrument: "violin",
											label: "Viola (%T)",
											tuning: ["C,", "G,", "D", "A"],
										},
										{
											instrument: "violin",
											label: "Cello (%T)",
											tuning: ["C,,", "G,,", "D,", "A,"],
										},
									]
								: [{ instrument: this.tablature }],
					add_classes: true,
				},
			);
			if (!tune?.lines.some((line) => line.staff?.length))
				throw new Error("No music found in ABC source.");
			this.events = new abcjs.TimingCallbacks(tune).noteTimings;
			this.duration = (this.events.at(-1)?.milliseconds ?? 0) / 1000;
			this.tune = tune;
			this.imageSave.filename = this.exportName;
			this.audioSave.filename = this.exportName;
			this.updateControl();
		} catch (e) {
			if (!request.signal.aborted) {
				this.score.replaceChildren();
				this.message.textContent =
					e instanceof Error ? e.message : "Unable to render ABC score.";
			}
		}
	}
	/** Starts the current tune or resumes it after a pause. Call from a user gesture with play enabled. */
	async start(): Promise<void> {
		if (
			!this.play ||
			!this.tune ||
			(this.player && !this.paused) ||
			!this.isConnected
		)
			return;
		const resume = this.paused;
		this.paused = false;
		const player =
			this.player ??
			(this.useSamples ? new abcjs.synth.CreateSynth() : new LocalSynth());
		this.player = player;
		this.updateControl();
		this.message.textContent = "Loading audio…";
		try {
			abcjs.synth.registerAudioContext();
			const context = abcjs.synth.activeAudioContext();
			await context.resume();
			if (this.player !== player) return;
			if (!resume) {
				const loading = player.init({
					audioContext: context,
					visualObj: this.tune,
					millisecondsPerMeasure: this.tune.millisecondsPerMeasure(),
					options: {
						program: this.instrument,
						midiTranspose: this.transpose,
						onEnded: () => {
							if (
								this.player === player &&
								this.sounding &&
								context.currentTime + 0.01 >= this.endsAt
							)
								this.stop();
						},
					},
				});
				if (this.player !== player) return;
				if ("prime" in player) {
					try {
						const result = await withNetworkTimeout<{ error: string[] }>(
							loading,
						);
						if (this.player !== player) return;
						if (result.error?.length)
							throw new Error("Missing instrument samples");
						await player.prime();
					} catch {
						if (this.player !== player) return;
						this.retrySamplesAt = Date.now() + 30_000;
						this.player = undefined;
						await this.start();
						return;
					}
				} else await loading;
			}
			if (this.player !== player) return;
			this.message.textContent = "";
			this.endsAt =
				context.currentTime +
				(player.getAudioBuffer()?.duration ?? this.duration) -
				this.offset;
			if (this.offset >= this.duration) {
				this.offset = 0;
				this.endsAt =
					context.currentTime +
					(player.getAudioBuffer()?.duration ?? this.duration);
				player.seek(0, "seconds");
			} else if (this.offset > 0 || resume) player.seek(this.offset, "seconds");
			this.sounding = true;
			if (resume) player.resume();
			else player.start();
			this.updateControl();
			this.trackNotes(context, this.events);
		} catch {
			if (this.player === player) {
				this.stop();
				this.message.textContent = this.useSamples
					? "Unable to play this score. Check audio support and the connection to the sound library."
					: "Unable to synthesize this score locally.";
			}
		}
	}
	/** Moves the playback position in seconds, preserving the playing or paused state. */
	seek(seconds: number): void {
		if (!this.play || !this.tune || !Number.isFinite(seconds)) return;
		this.offset = Math.max(0, Math.min(seconds, this.duration));
		const player = this.player;
		if (player && this.sounding) {
			const context = abcjs.synth.activeAudioContext();
			player.pause();
			player.seek(this.offset, "seconds");
			if (this.offset < this.duration) {
				this.endsAt =
					context.currentTime +
					(player.getAudioBuffer()?.duration ?? this.duration) -
					this.offset;
				player.resume();
				this.trackNotes(context, this.events);
				return;
			}
			this.sounding = false;
			this.paused = true;
		}
		this.updateControl();
		this.trackNotes(null, this.events);
	}
	/** Pauses the audio and holds the current score position. */
	pause(): void {
		if (!this.player || !this.sounding) return;
		this.sounding = false;
		this.offset = this.player.pause();
		this.paused = true;
		if (this.frame !== undefined) cancelAnimationFrame(this.frame);
		this.updateControl();
	}
	/** Returns to the beginning and waits for Play. */
	rewind(): void {
		this.stop();
	}
	/** Stops playback or cancels a pending start. */
	stop(): void {
		this.paused = false;
		this.offset = 0;
		this.clearCursor();
		const player = this.player;
		this.player = undefined;
		if (player) {
			if (this.sounding) player.stop();
			this.sounding = false;
			this.message.textContent = "";
		}
		this.updateControl();
	}
}
if (!customElements.get("tp-abc-music"))
	customElements.define("tp-abc-music", TpAbcMusic);
declare global {
	interface HTMLElementTagNameMap {
		"tp-abc-music": TpAbcMusic;
	}
}
