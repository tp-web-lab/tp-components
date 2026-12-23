/**
 * @module components/slide-control
 * @summary Presentation mode selector and speaker note controls.
 */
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
import { type TpComponentStyle, TpRenderable } from "../base/base.js";
import "../dropdown/dropdown.js";
import "../icon-button/icon-button.js";
import "../slide-note/slide-note.js";
import { type SlidePlaybackState } from "../markup-multi-slides/slide-playback.js";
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
export declare class TpSlideControl extends TpRenderable {
    protected static readonly componentStyle: TpComponentStyle;
    private static serial;
    private readonly uid;
    private readonly menu;
    private readonly trigger;
    private readonly playButton;
    private readonly stopButton;
    private note;
    private slidePanel;
    private frame;
    private activeNotes;
    private upcoming?;
    private prepared;
    private advancing;
    private advance?;
    private readonly playback;
    private readonly observer;
    static get observedAttributes(): string[];
    get value(): Mode;
    set value(value: Mode);
    get timing(): number;
    set timing(n: number);
    private get deck();
    protected connectedCallback(): void;
    disconnectedCallback(): void;
    protected attributeChangedCallback(): void;
    protected render(): void;
    private syncTrigger;
    private focusButton;
    /** Opens or closes the presentation menu. */
    toggleMenu(): void;
    private activate;
    /** Selects a playback mode without starting playback. */
    selectMode(value: Mode): void;
    /** Toggles the note independently of playback. */
    toggleNote(): void;
    /** Starts or resumes timed or narrated playback. */
    playAuto(): void;
    /** Suspends playback. */
    pauseAuto(): void;
    /** Cancels playback without moving the presentation. */
    stopAuto(): void;
    /** @internal Reflect the multi-slides host without changing the route. */
    syncSlides(value: Mode, state: SlidePlaybackState, note: HTMLDetailsElement | HTMLElementTagNameMap["tp-slide-note"] | null): void;
    private paintTransport;
    private paintNote;
    private sameNotes;
    private createReader;
    private discardUpcoming;
    private prepareUpcoming;
    /** @internal Called by the optional Beamer integration after each navigation. */
    syncBeamer(frame: HTMLElement, advance: () => boolean, upcoming?: () => HTMLElement[]): void;
    private syncReader;
}
declare global {
    interface HTMLElementTagNameMap {
        "tp-slide-control": TpSlideControl;
    }
}
export {};
