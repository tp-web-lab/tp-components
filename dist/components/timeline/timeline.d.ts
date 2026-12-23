/**
 * @module components/timeline
 * @summary Chronological events arranged around a timeline.
 */
/**
 * @tp-dependency tp-base
 * @summary Shared base class for tp-* components.
 */
/**
 * @tp-dependency tp-button
 * @summary Button component that supports native button and link rendering.
 */
/**
 * @tp-dependency tp-callout
 * @summary Callout component for highlighted contextual content.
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
 * @tp-dependency tp-slider
 * @summary Arranges content in a horizontally or vertically scrollable strip.
 */
/**
 * @credit tp-utilities https://www.npmjs.com/package/@tp/tp-utilities
 * @summary Shared parsers, games and rendering utilities.
 */
/**
 * @credit DOMPurify https://github.com/cure53/DOMPurify
 * @summary HTML sanitization.
 */
import { type TpComponentStyle, TpRenderable } from "../base/base.js";
import "../button/button.js";
import "../callout/callout.js";
import "../icon/icon.js";
import "../slider/slider.js";
import "../icon-button/icon-button.js";
/** Axis along which events are arranged. */
export type TpTimelineOrientation = "vertical" | "horizontal";
/**
 * The custom `<tp-timeline>` element arranges chronological events on a vertical or horizontal timeline.
 *
 * @summary Arranges chronological events on a vertical or horizontal timeline.
 * @tagname tp-timeline
 * @attr {boolean} interactive = false - Displays definition-list entries one at a time with a date navigator.
 * @attr {string} orientation = "horizontal" - Explicit axis. The player defaults to vertical when the viewport or component is 768 px wide or narrower.
 * @attr {string} src = "" - URL of TimelineJS JSON or CSV data, or HTML, AsciiDoc, LaTeX, Markdown or reStructuredText timeline entries.
 * @attr {string} value = "" - Inline TimelineJS JSON or CSV data.
 * @keyboard {ArrowUp / ArrowDown} Selects the previous or next date in a vertical player.
 * @keyboard {Home / End} Selects the first or last event on the date strip or the focused axis.
 * @accessibility Presents events as an ordered list in author order; decorative markers are hidden from assistive technology.
 * @keyboard {Tab} Focuses the horizontal event list and any interactive event content.
 * @keyboard {ArrowLeft / ArrowRight} Selects an adjacent event on the horizontal player axis or scrolls the focused static horizontal list.
 * @example
 * <tp-timeline>
 *   <dl>
 *     <dt>Time</dt><dd>09:00</dd>
 *     <dt>Icon</dt><dd><tp-icon name="home"></tp-icon></dd>
 *     <dt>Title</dt><dd>Welcome</dd>
 *     <dt>Content</dt><dd>Meet the team and explore the project.</dd>
 *   </dl>
 *   <dl>
 *     <dt>Time</dt><dd>10:00</dd>
 *     <dt>Title</dt><dd>Workshop</dd>
 *     <dt>Content</dt><dd>Build your first component together.</dd>
 *   </dl>
 *   <dl>
 *     <dt>Time</dt><dd>12:00</dd>
 *     <dt>Title</dt><dd>Closing session</dd>
 *   </dl>
 * </tp-timeline>
 */
export declare class TpTimeline extends TpRenderable {
    protected static readonly componentStyle: TpComponentStyle;
    /** Watches for event lists supplied after connection. */
    private readonly observer;
    /** Attributes whose changes affect the layout. */
    static get observedAttributes(): string[];
    /** Returns the axis, falling back to horizontal for unknown values. */
    get orientation(): TpTimelineOrientation;
    /** Changes the timeline axis without recreating event content. */
    set orientation(value: TpTimelineOrientation);
    /** Installs shared styles and converts the author-provided event lists. */
    protected connectedCallback(): void;
    /** Stops watching detached content; connection resumes observation. */
    disconnectedCallback(): void;
    /** Scrolls only the focused horizontal list, leaving nested controls untouched. */
    private readonly handleKeydown;
    /** Scrolls the horizontal timeline by one keyboard step. */
    scrollPage(direction: 1 | -1): void;
    /** Reflects layout changes while retaining event nodes and their state. */
    protected attributeChangedCallback(): void;
    /** Applies the effective orientation and makes horizontal overflow keyboard-scrollable. */
    private updateOrientation;
    private request?;
    private dateResize?;
    private panel?;
    private stage?;
    private slides;
    private current;
    private mediaBase;
    private sourceKey?;
    /** Zero-based selected slide, or -1 outside the data player. */
    get selectedIndex(): number;
    /** Inline TimelineJS JSON or CSV. */
    get value(): string;
    set value(data: string);
    private get locale();
    /** Displays the authored events one at a time. */
    get interactive(): boolean;
    set interactive(value: boolean);
    private syncPlayer;
    /** Keep every slide in the same grid cell to reserve the tallest intrinsic height. */
    private createSlide;
    private selectWithKey;
    private enableCursor;
    /** Selects a data slide by its chronological index. */
    selectEvent(index: number): void;
    private alignDate;
    /** Selects the preceding slide when available. */
    previousEvent(): void;
    /** Selects the following slide when available. */
    nextEvent(): void;
    /** Consumes complete event lists and retains invalid author content with a diagnostic. */
    protected render(): void;
}
declare global {
    interface HTMLElementTagNameMap {
        "tp-timeline": TpTimeline;
    }
}
