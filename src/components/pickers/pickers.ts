/** @module components/pickers
 * @summary Selects which picker buttons appear beside a menu.
 */
// tp-docgen:dependencies:start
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
// tp-docgen:dependencies:end

import { commandDrawer } from "../../utilities/command-drawer.js";
import { type TpComponentStyle, TpRenderable } from "../base/base.js";
import "../color-picker/color-picker.js";
import "../emoji-picker/emoji-picker.js";
import "../formula-picker/formula-picker.js";
import "../icon-picker/icon-picker.js";
import "../symbol-picker/symbol-picker.js";
import {
	commandButton,
	SelectionToolbar,
	selectedNames,
	selectionPosition,
} from "../../utilities/selection-toolbar.js";
import style from "./pickers.css?inline";

const names = ["color", "emoji", "formula", "icon", "symbol"] as const;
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
export class TpPickers extends TpRenderable {
	protected static override readonly componentStyle: TpComponentStyle = {
		id: "tp-pickers-styles",
		cssText: style,
	};
	protected override connectedCallback() {
		super.connectedCallback();
		this.render();
	}
	private selection?: SelectionToolbar;
	static override get observedAttributes() {
		return [...TpRenderable.observedAttributes, "value", "position"];
	}
	protected override attributeChangedCallback() {
		if (this.isConnected) this.render();
	}
	get value() {
		return selectedNames(names, this.getAttribute("value") ?? "").join(",");
	}
	set value(value: string) {
		this.setAttribute("value", value);
	}
	get position() {
		return selectionPosition(this);
	}
	set position(value: string) {
		this.setAttribute("position", value);
	}
	/** Opens or closes the menu and focuses the first checkbox on opening. */
	toggleMenu() {
		this.selection?.toggle();
	}
	/** Selects the visible pickers and reports the resulting selection. */
	selectPickers(value: string) {
		this.value = value;
		this.dispatchEvent(
			new CustomEvent("tp-pickers-change", {
				bubbles: true,
				detail: { value: this.value, pickers: selectedNames(names, value) },
			}),
		);
	}
	disconnectedCallback() {
		this.selection?.menu.hide();
	}
	protected override render() {
		this.selection ??= new SelectionToolbar(
			this,
			"Pickers",
			names,
			names.map((name) => ({
				name: `${name}-picker`,
				label: name[0]?.toUpperCase() + name.slice(1),
			})),
			() => this.toggleMenu(),
			(value) => this.selectPickers(value),
		);
		this.selection.update(this.value, this.position, (name) => {
			switch (name) {
				case "color":
					return commandButton("color-picker", "Color picker", () =>
						this.toggleColorPicker(),
					);
				case "emoji":
					return commandButton("emoji-picker", "Emoji picker", () =>
						this.toggleEmojiPicker(),
					);
				case "formula":
					return commandButton("formula-picker", "Formula picker", () =>
						this.toggleFormulaPicker(),
					);
				case "icon":
					return commandButton("icon-picker", "Icon picker", () =>
						this.toggleIconPicker(),
					);
				case "symbol":
					return commandButton("symbol-picker", "Symbol picker", () =>
						this.toggleSymbolPicker(),
					);
				default:
					throw new Error("Unknown picker");
			}
		});
		for (const [name, drawer] of this.drawers)
			if (!selectedNames(names, this.value).includes(name)) drawer.hide();
	}
	private readonly drawers = new Map<
		string,
		ReturnType<typeof commandDrawer>
	>();
	private togglePicker(name: string, label: string) {
		if (!selectedNames(names, this.value).includes(name)) return;
		let drawer = this.drawers.get(name);
		if (!drawer) {
			const content = document.createElement(`tp-${name}-picker`);
			drawer = commandDrawer(this, label, content);
			this.drawers.set(name, drawer);
		}
		for (const other of this.drawers.values())
			if (other !== drawer) other.hide();
		drawer.open = !drawer.open;
	}
	/** Opens or closes the color picker. */
	toggleColorPicker() {
		this.togglePicker("color", "Color picker");
	}
	/** Opens or closes the emoji picker. */
	toggleEmojiPicker() {
		this.togglePicker("emoji", "Emoji picker");
	}
	/** Opens or closes the formula picker. */
	toggleFormulaPicker() {
		this.togglePicker("formula", "Formula picker");
	}
	/** Opens or closes the icon picker. */
	toggleIconPicker() {
		this.togglePicker("icon", "Icon picker");
	}
	/** Opens or closes the symbol picker. */
	toggleSymbolPicker() {
		this.togglePicker("symbol", "Symbol picker");
	}
}
if (!customElements.get("tp-pickers"))
	customElements.define("tp-pickers", TpPickers);
declare global {
	interface HTMLElementTagNameMap {
		"tp-pickers": TpPickers;
	}
}
