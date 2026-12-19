/**
 * @module components/slide-note
 * @summary Collapsible speaker notes with speech playback and presentation docking.
 */
/**
 * @tp-dependency tp-text-to-speech
 * @summary Reads textual component content aloud with the Web Speech API.
 */
import type { TpComponentStyle } from "../base/base.js";
import { TpTextToSpeech } from "../text-to-speech/text-to-speech.js";
/**
 * The custom `<tp-slide-note>` element displays collapsible speaker notes for a presentation.
 *
 * @tagname tp-slide-note
 * @accessibility Provides a collapsible transcript alongside speech controls.
 * @accessibilityresponsibility Keep the visible notes equivalent to the spoken narration.
 * @cssprop [--tp-slide-note-anchor-bottom=0px (height limit), 4rem (bottom inset)] Distance from the bottom of the viewport to the top of the presentation menu or navigation, measured in pixels at runtime. Without a measurement, the CSS uses 0px to limit note height and 4rem to position a docked note.
 * @summary Displays collapsible speaker notes for a presentation.
 * @attr {boolean} open = false - Expands the notes panel; closing it does not stop narration.
 * @cssprop [--tp-slide-note-width=36rem] Maximum width of a docked note. The note also leaves at least 2rem of the viewport width free.
 * @cssprop [--tp-slide-note-gap=.5rem] Vertical space between a docked note and its presentation menu or navigation anchor.
 * @keyboard {Enter / Space} Expands or collapses the focused notes summary.
 * @example
 * <tp-slide-note legend="Speaker notes" lang="en-GB" show-text="">
 *   <script type="tp/txt">Introduce the idea. [trigger=clic] Explain the next step.</script>
 * </tp-slide-note>
 */
export declare class TpSlideNote extends TpTextToSpeech {
    protected static readonly componentStyle: TpComponentStyle;
    static get observedAttributes(): string[];
    /** Whether the speaker notes are expanded. */
    get open(): boolean;
    set open(value: boolean);
    /** Expands or collapses the notes while keeping narration in its current state. */
    toggleNotes(expanded?: boolean): void;
    private panel;
    private anchor;
    private resizeObserver;
    private deckObserver;
    private frame;
    protected connectedCallback(): void;
    protected attributeChangedCallback(name: string): void;
    /** Keeps the shared speech controls and their source intact inside a native disclosure. */
    protected render(): void;
    private readonly schedulePosition;
    private positionNotes;
    disconnectedCallback(): void;
}
declare global {
    interface HTMLElementTagNameMap {
        "tp-slide-note": TpSlideNote;
    }
}
