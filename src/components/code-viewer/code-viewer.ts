/** @module components/code-viewer
 * @summary Opens the markup converter on the source language of a document.
 */
// tp-docgen:dependencies:start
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
// tp-docgen:dependencies:end

import { type TpComponentStyle, TpRenderable } from "../base/base.js";
import "../icon-button/icon-button.js";
import { commandDrawer } from "../../utilities/command-drawer.js";
import { createSourceConverter } from "../../utilities/document-source-editor.js";
import { documentTarget } from "../../utilities/document-target.js";

import style from "./code-viewer.css?inline";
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
export class TpCodeViewer extends TpRenderable {
	protected static override readonly componentStyle: TpComponentStyle = {
		id: "tp-code-viewer-styles",
		cssText: style,
	};
	protected override connectedCallback() {
		super.connectedCallback();
		this.render();
	}
	private drawer?: ReturnType<typeof commandDrawer>;
	protected override render() {
		if (this.firstElementChild) return;
		const button = document.createElement("tp-icon-button");
		button.dataset.tpGenerated = "";
		button.setAttribute("library", "components");
		button.setAttribute("name", "code-viewer");
		button.setAttribute("label", "Code");
		button.addEventListener("click", () => void this.toggleSourceMode());
		this.append(button);
	}
	/** Toggles the document's own source view or displays the selected HTML. */
	async toggleSourceMode(): Promise<void> {
		if (this.drawer?.open) {
			this.drawer.hide();
			return;
		}
		const target = documentTarget(this);
		if (target !== this && typeof target.toggleSourceMode === "function") {
			await target.toggleSourceMode();
			return;
		}
		if (typeof target.toggleSource === "function") {
			await target.toggleSource();
			return;
		}

		const copy = target.cloneNode(true) as HTMLElement;
		for (const node of copy.querySelectorAll("[data-tp-generated]"))
			node.remove();
		const editor = await createSourceConverter(
			copy.outerHTML,
			"html",
			target.baseURI,
		);
		if (!this.isConnected) return;
		if (!this.drawer) this.drawer = commandDrawer(this, "Code", editor);
		else this.drawer.setContent(editor);
		this.drawer.show();
	}
}
if (!customElements.get("tp-code-viewer"))
	customElements.define("tp-code-viewer", TpCodeViewer);
declare global {
	interface HTMLElementTagNameMap {
		"tp-code-viewer": TpCodeViewer;
	}
}
