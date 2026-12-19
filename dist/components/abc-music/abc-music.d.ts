/**
 * @module components/abc-music
 * @summary Sheet music from ABC notation with optional playback.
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
 * @tp-dependency tp-save-audio
 * @summary Downloads an anchored audio as MP3, OGG or WAV.
 */
/**
 * @tp-dependency tp-save-image
 * @summary Downloads an anchored image as SVG, PNG or WebP.
 */
import "../numberfield/numberfield.js";
import "../save-image/save-image.js";
import "../save-audio/save-audio.js";
import { TpRenderable } from "../base/base.js";
import type { TpSaveAudioFormat } from "../save-audio/save-audio.js";
import type { TpSaveImageFormat } from "../save-image/save-image.js";
import "../icon-button/icon-button.js";
declare const tunings: readonly ["guitar", "mandolin", "violin", "fiddle", "string-quartet"];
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
export declare class TpAbcMusic extends TpRenderable {
    protected static readonly componentStyle: {
        id: string;
        cssText: string;
    };
    static get observedAttributes(): string[];
    /** Whether to show only the two transport buttons when playback is enabled. */
    get lite(): boolean;
    set lite(value: boolean);
    /** Inline ABC notation. */
    get value(): string;
    set value(v: string);
    /** URL of the external score. */
    get src(): string;
    set src(v: string);
    /** Enables playback. */
    get play(): boolean;
    set play(v: boolean);
    /** Show a vertical cursor and highlight the sounding notes and their lyrics in the brand color during playback. */
    get cursor(): boolean;
    set cursor(value: boolean);
    /** Hide the most recently completed measure during playback. */
    get hideMeasure(): boolean;
    set hideMeasure(value: boolean);
    /** Default General MIDI program (0–127). Invalid values fall back to acoustic grand piano. */
    get instrument(): number;
    set instrument(program: number);
    /** Signed transposition in semitones. */
    get transpose(): number;
    set transpose(value: number);
    /** Tablature preset for a single staff or a string quartet. A bare attribute selects guitar. */
    get tablature(): "none" | (typeof tunings)[number];
    set tablature(name: "none" | (typeof tunings)[number]);
    private book;
    private selectedTune?;
    private picker;
    private tuneSelect;
    /** References and titles in source order for the loaded tune book. */
    get tunes(): ReadonlyArray<{
        id: string;
        title: string;
    }>;
    /** Effective X: reference, or the requested reference before the source loads. */
    get tuneId(): string;
    set tuneId(id: string | number);
    /** Selects a tune by its X: reference. Unknown references select the first tune. */
    selectTune(id: string | number): void;
    private tabSelect;
    private settingsRow;
    private settings;
    private shift;
    private programs;
    private loadedSource?;
    private setupSettings;
    private score;
    private exports;
    private imageSave;
    private audioSave;
    private midiSave;
    /** Synthesized audio is available as PCM WAV. */
    readonly audioFormats: readonly ["wav"];
    /** Export the full engraved score with its intrinsic dimensions. */
    exportSvg(): string;
    /** Save the currently displayed partition as SVG, PNG or WebP. */
    saveImage(format?: TpSaveImageFormat): Promise<void>;
    private get exportName();
    /** Save the full selected tune as WAV, without starting playback. */
    saveAudio(format?: TpSaveAudioFormat, filename?: string): Promise<boolean>;
    /** Save the selected tune as a Standard MIDI File. */
    saveMidi(): Promise<void>;
    private showExportError;
    private message;
    private control;
    private back;
    private toggle;
    private progress;
    private clock;
    private events;
    private duration;
    private offset;
    private paused;
    private endsAt;
    private sounding;
    private tune?;
    private player?;
    private cursorLine?;
    private frame?;
    /** Follow abcjs engraving coordinates using elapsed audio time, including after a background tab resumes. */
    private trackNotes;
    private clearCursor;
    private request?;
    private scriptObserver;
    private retrySamplesAt;
    private get useSamples();
    private readonly connectionChanged;
    protected connectedCallback(): void;
    disconnectedCallback(): void;
    protected attributeChangedCallback(name: string, old: string | null, next: string | null): void;
    private updatePresentation;
    private webPrograms?;
    private updatePrograms;
    private updateControl;
    private showTime;
    protected render(cached?: string): Promise<void>;
    /** Starts the current tune or resumes it after a pause. Call from a user gesture with play enabled. */
    start(): Promise<void>;
    /** Moves the playback position in seconds, preserving the playing or paused state. */
    seek(seconds: number): void;
    /** Pauses the audio and holds the current score position. */
    pause(): void;
    /** Returns to the beginning and waits for Play. */
    rewind(): void;
    /** Stops playback or cancels a pending start. */
    stop(): void;
}
declare global {
    interface HTMLElementTagNameMap {
        "tp-abc-music": TpAbcMusic;
    }
}
export {};
