/** @module components/zip-archive
 * @summary Saves a document and its local resources as a zip archive.
 */
/**
 * @tp-dependency tp-base
 * @summary Shared base class for tp-* components.
 */
/**
 * @tp-dependency tp-icon-button
 * @summary Accessible icon button component.
 */
import { type TpComponentStyle, TpRenderable } from "../base/base.js";
import "../icon-button/icon-button.js";
/**
 * The custom `<tp-zip-archive>` element saves a document and its local resources as a ZIP archive.
 *
 * @summary Saves a document and its local resources as a ZIP archive.
 * @tagname tp-zip-archive
 * @attr {string} for = "" - CSS selector of the target document. Defaults to the nearest document component or the page.
 * @keyboard {Enter / Space} Activates the focused button.
 * @accessibility Each button has an accessible name and supports keyboard activation.
 * @example
 * <tp-zip-archive></tp-zip-archive>
 */
export declare class TpZipArchive extends TpRenderable {
    protected static readonly componentStyle: TpComponentStyle;
    protected connectedCallback(): void;
    protected render(): void;
    /** Saves the target document using its archive API or the page archive service. */
    saveArchive(): Promise<void>;
}
declare global {
    interface HTMLElementTagNameMap {
        "tp-zip-archive": TpZipArchive;
    }
}
