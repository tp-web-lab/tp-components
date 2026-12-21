/**
 * @module components/component-api
 * @summary Standalone TypeDoc API panel.
 */

// tp-docgen:dependencies:start
/**
 * @tp-dependency tp-base
 * @summary Shared base class for tp-* components.
 */
/**
 * @credit tp-utilities https://www.npmjs.com/package/@tp/tp-utilities
 * @summary Shared parsers, games and rendering utilities.
 */
// tp-docgen:dependencies:end

import {
	getComponentDoc,
	type TpComponentManifest,
} from "../../utilities/component-doc.js";
import { resolveComponentSourceUrl } from "../../utilities/source-url.js";
import { type TpComponentStyle, TpRenderable } from "../base/base.js";
import style from "./component-api.css?inline";

/**
 * The custom `<tp-component-api>` element displays the generated TypeDoc page for a component.
 *
 * @tagname tp-component-api
 * @accessibility Labels the embedded frame with the class name and marks the panel busy while resolving the API page.
 * @summary Displays the generated TypeDoc page for a component.
 * @attr {string} tag = "" - Component tag.
 * @attr {string} api-src = "" - Override the component manifest URL.
 * @example
 * <tp-component-api tag="tp-button"></tp-component-api>
 */
export class TpComponentApi extends TpRenderable {
	protected static override readonly componentStyle: TpComponentStyle = {
		id: "tp-component-api-styles",
		cssText: style,
	};
	public get tag(): string {
		return this.getAttribute("tag") ?? "";
	}
	public set tag(value: string) {
		this.setAttribute("tag", value);
	}
	public get apiSrc(): string {
		return this.getAttribute("api-src") ?? "";
	}
	public set apiSrc(value: string) {
		this.setAttribute("api-src", value);
	}

	private request: AbortController | null = null;
	public static override get observedAttributes() {
		return [...TpRenderable.observedAttributes, "tag", "api-src"];
	}
	protected override connectedCallback() {
		super.connectedCallback();
		this.render();
	}
	protected override attributeChangedCallback(name: string) {
		if (this.isConnected && (name === "tag" || name === "api-src"))
			this.render();
	}
	protected disconnectedCallback() {
		this.request?.abort();
	}
	protected override render() {
		this.request?.abort();
		this.request = new AbortController();
		const panel = document.createElement("section");
		panel.className = "tp-component-viewer-api";
		panel.setAttribute("aria-label", "Full component API");
		this.replaceChildren(panel);
		if (this.tag) void this.loadFullApi(panel, this.request.signal);
	}
	private async loadFullApi(panel: HTMLElement, signal: AbortSignal) {
		let api: TpComponentManifest;
		try {
			api = await getComponentDoc(
				this.tag,
				this.apiSrc ? resolveComponentSourceUrl(this, this.apiSrc) : undefined,
			);
		} catch (error) {
			panel.textContent =
				error instanceof Error ? error.message : String(error);
			return;
		}
		if (signal.aborted) return;
		if (!api.classname) {
			panel.textContent =
				"The full API page is not declared in this component manifest.";
			return;
		}
		const moduleUrl = new URL(import.meta.url);
		const root = new URL(
			moduleUrl.pathname.includes("/src/components/")
				? "../../../"
				: moduleUrl.pathname.includes("/components/")
					? "../../"
					: moduleUrl.pathname.includes("/chunks/")
						? "../"
						: "./",
			moduleUrl,
		);
		const configuredRoot = this.ownerDocument.querySelector<HTMLMetaElement>(
			'meta[name="tp-components-api-root"]',
		)?.content;
		const apiRoot = configuredRoot
			? new URL(configuredRoot.replace(/\/?$/, "/"), this.ownerDocument.baseURI)
			: new URL("api/", root);
		const tag = api.tagname;
		panel.setAttribute("aria-busy", "true");
		panel.textContent = "Loading the full API…";
		let page: URL;
		try {
			const response = await fetch(
				new URL("component-pages.json", apiRoot).href,
				{
					signal,
				},
			);
			if (!response.ok) throw new Error();
			const pages = await response.json();
			if (typeof pages[tag] !== "string") throw new Error();
			page = new URL(pages[tag], apiRoot);
		} catch {
			panel.textContent = `Unable to load the full API for ${tag}.`;
			return;
		} finally {
			panel.removeAttribute("aria-busy");
		}
		if (!this.contains(panel)) return;
		const frame = document.createElement("iframe");
		frame.title = `API · ${api.classname}`;
		frame.src = page.href;
		panel.replaceChildren(frame);
	}
}

if (!customElements.get("tp-component-api"))
	customElements.define("tp-component-api", TpComponentApi);
declare global {
	interface HTMLElementTagNameMap {
		"tp-component-api": TpComponentApi;
	}
}
