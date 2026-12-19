/**
 * @module components/markup-multi-slides
 * @summary presents multi-format pages as a responsive slide deck.
 */
/**
 * @tp-dependency tp-icon-button
 * @summary Accessible icon button component.
 */
/**
 * @tp-dependency tp-markup-multi-pages
 * @summary Multi-page documentation with support for multiple markup languages.
 */
/**
 * @tp-dependency tp-menu
 * @summary Accessible menu component.
 */
/**
 * @tp-dependency tp-numberfield
 * @summary Numeric field with an optional native range slider.
 */
/**
 * @tp-dependency tp-slide-note
 * @summary Collapsible speaker notes with speech playback and presentation docking.
 */
/**
 * @tp-dependency tp-text-to-speech
 * @summary Reads textual component content aloud with the Web Speech API.
 */
import "../icon-button/icon-button.js";
import type { TpComponentStyle } from "../base/base.js";
import { TpMarkupMultiPages } from "../markup-multi-pages/markup-multi-pages.js";
import "../numberfield/numberfield.js";
import "../menu/menu.js";
import "../slide-note/slide-note.js";
import { type SlideAutoMode } from "./slide-playback.js";
/**
 * The custom `<tp-markup-multi-slides>` element presents multi-format pages as a responsive slide deck.
 *
 * @summary Presents multi-format pages as a responsive slide deck.
 * @cssprop [--tp-markup-multi-slides-content-width=65em] Maximum inline size of the slide content area.
 * @cssprop [--tp-markup-multi-slides-content-padding=clamp(1em, 3vw, 3em)] Padding on the two inline edges of the slide content area.
 * @cssprop [--tp-markup-multi-slides-font-size=clamp(1rem, calc(0.65rem + 1.15vw), 2.5rem)] Base font size of the slide content, used to scale its text and em-based dimensions.
 * @cssprop [--tp-markup-multi-slides-title-size=2.488em] Font size of level-one headings in the slide content.
 * @cssprop [--tp-markup-multi-slides-image-height=13em] Maximum height of slide images at viewport widths above 650px.
 * @cssprop [--tp-markup-multi-slides-image-height-small=10em] Maximum height of slide images at viewport widths of 650px or less.
 * @cssprop [--tp-markup-multi-slides-svg-height=22em] Maximum height of SVG illustrations embedded in slide content by tp-include.
 * @attr {"" | "notes" | "timing"} auto = "" - Enables automatic playback controls. notes follows the current tp-text-to-speech[data-slide-notes] and its [trigger=clic] commands; timing advances each progressive step on a clock. Absent or invalid values keep manual navigation.
 * @attr {number} timing = 5000 - Positive integer milliseconds per progressive step in timing mode, also used when notes are absent or finished.
 * @tagname tp-markup-multi-slides
 * @example
 * <tp-markup-multi-slides repository="/docs/components/markup-multi-slides/docs" label="Mixed markup slides"></tp-markup-multi-slides>
 */
export declare class TpMarkupMultiSlides extends TpMarkupMultiPages {
    protected static readonly componentStyle: TpComponentStyle;
    static get observedAttributes(): string[];
    /** Configured playback mode; an empty value preserves manual navigation. */
    get auto(): SlideAutoMode;
    set auto(value: SlideAutoMode);
    /** Milliseconds before revealing the next step or moving to the next slide. */
    get timing(): number;
    set timing(value: number);
    /** Starts or resumes the configured automatic playback after user activation. */
    playAuto(): void;
    /** Freezes the current voice or the remaining clock interval. */
    pauseAuto(): void;
    /** Cancels automatic playback while retaining the current slide and reveals. */
    stopAuto(): void;
    private readonly playback;
    private automaticNavigation;
    private automaticHash;
    private handleAutoRoute;
    protected attributeChangedCallback(name: string): void;
    private handleManualNavigation;
    /** Allocate a distinct datalist for each presentation in the same document. */
    private static nextTicksId;
    /** Stable identifier retained across slide changes. */
    private readonly ticksId;
    private navigationObserver;
    private navigationSyncPending;
    private progressElements;
    private progressSteps;
    private progressIndex;
    private progressPage;
    private revealPreviousSlideOnLoad;
    protected connectedCallback(): void;
    disconnectedCallback(): void;
    private handleKeydown;
    private handleProgressClick;
    private handleProgressContextMenu;
    /** Reveals the next fragment or opens the next slide; returns whether navigation advanced. */
    advanceProgress(): boolean;
    /** Hides the last revealed fragment or opens the previous slide; returns whether navigation moved. */
    rewindProgress(): boolean;
    private goToRelativeSlide;
    private observeNavigation;
    private scheduleNavigationSync;
    private syncNavigation;
    /** Maintain one native tick mark per slide without recreating the slider. */
    private syncSlideTicks;
    private syncProgress;
    private syncAutomatic;
    private syncModeMenu;
    private syncAutoControls;
    private createArrow;
    private updateArrowStates;
    private createCounter;
    /** Shows or hides the note for the current slide. */
    toggleNote(): void;
}
declare global {
    interface HTMLElementTagNameMap {
        "tp-markup-multi-slides": TpMarkupMultiSlides;
    }
}
