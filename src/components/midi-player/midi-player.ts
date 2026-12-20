/**
 * @module components/midi-player
 * @summary Plays Standard MIDI files with local Web Audio synthesis.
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
 * @credit tp-utilities https://www.npmjs.com/package/@tp/tp-utilities
 * @summary Shared parsers, games and rendering utilities.
 */
// tp-docgen:dependencies:end

import { fetchSourceFile } from "../../utilities/source-file.js";
import {
	localPrograms,
	localWave,
	scheduleLocalNote,
} from "../abc-music/local-synth.js";
import { type TpComponentStyle, TpRenderable } from "../base/base.js";
import "../icon-button/icon-button.js";
import "../numberfield/numberfield.js";
import { parseMidi } from "./midi.js";
import style from "./midi-player.css?inline";

function clock(seconds: number) {
	return (
		Math.floor(seconds / 60) +
		":" +
		String(Math.floor(seconds % 60)).padStart(2, "0")
	);
}

function bounded(value: number, min: number, max: number, fallback: number) {
	return Number.isFinite(value)
		? Math.min(max, Math.max(min, Math.round(value)))
		: fallback;
}

/**
 * The custom `<tp-midi-player>` element plays MIDI files in the browser with adjustable tempo, instrument and transposition.
 *
 * @summary Plays MIDI files in the browser with adjustable tempo, instrument and transposition.
 * @tagname tp-midi-player
 * @accessibility Exposes a labelled playback position control with a textual time value.
 * @accessibilityresponsibility Identify the recording and provide a textual description of the musical example.
 * @attr {string} src = "" - URL of a Standard MIDI file in format 0 or 1.
 * @attr {boolean} lite = false - Hide the instrument, tempo and transposition controls.
 * @attr {number} tempo = 100 - Playback speed as a percentage of the original tempo, from 25 to 300.
 * @attr {number} instrument = -1 - General MIDI program from 0 to 127, or -1 to follow the file.
 * @attr {number} transpose = 0 - Pitch shift in semitones from -48 to 48.
 * @example
 * <tp-midi-player src="/docs/components/midi-player/examples/frere-jacques.mid"></tp-midi-player>
 */
export class TpMidiPlayer extends TpRenderable {
	protected static override readonly componentStyle: TpComponentStyle = {
		id: "tp-midi-player-styles",
		cssText: style,
	};
	static get observedAttributes() {
		return [
			...TpRenderable.observedAttributes,
			"src",
			"tempo",
			"instrument",
			"transpose",
			"lite",
		];
	}
	private request?: AbortController;
	private score?: ReturnType<typeof parseMidi>;
	private context?: AudioContext;
	private voices = new Set<OscillatorNode>();
	private timer?: number;
	private generation = 0;
	private offset = 0;
	private started = 0;
	private rate = 1;
	private next = 0;
	private back = document.createElement("tp-icon-button");
	private toggle = document.createElement("tp-icon-button");
	private progress = document.createElement("tp-numberfield");
	private time = document.createElement("span");
	private programs = document.createElement("select");
	private fileProgram = new Option("From file", "-1");
	private speed = document.createElement("tp-numberfield");
	private shift = document.createElement("tp-numberfield");
	private status = document.createElement("span");

	get src() {
		return this.getAttribute("src") ?? "";
	}
	set src(value: string) {
		this.setAttribute("src", value);
	}
	get lite() {
		return this.hasAttribute("lite");
	}
	set lite(value: boolean) {
		this.toggleAttribute("lite", value);
	}
	get tempo() {
		return bounded(Number(this.getAttribute("tempo") || 100), 25, 300, 100);
	}
	set tempo(value: number) {
		this.setAttribute("tempo", String(bounded(value, 25, 300, 100)));
	}
	get instrument() {
		return bounded(Number(this.getAttribute("instrument") || -1), -1, 127, -1);
	}
	set instrument(value: number) {
		this.setAttribute("instrument", String(bounded(value, -1, 127, -1)));
	}
	get transpose() {
		return bounded(Number(this.getAttribute("transpose")), -48, 48, 0);
	}
	set transpose(value: number) {
		this.setAttribute("transpose", String(bounded(value, -48, 48, 0)));
	}
	/** Length in seconds at the file's original tempo. */
	get duration() {
		return this.score?.duration ?? 0;
	}
	/** Whether playback is active. */
	get playing() {
		return this.timer !== undefined;
	}
	/** Playhead in seconds on the original timeline. */
	get currentTime() {
		return this.playing && this.context
			? Math.min(
					this.duration,
					this.offset + (this.context.currentTime - this.started) * this.rate,
				)
			: this.offset;
	}

