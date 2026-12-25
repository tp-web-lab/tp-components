/** @module components/zip-archive
 * @summary Saves a document and its local resources as a zip archive.
 */
// tp-docgen:dependencies:start
/**
 * @tp-dependency tp-base
 * @summary Shared base class for tp-* components.
 */
/**
 * @tp-dependency tp-icon-button
 * @summary Accessible icon button component.
 */
// tp-docgen:dependencies:end

import { type TpComponentStyle, TpRenderable } from "../base/base.js";
import "../icon-button/icon-button.js";
import {
	bindArchiveButton,
	saveDocumentArchive,
} from "../../utilities/document-archive.js";
import { documentTarget } from "../../utilities/document-target.js";
import style from "./zip-archive.css?inline";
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
export class TpZipArchive extends TpRenderable {
	protected static override readonly componentStyle: TpComponentStyle = {
		id: "tp-zip-archive-styles",
		cssText: style,
	};
	protected override connectedCallback() {
		super.connectedCallback();
		this.render();
	}
	protected override render() {
		if (this.firstElementChild) return;
		const button = document.createElement("tp-icon-button");
		button.dataset.tpGenerated = "";
		bindArchiveButton(button, this);
		this.append(button);
	}
	/** Saves the target document using its archive API or the page archive service. */
	async saveArchive(): Promise<void> {
		const target = documentTarget(this);
		if (target !== this && typeof target.saveArchive === "function") {
			await target.saveArchive();
			return;
		}
		await saveDocumentArchive(target, { sources: [] });
	}
}
if (!customElements.get("tp-zip-archive"))
	customElements.define("tp-zip-archive", TpZipArchive);
declare global {
	interface HTMLElementTagNameMap {
		"tp-zip-archive": TpZipArchive;
	}
}
