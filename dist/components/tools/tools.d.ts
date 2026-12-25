/** @module components/tools
 * @summary Selects which document tools appear beside a menu.
 */
/**
 * @tp-dependency tp-base
 * @summary Shared base class for tp-* components.
 */
/**
 * @tp-dependency tp-calculator
 * @summary Provides a scientific calculator with an editable expression and degree/radian modes.
 */
/**
 * @tp-dependency tp-checkbox-list
 * @summary Transforms a list into a group of checkboxes.
 */
/**
 * @tp-dependency tp-code-viewer
 * @summary Opens the markup converter on the source language of a document.
 */
/**
 * @tp-dependency tp-divider
 * @summary Visual separator for menus, dropdowns, toolbars, and layouts.
 */
/**
 * @tp-dependency tp-drawer
 * @summary Drawer overlay component.
 */
/**
 * @tp-dependency tp-dropdown
 * @summary Dropdown menu component.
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
 * @tp-dependency tp-post-it-editor
 * @summary Creates and edits persistent personal annotations attached to document elements.
 */
/**
 * @tp-dependency tp-sources
 * @summary Source repository link button.
 */
/**
 * @tp-dependency tp-toolbar
 * @summary Sticky toolbar with start / center / end sections,
 */
/**
 * @tp-dependency tp-zip-archive
 * @summary Saves a document and its local resources as a zip archive.
 */
import { type TpComponentStyle, TpRenderable } from "../base/base.js";
import "../calculator/calculator.js";
import "../post-it-editor/post-it-editor.js";
import "../sources/sources.js";
import "../code-viewer/code-viewer.js";
import "../zip-archive/zip-archive.js";
/**
 * The custom `<tp-tools>` element selects which document tools appear beside a menu.
 *
 * @summary Selects which document tools appear beside a menu.
 * @tagname tp-tools
 * @attr {string | null} available = null - Comma-separated tools readers can select. Omit to allow every tool. An empty list disables all choices.
 * @attr {string} value = "" - Comma-separated visible tools (sources, calculator, post-it, code, zip).
 * @attr {"left" | "right" | "top" | "down"} position = "right" - Position of the selected buttons relative to the menu. Top and down arrange them vertically.
 * @event tp-tools-change Emitted when the selection changes through the menu or selection method.
 * @eventdetail tp-tools-change { value: string; tools: string[] }
 * @keyboard {Space} Toggles the focused checkbox.
 * @keyboard {Escape} Closes the selection menu and focuses its trigger.
 * @attr {string} for = "" - CSS selector of the target document. Defaults to the nearest document component or the page.
 * @attr {string} url = "" - Repository URL for Sources, defaulting to the document repository or page URL.
 * @cssprop --tp-tools-drawer-width Width of the drawer, default min(52rem, 100vw).
 * @keyboard {Enter / Space} Activates the focused button.
 * @accessibility Each button has an accessible name and supports keyboard activation.
 * @example
 * <tp-tools value="sources,calculator,post-it,code,zip" url="https://github.com/tp-web-lab/tp-components"></tp-tools>
 */
export declare class TpTools extends TpRenderable {
    protected static readonly componentStyle: TpComponentStyle;
    protected connectedCallback(): void;
    private selection?;
    static get observedAttributes(): string[];
    protected attributeChangedCallback(): void;
    private get allowedTools();
    get value(): string;
    set value(value: string);
    get position(): string;
    set position(value: string);
    /** Opens or closes the menu and focuses the first checkbox on opening. */
    toggleMenu(): void;
    /** Selects the visible tools and reports the resulting selection. */
    selectTools(value: string): void;
    disconnectedCallback(): void;
    protected render(): void;
    private notesTarget?;
    private calculator?;
    /** Opens or closes the calculator without losing the current calculation. */
    toggleCalculator(): void;
}
declare global {
    interface HTMLElementTagNameMap {
        "tp-tools": TpTools;
    }
}
