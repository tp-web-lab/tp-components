/** @module components/code-viewer
 * @summary Opens the markup converter on the source language of a document.
 */
/**
 * @tp-dependency tp-base
 * @summary Shared base class for tp-* components.
 */
/**
 * @tp-dependency tp-drawer
 * @summary Drawer overlay component.
 */
/**
 * @tp-dependency tp-icon-button
 * @summary Accessible icon button component.
 */
/**
 * @credit tp-utilities https://www.npmjs.com/package/@tp/tp-utilities
 * @summary Shared parsers, games and rendering utilities.
 */
import { type TpComponentStyle, TpRenderable } from "../base/base.js";
import "../icon-button/icon-button.js";
/**
 * The custom `<tp-code-viewer>` element opens the markup converter on the source language of a document.
 *
 * @summary Opens the markup converter on the source language of a document.
 * @tagname tp-code-viewer
 * @attr {string} for = "" - CSS selector of the target document. Defaults to the nearest document component or the page.
 * @cssprop --tp-code-viewer-drawer-width Width of the drawer, default min(52rem, 100vw).
 * @keyboard {Enter / Space} Activates the focused button.
 * @accessibility Each button has an accessible name and supports keyboard activation.
 * @example
 * <p id="sample-code">View the HTML of this paragraph.</p>
 * <tp-code-viewer for="#sample-code"></tp-code-viewer>
 */
export declare class TpCodeViewer extends TpRenderable {
    protected static readonly componentStyle: TpComponentStyle;
    protected connectedCallback(): void;
    private drawer?;
    protected render(): void;
    /** Toggles the document's own source view or displays the selected HTML. */
    toggleSourceMode(): Promise<void>;
}
declare global {
    interface HTMLElementTagNameMap {
        "tp-code-viewer": TpCodeViewer;
    }
}
