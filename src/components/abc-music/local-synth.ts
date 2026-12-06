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
				const oscillator = offline.createOscillator();
				const gain = offline.createGain();
				const percussion = instrument === 128;
				const duration = percussion ? Math.min(length, 0.12) : length;
				oscillator.type = localWave(instrument);
				oscillator.frequency.value = 440 * 2 ** ((event.pitch - 69) / 12);
				if ("cents" in event && typeof event.cents === "number")
					oscillator.detune.value = event.cents;
				const level = Math.min(1, event.volume / 127) * 0.12;
				gain.gain.setValueAtTime(0, start);
				gain.gain.linearRampToValueAtTime(
					level,
					start + Math.min(0.008, duration / 3),
				);
				gain.gain.linearRampToValueAtTime(
					percussion ? level * 0.1 : level * 0.75,
					start + duration * 0.75,
				);
				gain.gain.linearRampToValueAtTime(0, start + duration);
				oscillator.connect(gain).connect(offline.destination);
				oscillator.start(start);
				oscillator.stop(start + duration);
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
