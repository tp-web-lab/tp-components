/** @module components/pickers
 * @summary Selects which picker buttons appear beside a menu.
 */
/**
 * @tp-dependency tp-base
 * @summary Shared base class for tp-* components.
 */
/**
 * @tp-dependency tp-checkbox-list
 * @summary Transforms a list into a group of checkboxes.
 */
/**
 * @tp-dependency tp-color-picker
 * @summary Viewer for base color tokens defined in `components/base/tp.css`.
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
 * @tp-dependency tp-emoji-picker
 * @summary Unicode Emoji 17.0 picker.
 */
/**
 * @tp-dependency tp-formula-picker
 * @summary Browses and selects spreadsheet functions.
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
 * @tp-dependency tp-icon-picker
 * @summary Icon picker that lists built-in icons from `icon-internal`
 */
/**
 * @tp-dependency tp-symbol-picker
 * @summary HTML named-character symbol picker.
 */
/**
 * @tp-dependency tp-toolbar
 * @summary Sticky toolbar with start / center / end sections,
 */
import { type TpComponentStyle, TpRenderable } from "../base/base.js";
import "../color-picker/color-picker.js";
import "../emoji-picker/emoji-picker.js";
import "../formula-picker/formula-picker.js";
import "../icon-picker/icon-picker.js";
import "../symbol-picker/symbol-picker.js";
/**
 * The custom `<tp-pickers>` element selects which picker buttons appear beside a menu.
 *
 * @summary Selects which picker buttons appear beside a menu.
 * @tagname tp-pickers
 * @attr {string} value = "" - Comma-separated visible pickers (color, emoji, formula, icon, symbol).
 * @attr {"left" | "right" | "top" | "down"} position = "right" - Position of the selected buttons relative to the menu. Top and down arrange them vertically.
 * @event tp-pickers-change Emitted when the selection changes through the menu or selection method.
 * @eventdetail tp-pickers-change { value: string; pickers: string[] }
 * @keyboard {Space} Toggles the focused checkbox.
 * @keyboard {Escape} Closes the selection menu and focuses its trigger.
 * @cssprop --tp-pickers-drawer-width Width of the drawer, default min(52rem, 100vw).
 * @keyboard {Enter / Space} Activates the focused button.
 * @accessibility Each button has an accessible name and supports keyboard activation.
 * @example
 * <tp-pickers value="emoji,symbol"></tp-pickers>
 */
export declare class TpPickers extends TpRenderable {
    protected static readonly componentStyle: TpComponentStyle;
    protected connectedCallback(): void;
    private selection?;
    static get observedAttributes(): string[];
    protected attributeChangedCallback(): void;
    get value(): string;
    set value(value: string);
    get position(): string;
    set position(value: string);
    /** Opens or closes the menu and focuses the first checkbox on opening. */
    toggleMenu(): void;
    /** Selects the visible pickers and reports the resulting selection. */
    selectPickers(value: string): void;
    disconnectedCallback(): void;
    protected render(): void;
    private readonly drawers;
    private togglePicker;
    /** Opens or closes the color picker. */
    toggleColorPicker(): void;
    /** Opens or closes the emoji picker. */
    toggleEmojiPicker(): void;
    /** Opens or closes the formula picker. */
    toggleFormulaPicker(): void;
    /** Opens or closes the icon picker. */
    toggleIconPicker(): void;
    /** Opens or closes the symbol picker. */
    toggleSymbolPicker(): void;
}
declare global {
    interface HTMLElementTagNameMap {
        "tp-pickers": TpPickers;
    }
}
