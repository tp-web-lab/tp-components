/**
 * @module components/compare
 * @summary Before-and-after comparison component.
 */
/**
 * @tp-dependency tp-base
 * @summary Shared base class for tp-* components.
 */
import { type TpComponentStyle, TpRenderable } from "../base/base.js";
type TpCompareOrientation = "horizontal" | "vertical";
/**
 * The custom `<tp-compare>` element compares two views of content with an adjustable dividing line.
 *
 * Structure attendue :
 *
 * ```html
 * <tp-compare position="50%">
 *   <img slot="before" src="/before.jpg" alt="Avant">
 *   <img slot="after" src="/after.jpg" alt="Après">
 * </tp-compare>
 * ```
 *
 * Le composant utilise l'attribut `slot` comme convention en DOM léger :
 * - `slot="before"`
 * - `slot="after"`
 *
 * Reactive attributes:
 * - `orientation`
 * - `position`
 * - `before-label`
 * - `after-label`
 * - `storage-key`
 * @summary Compares two views of content with an adjustable dividing line.
 * @tagname tp-compare
 * @attr {TpCompareOrientation} orientation = 'horizontal' - Split direction: horizontal places the layers on the left and right; vertical places them above and below.
 * @accessibility Exposes the comparison handle as an adjustable ARIA separator.
 * @accessibility Supports equivalent pointer and keyboard position controls.
 * @accessibilityresponsibility Provide meaningful text alternatives for both compared contents.
 * @keyboard {Arrow keys} Moves the separator by 1%, or by 10% while Shift is held.
 * @keyboard {Home / End} Moves the separator to its minimum or maximum position.
 *  @cssprop [--tp-compare-divider-size=2px] Thickness of the dividing line between the two layers.
 * @cssprop [--tp-compare-handle-size=2.5rem] Width and height of the draggable comparison handle.
 * @cssprop [--tp-compare-position=50%] Position of the divider along the comparison axis, usually a percentage; synchronized with position and pointer or keyboard interaction.
 * @example
 * <tp-compare position="50%" before-label="Before" after-label="After" style="height: 12rem;">
 *   <tp-box slot="before" style="height: 100%; background: var(--tp-neutral-fill-softer); color: var(--tp-neutral-text-on-soft);">Before: the original design</tp-box>
 *   <tp-box slot="after" style="height: 100%; background: var(--tp-brand-fill-softer); color: var(--tp-brand-text-on-soft);">After: the updated design</tp-box>
 * </tp-compare>
 */
export declare class TpCompare extends TpRenderable {
    protected static readonly componentStyle: TpComponentStyle;
    private beforeLayerEl;
    private afterLayerEl;
    private dividerEl;
    private handleEl;
    private beforeLabelEl;
    private afterLabelEl;
    private initialPosition;
    private readonly handlePointerMove;
    private readonly handlePointerUp;
    static get observedAttributes(): string[];
    /**
     * Comparator orientation.
     *
     * - `horizontal` : séparation gauche / droite
     * - `vertical` : séparation haut / bas
     */
    get orientation(): TpCompareOrientation;
    set orientation(value: TpCompareOrientation);
    /**
     * Separator position as a percentage.
     */
    get position(): string;
    set position(value: string);
    /**
     * Optional label for the before layer.
     */
    get beforeLabel(): string;
    set beforeLabel(value: string);
    /**
     * Optional label for the after layer.
     */
    get afterLabel(): string;
    set afterLabel(value: string);
    /**
     * Local persistence key for the position.
     */
    get storageKey(): string;
    set storageKey(value: string);
    protected connectedCallback(): void;
    protected attributeChangedCallback(name: string): void;
    disconnectedCallback(): void;
    /**
     * Resets the position to its initial value.
     */
    reset(): void;
    private ensureStructure;
    protected render(): void;
    private normalizeOrientationAttribute;
    private updateLabels;
    private updatePositionFromPointer;
    /** Positions the divider at a percentage within its interactive limits. */
    setPosition(percentage: number): void;
    private updatePositionFromKeyboard;
    private clampPercentage;
    private loadPosition;
    private savePosition;
}
export {};
