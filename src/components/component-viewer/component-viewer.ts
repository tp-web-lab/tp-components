/**
 * @module components/component-viewer
 * @summary API tables and interactive attribute controls for a component preview.
 */
// tp-docgen:dependencies:start
/**
 * @tp-dependency tp-base
 * @summary Shared base class for tp-* components.
 */
/**
 * @tp-dependency tp-component-api
 * @summary Standalone TypeDoc API panel.
 */
/**
 * @tp-dependency tp-component-doc
 * @summary Standalone documentation for a TP component.
 */
/**
 * @tp-dependency tp-component-editor
 * @summary Configure an example using its component manifest and an isolated live preview.
 */
/**
 * @tp-dependency tp-icon
 * @summary SVG icon component with inline, URL, and registry sources.
 */
/**
 * @tp-dependency tp-radio-list
 * @summary Transforms a list into a group of radio buttons.
 */
// tp-docgen:dependencies:end

import { componentScriptSelector } from "../../utilities/component-script.js";
import { type TpComponentStyle, TpRenderable } from "../base/base.js";
import "../icon/icon.js";
import "../radio-list/radio-list.js";
import style from "./component-viewer.css?inline";

import "../component-editor/component-editor.js";
import "../component-doc/component-doc.js";
import "../component-api/component-api.js";

type ValueControl = HTMLElement & { value: string };
const escapeHtml = (value: string) =>
	value
		.replaceAll("&", "&amp;")
		.replaceAll("<", "&lt;")
		.replaceAll('"', "&quot;");
/**
 * The custom `<tp-component-viewer>` element documents a component and lets readers try its attributes on a live example.
 *
 * @tagname tp-component-viewer
 * @accessibility Provides a labelled radio group to select a panel and hides inactive panels from assistive technology.
 * @cssprop [--tp-component-viewer-content-rows=2] Initial number of rows in the HTML content editor.
 * @cssprop [--tp-component-viewer-help-icon-size=2em] Size of an action icon in the help table.
 * @cssprop [--tp-component-viewer-icon-size=1.25em] Size of the component and source-format icons.
 * @summary Documents a component and lets readers try its attributes on a live example.
 * @attr {boolean} readonly = false - Prevents changes to the demo configuration while keeping the preview interactive.
 * @attr {string} tag = "" - Component tag; inferred from supplied HTML when omitted.
 * @attr {string} src = "" - HTML example file, resolved relative to the author document.
 * @attr {boolean} editor = false - Shows only the Demo controls and preview for authoring.
 * @event tp-component-viewer-ready Emitted when the component settings can be edited.
 * @attr {string} api-src = "" - Optional component API manifest URL.
 * @example
 * <tp-component-viewer tag="tp-button"></tp-component-viewer>
 */
export class TpComponentViewer extends TpRenderable {
	protected static override readonly componentStyle: TpComponentStyle = {
		id: "tp-component-viewer-styles",
		cssText: style,
	};
	private inlineSource: string | null = null;
	private activePanel: "Doc" | "Demo" | "API" = "Doc";
	public static override get observedAttributes(): string[] {
		return [
			...TpRenderable.observedAttributes,
			"tag",
			"src",
			"api-src",
			"readonly",
		];
	}
	/** Show the demo without its editing controls. */
	public get readonly(): boolean {
		return this.hasAttribute("readonly");
	}
	public set readonly(value: boolean) {
		this.toggleAttribute("readonly", value);
	}

	public get tag(): string {
		return this.getAttribute("tag") ?? "";
	}
	public set tag(value: string) {
		this.setAttribute("tag", value);
	}
	public get src(): string {
		return this.getAttribute("src") ?? "";
	}
	public set src(value: string) {
		this.setAttribute("src", value);
	}
	public get apiSrc(): string {
		return this.getAttribute("api-src") ?? "";
	}
	public set apiSrc(value: string) {
		this.setAttribute("api-src", value);
	}

	protected override connectedCallback(): void {
		super.connectedCallback();
		this.inlineSource ??=
			this.querySelector(
				componentScriptSelector(this, "tp/html", "tp/component-viewer"),
			)?.textContent?.trim() ?? "";
		this.render();
	}
	protected override attributeChangedCallback(name: string): void {
		if (name === "readonly") {
			this.editor
				?.querySelector("tp-html-viewer")
				?.toggleAttribute("readonly", this.readonly);
			return;
		}
		if (this.isConnected && ["tag", "src", "api-src"].includes(name))
			this.render();
	}

