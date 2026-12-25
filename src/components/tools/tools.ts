/** @module components/tools
 * @summary Selects which document tools appear beside a menu.
 */
// tp-docgen:dependencies:start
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
// tp-docgen:dependencies:end

import { commandDrawer } from "../../utilities/command-drawer.js";
import { type TpComponentStyle, TpRenderable } from "../base/base.js";
import "../calculator/calculator.js";
import "../post-it-editor/post-it-editor.js";
import "../sources/sources.js";
import "../code-viewer/code-viewer.js";
import "../zip-archive/zip-archive.js";
import { documentTarget } from "../../utilities/document-target.js";
import {
	commandButton,
	SelectionToolbar,
	selectedNames,
	selectionPosition,
} from "../../utilities/selection-toolbar.js";
import style from "./tools.css?inline";

function toolKeys(value: string) {
	return value
		.split(/[\s,]+/)
		.map((name) =>
			name === "code-viewer" ? "code" : name === "zip-archive" ? "zip" : name,
		)
		.join(",");
}
const names = ["sources", "calculator", "post-it", "code", "zip"] as const;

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
export class TpTools extends TpRenderable {
	protected static override readonly componentStyle: TpComponentStyle = {
		id: "tp-tools-styles",
		cssText: style,
	};
	protected override connectedCallback() {
		super.connectedCallback();
		this.render();
	}
	private selection?: SelectionToolbar;
	static override get observedAttributes() {
		return [
			...TpRenderable.observedAttributes,
			"available",
			"value",
			"position",
			"for",
			"url",
		];
	}
	protected override attributeChangedCallback() {
		if (this.isConnected) this.render();
	}
	private get allowedTools(): readonly string[] {
		const available = this.getAttribute("available");
		return available === null
			? names
			: selectedNames(names, toolKeys(available));
	}
	get value() {
		return selectedNames(
			this.allowedTools,
			toolKeys(this.getAttribute("value") ?? ""),
		).join(",");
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
	/** Selects the visible tools and reports the resulting selection. */
	selectTools(value: string) {
		this.value = value;
		this.dispatchEvent(
			new CustomEvent("tp-tools-change", {
				bubbles: true,
				detail: {
					value: this.value,
					tools: selectedNames(this.allowedTools, this.value),
				},
			}),
		);
	}
	disconnectedCallback() {
		this.selection?.menu.hide();
	}
	protected override render() {
		this.selection ??= new SelectionToolbar(
			this,
			"Tools",
			names,
			names.map((name) => ({
				name:
					name === "code"
						? "code-viewer"
						: name === "zip"
							? "zip-archive"
							: name,
				label: name === "zip" ? "ZIP" : name[0]?.toUpperCase() + name.slice(1),
			})),
			() => this.toggleMenu(),
			(value) => this.selectTools(value),
		);
		const target = documentTarget(this);
		const content =
			this.getAttribute("section") === "start"
				? target.querySelector<HTMLElement>(
						":scope > .tp-markup-single-page-output, :scope > :is(.tp-markup-multi-pages-root,.tp-markdown-multi-pages-root) main[data-role=content]",
					)
				: null;
		// Keep page annotations active even when their toolbar command is hidden.
		this.selection.update(
			this.value,
			this.position,
			(name) => {
				switch (name) {
					case "sources":
						return document.createElement("tp-sources");
					case "calculator":
						return commandButton("calculator", "Calculator", () =>
							this.toggleCalculator(),
						);
					case "post-it":
						return document.createElement("tp-post-it-editor");
					case "code":
						return document.createElement("tp-code-viewer");
					case "zip":
						return document.createElement("tp-zip-archive");
					default:
						throw new Error(`Unknown tool: ${name}`);
				}
			},
			content &&
				(this.allowedTools.includes("post-it") ||
					!target.matches(".tp-markup-single-page"))
				? ["post-it"]
				: [],
			this.allowedTools,
		);
		const source = this.querySelector("tp-sources");
		if (source) {
			const url =
				this.getAttribute("url") ||
				target.getAttribute("git") ||
				this.ownerDocument.URL;
			if (source.url !== url) source.url = url;
			source.hidden = !this.value.split(",").includes("sources");
		}
		const notes = this.querySelector("tp-post-it-editor");
		const notesTarget = content ?? target;
		if (notes && notesTarget !== this.notesTarget) {
			notes.setTarget(notesTarget);
			this.notesTarget = notesTarget;
		}
		for (const item of this.querySelectorAll("tp-code-viewer,tp-zip-archive"))
			item.setAttribute("for", this.getAttribute("for") ?? "");
		if (!this.value.split(",").includes("calculator")) this.calculator?.hide();
	}
	private notesTarget?: HTMLElement;
	private calculator?: ReturnType<typeof commandDrawer>;
	/** Opens or closes the calculator without losing the current calculation. */
	toggleCalculator() {
		if (!this.value.split(",").includes("calculator")) return;
		this.calculator ??= commandDrawer(
			this,
			"Calculator",
			document.createElement("tp-calculator"),
		);
		this.calculator.open = !this.calculator.open;
	}
}
if (!customElements.get("tp-tools")) customElements.define("tp-tools", TpTools);
declare global {
	interface HTMLElementTagNameMap {
		"tp-tools": TpTools;
	}
}
