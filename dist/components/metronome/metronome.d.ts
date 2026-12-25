/**
 * @module components/metronome
 * @summary Plays regular clicks with an accented first beat.
 */
/**
 * @tp-dependency tp-base
 * @summary Shared base class for tp-* components.
 */
/**
 * @tp-dependency tp-checkbox-list
 * @summary Transforms a list into a group of checkboxes.
 */
/**
 * @tp-dependency tp-divider
 * @summary Visual separator for menus, dropdowns, toolbars, and layouts.
 */
/**
 * @tp-dependency tp-dropdown
 * @summary Dropdown menu component.
 */
/**
 * @tp-dependency tp-fullscreen
 * @summary Fullscreen controller button.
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
 * @tp-dependency tp-numberfield
 * @summary Numeric field with an optional native range slider.
 */
/**
 * @tp-dependency tp-radio-list
 * @summary Transforms a list into a group of radio buttons.
 */
/**
 * @credit tp-utilities https://www.npmjs.com/package/@tp/tp-utilities
 * @summary Shared parsers, games and rendering utilities.
 */
import { type TempoUnit } from "./prompts.js";
import "../fullscreen/fullscreen.js";
import "../icon-button/icon-button.js";
import "../icon/icon.js";
import "../numberfield/numberfield.js";
import "../radio-list/radio-list.js";
import { type TpComponentStyle, TpRenderable } from "../base/base.js";
export type MetronomeSetting = "tempo" | "tempo-unit" | "signature" | "accentuation" | "loop";
/**
 * The custom `<tp-metronome>` element marks a steady pulse and accents the first beat of each measure.
 *
 * @summary Marks a steady pulse and accents the first beat of each measure.
 * @tagname tp-metronome
 * @event tp-metronome-change Emitted when a toolbar control changes a playback setting.
 * @eventdetail tp-metronome-change { name: string, value: string | number | boolean }
 * @attr {number} accentuation = 0.5 - Relative volume of weak beats in a grouped meter, from 0 (silent) to 1 (normal).
 * @attr {number} tempo = 120 - Tempo units per minute, from 1 to 600.
 * @attr {"1/4" | "3/8" | "1/8"} tempo-unit = "1/4" - Note counted by the BPM setting (quarter, dotted quarter or eighth).
 * @attr {string} song = "" - Song title beside the metronome icon. Overrides the prompt sheet title.
 * @attr {string} signature = "4/4" - Time signature, with one click per denominator unit.
 * @attr {string} value = "" - Plain text prompt sheet with optional settings.
 * @attr {string} src = "" - URL of an external plain text prompt sheet.
 * @attr {number} start = 8 - First prompt beat, counting from one. Defaults to the last beat of the second measure.
 * @attr {boolean} loop = false - Repeat the prompt sheet including its count-in after the final measure.
 * @attr {number} gap = 1 - Number of blank beats between prompts. Use 0 for no gap.
 * @attr {number} fade = 500 - Duration of each prompt fade in milliseconds. Use 0 for instant changes.
 * @attr {number} increment = 4 - Default beat count between prompts. Defaults to one measure.
 * @cssprop [--tp-metronome-accentuation-width=18em] Width of the accentuation slider including its label.
 * @cssprop [--tp-metronome-icon-size=2em] Size of the metronome icon.
 * @cssprop [--tp-metronome-prompt-size=clamp(2em, 8vw, 5em)] Size of the current singing prompt.
 * @cssprop [--tp-metronome-tempo-width=10em] Width of the tempo control including its BPM label.
 * @example
 * <tp-metronome tempo="120" signature="4/4"></tp-metronome>
 */
export declare class TpMetronome extends TpRenderable {
    protected static readonly componentStyle: TpComponentStyle;
    private readonly source;
    private sheet;
    private sheetError;
    private attributeMeter?;
    private get meter();
    private loopDisabled;
    private request?;
    private totalBeats;
    private promptIndex;
    private promptBeat;
    private prompt?;
    private entrance?;
    private exit?;
    private position?;
    private context;
    private timer?;
    private indicatorTimer?;
    private lastTime;
    private nextTime;
    private beat;
    private button?;
    private loopButton?;
    private settingsMenu?;
    private settings?;
    private tempoField?;
    private accentField?;
    private unitMenu?;
    private signatureMenu?;
    private readonly signatures;
    private songTitle?;
    private indicator?;
    private error?;
    /** Attributes that update playback and the display. */
    static get observedAttributes(): string[];
    /** Song title displayed beside the metronome icon. */
    get song(): string;
    set song(value: string);
    /** Plain text prompt sheet, overridden by a nonempty src. */
    get value(): string;
    set value(value: string);
    /** External prompt sheet URL. */
    get src(): string;
    set src(value: string);
    /** First prompt beat, counted from one. */
    get start(): number;
    set start(value: number);
    /** Whether to repeat the count-in and prompts after the last measure. */
    get loop(): boolean;
    set loop(value: boolean);
    /** Number of blank beats before the next prompt. */
    get gap(): number;
    set gap(value: number);
    /** Duration of each fade in milliseconds. */
    get fade(): number;
    set fade(value: number);
    /** Default number of beats until the following prompt. */
    get increment(): number;
    set increment(value: number);
    private loadSheet;
    private resetPrompts;
    private get nextPromptBeat();
    private canAnimatePrompt;
    private clearFades;
    private get promptEndBeat();
    private scheduleFadeOut;
    private displayPrompt;
    /** Seconds per denominator note, including silent subdivisions. */
    private get clickInterval();
    /** Note value counted by the tempo. */
    get tempoUnit(): TempoUnit;
    set tempoUnit(value: TempoUnit);
    /** Tempo units per minute. */
    get tempo(): number;
    set tempo(value: number);
    /** Relative gain of the beats between group starts. */
    get accentuation(): number;
    set accentuation(value: number);
    /** Time signature with the number of clicks per measure in the numerator. */
    get signature(): string;
    set signature(value: string);
    /** Whether playback has started. */
    get playing(): boolean;
    /** @internal */
    protected connectedCallback(): void;
    /** @internal */
    disconnectedCallback(): void;
    /** @internal */
    protected attributeChangedCallback(name: string, previous: string | null, value: string | null): void;
    /** Updates the pulse rate without stopping playback. */
    setTempo(value: number): void;
    /** Starts the new meter on the next unscheduled click. */
    setSignature(value: string): void;
    private changeSetting;
    private notifySetting;
    private createSignatureMenu;
    private createMenu;
    /** Starts playback on the first beat. Call from a user gesture. */
    play(): void;
    /** Stops playback and resets the beat counter. */
    stop(): void;
    /** Opens or closes the settings checklist. */
    toggleSettings(): void;
    /** Selects visible controls by comma-separated name. An empty string hides all controls. */
    showSettings(value: string): void;
    /** Toggles fullscreen for this metronome and its prompts. */
    toggleFullscreen(): Promise<void>;
    /** Starts or stops playback. */
    toggle(): void;
    /** Toggles repetition without interrupting the current measure. */
    toggleLoop(): void;
    private syncLoopButton;
    private fail;
    private begin;
    private hasFinishedMeasure;
    private schedule;
    private clickSound;
    private attributeError;
    protected render(): void;
}
declare global {
    interface HTMLElementTagNameMap {
        "tp-metronome": TpMetronome;
    }
}