	private get editor() {
		return this.querySelector("tp-component-editor");
	}
	protected override render(): void {
		const doc = document.createElement("tp-component-doc");
		const api = document.createElement("tp-component-api");
		if (this.apiSrc) {
			doc.apiSrc = this.apiSrc;
			api.apiSrc = this.apiSrc;
		}
		if (this.hasAttribute("data-typedoc-doc")) {
			doc.tag = this.tag;
			this.replaceChildren(doc);
			return;
		}
		const editor = document.createElement("tp-component-editor");
		if (this.tag) editor.tag = this.tag;
		if (this.src) editor.src = this.src;
		if (this.apiSrc) editor.apiSrc = this.apiSrc;
		if (this.inlineSource) {
			const script = document.createElement("script");
			script.type = "tp/html";
			script.textContent = this.inlineSource;
			editor.append(script);
		}
		const onlyEditor = this.hasAttribute("editor");
		editor.toggleAttribute("demo", !onlyEditor);
		const layout = document.createElement("div");
		layout.className = "tp-component-viewer-layout";
		layout.append(editor);
		editor.addEventListener(
			"tp-component-editor-ready",
			(event) => {
				if (!this.contains(editor)) return;
				const { tag, editable } = (
					event as CustomEvent<{ tag: string; editable: boolean }>
				).detail;
				if (!onlyEditor) {
					this.insertAdjacentHTML(
						"afterbegin",
						`<header class="tp-component-viewer-header"><h2 data-component-title><tp-icon library="components" name="${escapeHtml(tag.slice(3))}" size="var(--tp-component-viewer-icon-size)" aria-hidden="true"></tp-icon><span data-component-title-text>${escapeHtml(tag)}</span></h2><tp-radio-list data-component-mode orientation="horizontal" aria-label="Displayed panel" value="${this.activePanel === "Doc" ? "1" : this.activePanel === "Demo" ? "2" : "3"}"><ul><li>Doc</li><li>Demo</li><li>API</li></ul></tp-radio-list></header>`,
					);
					doc.tag = tag;
					layout.prepend(doc);
					layout.append(api);
					const mode = this.querySelector<ValueControl>(
						"[data-component-mode]",
					);
					mode?.addEventListener("tp-radio-list-change", () => {
						this.selectPanel(
							mode.value === "3" ? "API" : mode.value === "2" ? "Demo" : "Doc",
						);
					});
					this.updatePanel();
				}
				if (editable)
					this.dispatchEvent(new CustomEvent("tp-component-viewer-ready"));
			},
			{ once: true },
		);
		this.replaceChildren(layout);
	}
	/** Displays the documentation, live demo or developer API panel. */
	selectPanel(panel: "Doc" | "Demo" | "API"): void {
		this.activePanel = panel;
		const mode = this.querySelector<ValueControl>("[data-component-mode]");
		const value = panel === "API" ? "3" : panel === "Demo" ? "2" : "1";
		if (mode && mode.value !== value) mode.value = value;
		this.updatePanel();
	}
	private updatePanel(): void {
		const docs = this.querySelector("tp-component-doc");
		if (docs) {
			const section = docs.querySelector<HTMLElement>(
				".tp-component-viewer-docs",
			);
			if (section) section.hidden = this.activePanel !== "Doc";
		}
		const demo = this.querySelector<HTMLElement>(".tp-component-viewer-demo");
		if (demo) demo.hidden = this.activePanel !== "Demo";
		if (docs) docs.hidden = this.activePanel !== "Doc";

		const api = this.querySelector("tp-component-api");
		if (api) {
			api.hidden = this.activePanel !== "API";
			if (!api.hidden && !api.tag)
				api.tag = this.querySelector("tp-component-doc")?.tag ?? this.tag;
		}
	}
	/** Restores the demo defaults. */
	public resetDefaults(): void {
		this.editor?.resetDefaults();
	}
	/** Returns configured markup without the preview controls. */
	public getConfiguredHTML(): string {
		return this.editor?.getConfiguredHTML() ?? "";
	}
	/** Reloads the live demo. */
	public renderPreview(): void {
		this.editor?.renderPreview();
	}
	/** Toggles the markup source. */
	public async toggleSource(): Promise<void> {
		await this.editor?.toggleSource();
	}
}
if (!customElements.get("tp-component-viewer"))
	customElements.define("tp-component-viewer", TpComponentViewer);

declare global {
	interface HTMLElementTagNameMap {
		"tp-component-viewer": TpComponentViewer;
	}
}
