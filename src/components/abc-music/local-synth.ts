/**
 * @module components/abc-music/local-synth
 * @summary Sample-free Web Audio playback of abcjs note sequences.
 */
import type abcjs from "abcjs";

const familyWaves = [
	"triangle",
	"sine",
	"sine",
	"triangle",
	"triangle",
	"sawtooth",
	"triangle",
	"sawtooth",
	"square",
	"sine",
	"sawtooth",
	"triangle",
	"sine",
	"triangle",
	"sine",
	"square",
] as const;

/** Local oscillator waveform for a General MIDI program. */
export function localWave(program: number) {
	return familyWaves[Math.floor(program / 8)] ?? "triangle";
}

/** Representative MIDI program for each selectable local waveform. */
export const localPrograms = new Map([
	[localWave(0), { program: 0, name: "Piano" }],
	[localWave(73), { program: 73, name: "Flute" }],
	[localWave(40), { program: 40, name: "Violin" }],
	[localWave(71), { program: 71, name: "Clarinet" }],
]);

// A struck string has strong upper partials, unlike the nearly pure flute tone.
const pianoWaves = new WeakMap<BaseAudioContext, PeriodicWave>();
function pianoWave(context: BaseAudioContext) {
	let wave = pianoWaves.get(context);
	if (!wave) {
		const harmonics = new Float32Array([
			0, 1, 0.58, 0.34, 0.18, 0.12, 0.06, 0.04, 0.02,
		]);
		wave = context.createPeriodicWave(
			new Float32Array(harmonics.length),
			harmonics,
		);
		pianoWaves.set(context, wave);
	}
	return wave;
}

/** Schedule a local voice in a live or offline Web Audio context. */
export function scheduleLocalNote(
	context: BaseAudioContext,
	start: number,
	length: number,
	pitch: number,
	volume: number,
	instrument: number,
	cents = 0,
) {
	const oscillator = context.createOscillator();
	const gain = context.createGain();
	const percussion = instrument === 128;
	const duration = percussion ? Math.min(length, 0.12) : length;
	const wave = localWave(instrument);
	const piano = !percussion && wave === "triangle";
	const flute = wave === "sine";
	if (piano) oscillator.setPeriodicWave(pianoWave(context));
	else oscillator.type = wave;
	oscillator.frequency.value = 440 * 2 ** ((pitch - 69) / 12);
	if (cents) oscillator.detune.value = cents;
	const level = Math.min(1, volume / 127) * 0.12;
	const attack = Math.min(piano ? 0.003 : flute ? 0.055 : 0.008, duration / 3);
	gain.gain.setValueAtTime(0, start);
	gain.gain.linearRampToValueAtTime(level, start + attack);
	if (piano) {
		// Fast hammer attack followed by a softer ringing tail.
		gain.gain.linearRampToValueAtTime(
			level * 0.48,
			start + Math.min(0.09, duration * 0.45),
		);
		gain.gain.linearRampToValueAtTime(
			level * 0.14,
			start + Math.min(0.8, duration * 0.9),
		);
	} else if (flute) {
		gain.gain.linearRampToValueAtTime(
			level * 0.92,
			start + duration - Math.min(0.05, duration / 4),
		);
	} else {
		gain.gain.linearRampToValueAtTime(
			percussion ? level * 0.1 : level * 0.75,
			start + duration * 0.75,
		);
	}
	gain.gain.linearRampToValueAtTime(0, start + duration);
	oscillator.connect(gain).connect(context.destination);
	oscillator.start(start);
	oscillator.stop(start + duration);
	return oscillator;
}

/** Renders the tune's voices and accompaniment locally and plays the resulting buffer. */
export class LocalSynth {
	private context!: AudioContext;
	private buffer?: AudioBuffer;
	private source?: AudioBufferSourceNode;
	private offset = 0;
	private startedAt = 0;
	private onEnded?: () => void;

	/** Synthesize each ABC track with a short envelope and a MIDI-family timbre. */
	async init({
		audioContext,
		visualObj,
		options,
		millisecondsPerMeasure,
	}: abcjs.MidiBufferOptions) {
		if (!audioContext || !visualObj)
			throw new Error("Missing audio context or tune");
		this.context = audioContext;
		this.onEnded = () => options?.onEnded?.(audioContext);
		this.buffer = await LocalSynth.renderBuffer(
			visualObj,
			options,
			millisecondsPerMeasure,
		);

		return { cached: [], loaded: [], error: [] };
	}

	/** Render a complete tune without starting playback or opening a live audio context. */
	static async renderBuffer(
		visualObj: abcjs.TuneObject,
		options: abcjs.MidiBufferOptions["options"],
		millisecondsPerMeasure?: number,
	) {
		const sequence = visualObj.setUpAudio(options ?? {});
		const meter = visualObj.getMeterFraction();
		const wholeNote =
			((millisecondsPerMeasure ??
				visualObj.millisecondsPerMeasure(sequence.tempo)) /
				1000) *
			(meter.den ? meter.den / meter.num : 1);
		const rate = 22050;
		const offline = new OfflineAudioContext(
			1,
			Math.max(1, Math.ceil(sequence.totalDuration * wholeNote * rate)),
			rate,
		);
		for (const track of sequence.tracks) {
			let program = options?.program ?? 0;
			for (const event of track) {
				if (event.cmd === "program") {
					program = event.instrument;
					continue;
				}
				if (event.cmd !== "note" || event.volume <= 0 || event.duration <= 0)
					continue;
				const start = event.start * wholeNote;
				const length = Math.max(
					0.005,
					(event.duration -
						Math.min(event.gap || 0, (event.duration * 2) / 3)) *
						wholeNote,
				);
				const instrument = event.instrument ?? program;
				scheduleLocalNote(
					offline,
					start,
					length,
					event.pitch,
					event.volume,
					instrument,
					"cents" in event && typeof event.cents === "number" ? event.cents : 0,
				);
			}
		}
		return offline.startRendering();
	}
	/** Current rendered audio, used for duration and seeking. */
	getAudioBuffer() {
		return this.buffer;
	}
	/** Plays from the selected offset. */
	start() {
		if (!this.buffer) return;
		const source = this.context.createBufferSource();
		source.buffer = this.buffer;
		source.connect(this.context.destination);
		source.onended = () => {
			if (this.source === source) this.onEnded?.();
		};
		this.source = source;
		this.startedAt = this.context.currentTime - this.offset;
		source.start(0, this.offset);
	}
	/** Pauses and returns the elapsed time in seconds. */
	pause() {
		if (this.source) this.offset = this.context.currentTime - this.startedAt;
		this.stop();
		return this.offset;
	}
	/** Disconnects the active source and cancels its end notification. */
	stop() {
		if (!this.source) return;
		this.source.onended = null;
		this.source.stop();
		this.source.disconnect();
		this.source = undefined;
	}
	/** Sets the offset for the next start. */
	seek(seconds: number) {
		this.offset = seconds;
	}
	/** Resumes from the paused or selected offset. */
	resume() {
		this.start();
	}
}
