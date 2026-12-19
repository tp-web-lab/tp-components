/** @module components/draft */
/**
 * @tp-dependency tp-base
 * @summary Shared base class for tp-* components.
 */
import { type TpComponentStyle, TpRenderable } from "../base/base.js";
/**
 * The custom `<tp-draft>` element displays a framed text stamp on a transparent background.
 *
 * @summary Displays a framed text stamp on a transparent background.
 * @tagname tp-draft
 * @accessibility Uses the stamp text as the accessible label of the SVG.
 * @accessibilityresponsibility Choose a short label that conveys the document status and position the stamp clear of essential text.
 * @attr {string} for = "" - ID of the element to stamp at its center, with an optional leading hash. An empty value keeps the stamp inline.
 * @attr {boolean} pill = false - Rounds the ends of the stamp frame.
 * @attr {number} rotate = 0 - Clockwise rotation in degrees about the center of the stamp.
 * @attr {number} scale = 1 - Positive multiplier applied to the natural stamp dimensions.
 * @cssprop [--tp-draft-z-index=11000] Stacking order of the stamp within its stacking context.
 * @cssprop [--tp-draft-width=auto] Display width; use 100% to fill the available line.
 * @cssprop [--tp-draft-color=var(--tp-brand-text-colorful, currentColor)] Ink color for the label and default border.
 * @cssprop [--tp-draft-border-color=var(--tp-draft-color)] Color of the stamp outline.
 * @cssprop [--tp-draft-border-width=2px] Thickness of the inside border in SVG units.
 * @cssprop [--tp-draft-border-dasharray=none] SVG stroke dash pattern for the outline.
 * @see tp-save-image - Saves the stamp in SVG, PNG or WebP format.
 * @example
 * <tp-box>
 *   <tp-lorem-ipsum id="draft-preview" length="5" seed="42"></tp-lorem-ipsum>
 *   <tp-draft for="draft-preview" rotate="-8" style="--tp-draft-width: 100%">DRAFT</tp-draft>
 * </tp-box>
 */
export declare class TpDraft extends TpRenderable {
    protected static readonly componentStyle: TpComponentStyle;
    static get observedAttributes(): string[];
    private readonly layer;
    private frameRequest;
    private readonly source;
    private readonly svg;
    private readonly group;
    private readonly frame;
    private readonly border;
    private readonly ink;
    private measurementObserver?;
    private readonly observer;
    get htmlFor(): string;
    set htmlFor(value: string);
    get pill(): boolean;
    set pill(value: boolean);
    get rotate(): number;
    set rotate(value: number);
    get scale(): number;
    set scale(value: number);
    constructor();
    protected connectedCallback(): void;
    protected disconnectedCallback(): void;
    protected attributeChangedCallback(name: string): void;
    private readonly trackAnchor;
    protected render(): void;
    /** @summary Returns a standalone transparent SVG with the displayed dimensions and resolved ink and border colors. */
    exportSvg(): string;
}
declare global {
    interface HTMLElementTagNameMap {
        "tp-draft": TpDraft;
    }
}
