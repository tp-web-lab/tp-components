/**
 * @module components/fullscreen
 * @summary Fullscreen controller button.
 */
import "../icon-button/icon-button.js";
import { type TpComponentStyle, TpRenderable } from "../base/base.js";
import { type TpSizeType, type TpVariantType } from "../base/base.types.js";
/**
 * The custom `<tp-fullscreen>` element switches content between fullscreen and its normal display.
 *
 * @summary Switches content between fullscreen and its normal display.
 * @tagname tp-fullscreen
 * @attr {string} anchor = "" - CSS selector of the element to toggle fullscreen.
 * @attr {string} variant = "neutral" - Color variant forwarded to the trigger icon button: neutral, brand, success, danger, warning or info.
 * @attr {string} size = "m" - Size preset forwarded to the trigger icon button: xxs, xs, s, m, l, xl or xxl.
 * @attr {boolean} disabled = false - Disables the fullscreen trigger.
 *
 * @event tp-fullscreen-change Emitted when the fullscreen state of the controlled target changes.
 * @eventdetail tp-fullscreen-change { fullscreen: boolean; anchor: string; target: HTMLElement }
 * @example
 * <tp-box>
 *       <tp-fullscreen></tp-fullscreen>
 *       <p>This box is the fullscreen target.</p>
 *       <p>Press Esc to exit fullscreen mode.</p>
 *     </tp-box>
 */
export declare class TpFullscreen extends TpRenderable {
    protected static readonly componentStyle: TpComponentStyle;
    private static readonly changeEventName;
    static get observedAttributes(): string[];
    private controlEl;
    private fullscreenTarget;
    private addedThemeClass;
    private lastFullscreenTarget;
    private lastFullscreenState;
    private screenFrame;
    private screenDocument;
    private readonly handleScreenFullscreenChange;
    get anchor(): string;
    set anchor(value: string);
    get variant(): TpVariantType;
    set variant(value: TpVariantType);
    get size(): TpSizeType;
    set size(value: TpSizeType);
    get disabled(): boolean;
    set disabled(value: boolean);
    protected connectedCallback(): void;
    protected disconnectedCallback(): void;
    protected attributeChangedCallback(): void;
    private ensureControl;
    protected render(): void;
    private hasScreenFullscreen;
    /** Enters or leaves fullscreen for the configured target. */
    toggleFullscreen(): Promise<void>;
    private resolveFullscreenTarget;
    private resolveAnchoredTarget;
    private resolveContainingTarget;
    private handleControlClick;
    private handleFullscreenChange;
    private prepareFullscreenTarget;
    private cleanupFullscreenTarget;
    private emitChange;
    private resolveEffectiveTheme;
}
declare global {
    interface HTMLElementTagNameMap {
        "tp-fullscreen": TpFullscreen;
    }
}