	protected override connectedCallback() {
		super.connectedCallback();
		if (!this.contains(this.toggle)) this.render();
		void this.loadFile();
	}
	disconnectedCallback() {
		this.request?.abort();
		this.pause();
		void this.context?.close();
		this.context = undefined;
	}
	protected attributeChangedCallback(name: string) {
		if (!this.isConnected || !this.contains(this.toggle)) return;
		if (name === "src") {
			void this.loadFile();
			return;
		}
		if (name === "tempo" || name === "transpose" || name === "instrument") {
			this.syncSettings();
			if (this.playing) this.seek(this.currentTime);
			else this.refresh();
		}
	}
	protected override render() {
		const bar = document.createElement("div");
		bar.className = "tp-midi-transport";
		this.back.setAttribute("name", "undo");
		this.back.setAttribute("label", "Return to start");
		this.back.onclick = () => this.rewind();
		this.toggle.onclick = () => void this.togglePlayback();
		this.progress.range = true;
		this.progress.min = "0";
		this.progress.step = "any";
		this.progress.setAttribute("aria-label", "Playback position");
		this.progress.oninput = () => this.seek(Number(this.progress.value));
		bar.append(this.back, this.toggle, this.progress, this.time);
		const settings = document.createElement("div");
		settings.className = "tp-midi-settings";
		const label = document.createElement("label");
		this.programs.setAttribute("aria-label", "Instrument");
		label.append("Instrument", this.programs);
		this.programs.add(this.fileProgram);
		for (const { program, name } of localPrograms.values())
			this.programs.add(new Option(name, String(program)));
		this.programs.onchange = () => {
			this.instrument = Number(this.programs.value);
		};
		for (const [field, title, min, max] of [
			[this.speed, "Tempo (%)", "25", "300"],
			[this.shift, "Transpose (semitones)", "-48", "48"],
		] as const) {
			field.setAttribute("label", title);
			field.setAttribute("min", min);
			field.setAttribute("max", max);
			field.setAttribute("step", "1");
		}
		this.speed.onchange = () => {
			this.tempo = Number(this.speed.value);
		};
		this.shift.onchange = () => {
			this.transpose = Number(this.shift.value);
		};
		settings.append(label, this.speed, this.shift);
		this.status.setAttribute("role", "status");
		this.replaceChildren(bar, settings, this.status);
		this.syncSettings();
	}
	private syncSettings() {
		this.speed.value = String(this.tempo);
		this.shift.value = String(this.transpose);
		this.programs.value = String(
			this.instrument < 0
				? -1
				: localPrograms.get(localWave(this.instrument))?.program,
		);
	}
	private async loadFile() {
		this.request?.abort();
		this.pause();
		this.score = undefined;
		this.fileProgram.text = "From file";
		this.offset = 0;
		this.refresh();
		this.status.textContent = "";
		if (!this.src.trim()) return;
		const request = new AbortController();
		this.request = request;
		this.status.textContent = "Loading MIDI…";
		try {
			const response = await fetchSourceFile(
				this.src,
				{ signal: request.signal },
				this,
			);
			if (!response.ok)
				throw Error(`Unable to load MIDI file (${response.status}).`);
			const bytes = new Uint8Array(await response.arrayBuffer());
			if (request.signal.aborted) return;
			this.score = parseMidi(bytes);
			const first = this.score.notes[0];
			if (
				first &&
				first.instrument !== 128 &&
				this.score.notes.every((note) => note.instrument === first.instrument)
			) {
				const sound = localPrograms.get(localWave(first.instrument));
				if (sound) this.fileProgram.text = `From file (${sound.name})`;
			}
			this.status.textContent = "";
			this.refresh();
		} catch (error) {
			if (!request.signal.aborted)
				this.status.textContent =
					error instanceof Error ? error.message : "Unable to load MIDI file.";
		}
	}
	/** Start or resume playback from a user gesture. */
	async play(): Promise<void> {
		if (!this.score || !this.isConnected || this.playing) return;
		const generation = ++this.generation;
		try {
			this.context ??= new AudioContext();
			const context = this.context;
			await context.resume();
			if (generation !== this.generation) return;
			if (this.offset >= this.duration) this.offset = 0;
			this.status.textContent = "";
			this.begin(context);
		} catch {
			if (generation === this.generation) {
				this.pause();
				this.status.textContent = "Unable to start Web Audio.";
			}
		}
	}
	/** Switch between playback and pause. */
	async togglePlayback(): Promise<void> {
		if (this.playing) this.pause();
		else await this.play();
	}
	/** Pause while retaining the current position. */
	pause() {
		this.generation++;
		this.offset = this.currentTime;
		window.clearInterval(this.timer);
		this.timer = undefined;
		for (const voice of this.voices) voice.stop();
		this.voices.clear();
		this.refresh();
	}
	/** Return to the beginning and stop playback. */
	rewind() {
		this.pause();
		this.offset = 0;
		this.refresh();
	}
	/** Set the playhead in seconds relative to the original score. */
	seek(seconds: number) {
		if (!this.score || !Number.isFinite(seconds)) return;
		const resume = this.playing;
		this.pause();
		this.offset = Math.min(this.duration, Math.max(0, seconds));
		if (resume && this.context && this.offset < this.duration)
			this.begin(this.context);
		else this.refresh();
	}
	private begin(context: AudioContext) {
		this.started = context.currentTime;
		this.rate = this.tempo / 100;
		this.next = 0;
		this.timer = window.setInterval(() => this.schedule(context), 50);
		this.schedule(context);
	}
	// Schedule a short window so edits and seeks do not queue an entire file.
	private schedule(context: AudioContext) {
		const score = this.score;
		if (!score) return;
		const now = this.currentTime;
		if (now >= score.duration) {
			this.pause();
			return;
		}
		while (this.next < score.notes.length) {
			const note = score.notes[this.next];
			if (!note || note.start > now + 0.2 * this.rate) break;
			this.next++;
			if (note.end <= now || this.voices.size >= 256) continue;
			const start = Math.max(now, note.start);
			const program =
				this.instrument < 0 || note.instrument === 128
					? note.instrument
					: this.instrument;
			const pitch = note.pitch + (program === 128 ? 0 : this.transpose);
			if (pitch < 0 || pitch > 127) continue;
			const voice = scheduleLocalNote(
				context,
				this.started + (start - this.offset) / this.rate,
				(note.end - start) / this.rate,
				pitch,
				note.volume,
				program,
			);
			this.voices.add(voice);
			voice.onended = () => this.voices.delete(voice);
		}
		this.refresh();
	}
	private refresh() {
		const time = this.currentTime;
		const rate = this.tempo / 100;
		const label = this.playing ? "Pause" : "Play";
		if (this.toggle.getAttribute("label") !== label) {
			this.toggle.setAttribute("name", this.playing ? "pause" : "play");
			this.toggle.setAttribute("label", label);
			this.toggle.title = label;
		}
		this.toggle.toggleAttribute("disabled", !this.score);
		this.back.toggleAttribute("disabled", !this.score);
		this.progress.disabled = !this.score;
		const maximum = String(this.duration || 1);
		if (this.progress.max !== maximum) this.progress.max = maximum;
		this.progress.value = String(time);
		const text = `${clock(time / rate)} / ${clock(this.duration / rate)}`;
		if (this.time.textContent !== text) {
			this.time.textContent = text;
			this.progress
				.querySelector('input[type="range"]')
				?.setAttribute("aria-valuetext", text);
		}
	}
}
if (!customElements.get("tp-midi-player"))
	customElements.define("tp-midi-player", TpMidiPlayer);
