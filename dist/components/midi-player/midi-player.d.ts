/**
 * @module components/midi-player
 * @summary Plays Standard MIDI files with local Web Audio synthesis.
 */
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
import { type TpComponentStyle, TpRenderable } from "../base/base.js";
import "../icon-button/icon-button.js";
import "../numberfield/numberfield.js";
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
export declare class TpMidiPlayer extends TpRenderable {
    protected static readonly componentStyle: TpComponentStyle;
    static get observedAttributes(): string[];
    private request?;
    private score?;
    private context?;
    private voices;
    private timer?;
    private generation;
    private offset;
    private started;
    private rate;
    private next;
    private back;
    private toggle;
    private progress;
    private time;
    private programs;
    private fileProgram;
    private speed;
    private shift;
    private status;
    get src(): string;
    set src(value: string);
    get lite(): boolean;
    set lite(value: boolean);
    get tempo(): number;
    set tempo(value: number);
    get instrument(): number;
    set instrument(value: number);
    get transpose(): number;
    set transpose(value: number);
    /** Length in seconds at the file's original tempo. */
    get duration(): number;
    /** Whether playback is active. */
    get playing(): boolean;
    /** Playhead in seconds on the original timeline. */
    get currentTime(): number;
    protected connectedCallback(): void;
    disconnectedCallback(): void;
    protected attributeChangedCallback(name: string): void;
    protected render(): void;
    private syncSettings;
    private loadFile;
    /** Start or resume playback from a user gesture. */
    play(): Promise<void>;
    /** Switch between playback and pause. */
    togglePlayback(): Promise<void>;
    /** Pause while retaining the current position. */
    pause(): void;
    /** Return to the beginning and stop playback. */
    rewind(): void;
    /** Set the playhead in seconds relative to the original score. */
    seek(seconds: number): void;
    private begin;
    private schedule;
    private refresh;
}
