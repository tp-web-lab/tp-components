/** @module components/screen
 * @summary Responsive page preview in selectable device viewports.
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
 * @tp-dependency tp-icon-button
 * @summary Accessible icon button component.
 */
/**
 * @tp-dependency tp-iframe
 * @summary Controlled iframe component.
 */
/**
 * @tp-dependency tp-menu
 * @summary Accessible menu component.
 */
/**
 * @tp-dependency tp-modal
 * @summary Modal overlay component.
 */
/**
 * @tp-dependency tp-toolbar
 * @summary Sticky toolbar with start / center / end sections,
 */
/**
 * @credit tp-utilities https://www.npmjs.com/package/@tp/tp-utilities
 * @summary Shared parsers, games and rendering utilities.
 */
import "../toolbar/toolbar.js";
import { type TpComponentStyle, TpRenderable } from "../base/base.js";
import { type TpSizeType, type TpVariantType } from "../base/base.types.js";
import "../icon-button/icon-button.js";
import "../button/button.js";
import "../menu/menu.js";
import "../modal/modal.js";
import "../iframe/iframe.js";
import { type TpScreenDevice } from "./devices.js";
export { TP_SCREEN_DEVICES, type TpScreenDevice } from "./devices.js";
/**
 * The custom `<tp-screen>` element previews and applies absolute device sizes or relative aspect ratios to the page.
 *
 * @tagname tp-screen
 * @accessibility Labels the preview dialog, identifies the current format and moves focus to the selected option.
 * @accessibilityresponsibility Check that content remains readable and operable at each target width.
 * @keyboard {ArrowLeft / ArrowRight} Move between device options.
 * @summary Previews and applies absolute device sizes or relative aspect ratios to the page.
 * @attr {TpScreenDevice} device = "default" - Device preset in CSS pixels, or a ratio fitted to the available preview area.
 * @attr {string} src = "" - Page URL to preview; empty uses the current document URL, including its route.
 * @attr {string} srcdoc = "" - Inline HTML document to preview, when src is absent.
 * @attr {boolean} disabled = false - Disables and closes the preview.
 * @attr {TpVariantType} variant = "neutral" - Trigger color variant.
 * @attr {TpSizeType} size = "m" - Trigger size.
 * @event tp-screen-confirm Emitted after OK applies the selected format.
 * @eventdetail tp-screen-confirm { device: string }
 * @event tp-screen-change Emitted when the preview opens or its viewport changes.
 * @eventdetail tp-screen-change { device: string; width: number; height: number }
 * @keyboard {Enter / Space} Opens the focused preview button or selects a focused device.
 * @keyboard {Escape} Cancels the chooser; from an applied page, restores the original window.
 * @event tp-screen-edit Dispatched on the iframe when the nested screen requests the format chooser.
 * @event tp-screen-ready Dispatched on the iframe when the nested screen has connected and can respond to mode changes.
 * @event tp-screen-mode Dispatched on the iframe when the parent enters the chooser or applies a format. The nested screen reads data-tp-screen-applied to update its controls.
 * @example
 * <tp-screen src="/docs/components/screen/examples/responsive.html"></tp-screen>
 */
export declare class TpScreen extends TpRenderable {
    protected static readonly componentStyle: TpComponentStyle;
    static get observedAttributes(): string[];
    get device(): TpScreenDevice;
    set device(value: TpScreenDevice);
    get src(): string;
    set src(value: string);
    /** Inline HTML document to preview, when src is absent. @attr srcdoc */
    get srcdoc(): string;
    set srcdoc(value: string);
    private stopPreviewColor;
    get disabled(): boolean;
    set disabled(value: boolean);
    get variant(): TpVariantType;
    set variant(value: TpVariantType);
    get size(): TpSizeType;
    set size(value: TpSizeType);
    private modal;
    private frame;
    private stage;
    private viewport;
    private status;
    private observer;
    private previewDocument;
    private nested;
    private sourceError;
    private draftDevice;
    private appliedDevice;
    private editing;
    private confirmed;
    private frameElement;
    protected connectedCallback(): void;
    protected attributeChangedCallback(name: string): void;
    protected render(): void;
    private readonly updateWindowTitle;
    private readonly syncNestedMode;
    /** Opens the format chooser, keeping the current applied page alive. */
    show(): void;
    /** Cancels the tentative choice and restores the last confirmed format. */
    close(): void;
    /** Confirms the tentative format, or restores the original page for default. */
    confirm(): void;
    private showApplied;
    /** Closes the preview and restores the default screen mode. */
    reset(): void;
    private createPreview;
    private get inlinePage();
    private loadPage;
    private readonly escapePreview;
    private updateDevice;
    private readonly fitPreview;
    private disposeFrame;
    disconnectedCallback(): void;
}
declare global {
    interface HTMLElementTagNameMap {
        "tp-screen": TpScreen;
    }
}
