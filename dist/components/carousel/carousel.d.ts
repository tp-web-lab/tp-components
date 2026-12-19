/**
 * @module components/carousel
 * @summary Displays images one at a time in a horizontal or vertical carousel.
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
 * @tp-dependency tp-slider
 * @summary Arranges content in a horizontally or vertically scrollable strip.
 */
import { type TpComponentStyle, TpRenderable } from "../base/base.js";
import "../icon-button/icon-button.js";
import "../slider/slider.js";
/**
 * The custom `<tp-carousel>` element displays images one at a time in a horizontal or vertical carousel.
 *
 * @summary Displays images one at a time in a horizontal or vertical carousel.
 * @tagname tp-carousel
 * @cssprop [--tp-carousel-slide-gap=0px] Space between carousel slides.
 * @attr {"horizontal" | "vertical"} orientation = "horizontal" - Direction of image navigation.
 * @attr {string} height = "20rem" - Height of the image viewport, in CSS units.
 * @attr {number} index = 0 - Zero-based index of the selected image, clamped to the available images.
 * @attr {string} bg-color = "transparent" - Viewport background: a CSS color, brand, neutral or a CSS variable.
 * @attr {"none" | "start-to-end" | "end-to-start"} transition = "none" - Full slide travel direction; follows reading direction horizontally and runs top/bottom vertically.
 * @attr {boolean} hide-controls = false - Hides both navigation buttons and the image counter.
 * @attr {number} auto = 0 - Automatic looping interval in milliseconds; zero disables automatic navigation.
 * @attr {boolean} loop = false - Lets Previous and Next wrap between the first and last images.
 * @event tp-carousel-change Emitted when the selected image changes.
 * @eventdetail tp-carousel-change { index: number; count: number }
 * @keyboard {ArrowLeft / ArrowRight} Selects the previous or next image in horizontal mode when the image viewport is focused.
 * @keyboard {ArrowUp / ArrowDown} Selects the previous or next image in vertical mode when the image viewport is focused.
 * @keyboard {Home / End} Selects the first or last image when the image viewport is focused.
 * @keyboard {Tab} Moves focus between the image viewport and available navigation buttons.
 * @accessibility Provides a labelled carousel, keyboard navigation, native touch scrolling and a live image counter; respects reduced-motion preferences.
 * @accessibilityresponsibility Supply meaningful alternative text for every image and an aria-label that identifies the gallery.
 * @see tp-slider - Provides the scrollable strip used by the carousel.
 * @example
 * <tp-carousel aria-label="Outdoor activities" height="18rem">
 *   <img src="/docs/medias/images/canoe.svg" alt="Canoe">
 *   <img src="/docs/medias/images/basketball.svg" alt="Basketball">
 *   <img src="/docs/medias/images/walking-shoe.svg" alt="Walking shoe">
 * </tp-carousel>
 */
export declare class TpCarousel extends TpRenderable {
    protected static readonly componentStyle: TpComponentStyle;
    private viewport;
    private controls;
    private previousButton;
    private nextButton;
    private counter;
    private activeIndex;
    private reflecting;
    private resizeObserver;
    private mutationObserver;
    private layoutFrame;
    private scrollFrame;
    private transitionAnimation;
    private hovered;
    private autoDeadline;
    private autoRemaining;
    private autoTimer;
    static get observedAttributes(): string[];
    get orientation(): "horizontal" | "vertical";
    set orientation(value: "horizontal" | "vertical");
    get height(): string;
    set height(value: string);
    get index(): number;
    set index(value: number);
    get loop(): boolean;
    set loop(value: boolean);
    /** Background color of the image viewport. */
    get bgColor(): string;
    set bgColor(value: string);
    /** Direction of the full traversal animation. */
    get transition(): "none" | "start-to-end" | "end-to-start";
    set transition(value: "none" | "start-to-end" | "end-to-start");
    private cancelTransition;
    private animateSelection;
    /** Whether navigation buttons and the counter are hidden. */
    get hideControls(): boolean;
    set hideControls(value: boolean);
    /** Automatic looping interval in milliseconds, or zero when disabled. */
    get auto(): number;
    set auto(value: number);
    private stopAuto;
    private scheduleAuto;
    private syncAuto;
    private readonly handleMouseEnter;
    private readonly handleMouseLeave;
    /** Number of images in the carousel. */
    get count(): number;
    private get slides();
    protected connectedCallback(): void;
    disconnectedCallback(): void;
    protected attributeChangedCallback(): void;
    /** Selects the previous image, wrapping when loop is enabled. */
    previous(): void;
    /** Selects the next image, wrapping when loop is enabled. */
    next(): void;
    /** Selects an image by its zero-based index. */
    goTo(index: number): void;
    private step;
    private ensureControls;
    private collectImages;
    protected render(): void;
    private select;
    private updateControls;
    private readonly scheduleLayout;
    private scrollToSelection;
    private readonly handleScroll;
    private readonly handleKeydown;
}
declare global {
    interface HTMLElementTagNameMap {
        "tp-carousel": TpCarousel;
    }
}
