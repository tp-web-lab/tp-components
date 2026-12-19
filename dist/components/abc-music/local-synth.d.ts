/**
 * @module components/abc-music/local-synth
 * @summary Sample-free Web Audio playback of abcjs note sequences.
 */
import type abcjs from "abcjs";
/** Local oscillator waveform for a General MIDI program. */
export declare function localWave(program: number): "triangle" | "square" | "sawtooth" | "sine";
/** Representative MIDI program for each selectable local waveform. */
export declare const localPrograms: Map<"triangle" | "square" | "sawtooth" | "sine", {
    program: number;
    name: string;
}>;
/** Schedule a local voice in a live or offline Web Audio context. */
export declare function scheduleLocalNote(context: BaseAudioContext, start: number, length: number, pitch: number, volume: number, instrument: number, cents?: number): OscillatorNode;
/** Renders the tune's voices and accompaniment locally and plays the resulting buffer. */
export declare class LocalSynth {
    private context;
    private buffer?;
    private source?;
    private offset;
    private startedAt;
    private onEnded?;
    /** Synthesize each ABC track with a short envelope and a MIDI-family timbre. */
    init({ audioContext, visualObj, options, millisecondsPerMeasure, }: abcjs.MidiBufferOptions): Promise<{
        cached: never[];
        loaded: never[];
        error: never[];
    }>;
    /** Render a complete tune without starting playback or opening a live audio context. */
    static renderBuffer(visualObj: abcjs.TuneObject, options: abcjs.MidiBufferOptions["options"], millisecondsPerMeasure?: number): Promise<AudioBuffer>;
    /** Current rendered audio, used for duration and seeking. */
    getAudioBuffer(): AudioBuffer | undefined;
    /** Plays from the selected offset. */
    start(): void;
    /** Pauses and returns the elapsed time in seconds. */
    pause(): number;
    /** Disconnects the active source and cancels its end notification. */
    stop(): void;
    /** Sets the offset for the next start. */
    seek(seconds: number): void;
    /** Resumes from the paused or selected offset. */
    resume(): void;
}
