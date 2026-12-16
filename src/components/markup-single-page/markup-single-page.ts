/**
 * @module components/markup-single-page
 * @summary Single-page renderer selecting HTML, Markdown, AsciiDoc or reStructuredText.
 */

// tp-docgen:dependencies:start
/**
 * @tp-dependency tp-base
 * @summary Shared base class for tp-* components.
 */
/**
 * @tp-dependency tp-button
 * @summary Button component that supports native button and link rendering.
 */
/**
 * @tp-dependency tp-divider
 * @summary Visual separator for menus, dropdowns, toolbars, and layouts.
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
 * @credit tp-utilities https://www.npmjs.com/package/@tp/tp-utilities
 * @summary Shared parsers, games and rendering utilities.
 */
// tp-docgen:dependencies:end

import { numberDocumentHtml } from "@tp/tp-utilities";
import { dedent } from "../../utilities/code.js";
import { componentScriptLanguage } from "../../utilities/component-script.js";
import {
	bindArchiveButton,
	saveDocumentArchive,
} from "../../utilities/document-archive.js";
import { DocumentSourceDrawer } from "../../utilities/document-source-editor.js";
import { fetchSourceFile } from "../../utilities/source-file.js";
import { resolveComponentSourceUrl } from "../../utilities/source-url.js";
import { type TpComponentStyle, TpRenderable } from "../base/base.js";
import type { TpDrawer } from "../drawer/drawer.js";
import type { TpPostItEditor } from "../post-it-editor/post-it-editor.js";
import { updateDocumentLogo } from "../toolbar/document-logo.js";
import { updateDocumentNavbar } from "../toolbar/document-navbar.js";
import style from "./markup-single-page.css?inline";

const STYLE_ID = "tp-markup-single-page-styles";
let toolbarComponentsReady = false;
let toolbarComponentsLoading: Promise<void> | null = null;

export type TpMarkupSinglePageLanguage =
	| "html"
	| "markdown"
	| "asciidoc"
	| "restructuredtext"
	| "latex";

type InlineSource = {
	language: TpMarkupSinglePageLanguage;
	source: string;
};

const LANGUAGE_BY_SCRIPT_TYPE: ReadonlyMap<string, TpMarkupSinglePageLanguage> =
	new Map([
		["tp/html", "html"],
		["tp/htm", "html"],
		["tp/markdown", "markdown"],
		["tp/md", "markdown"],
		["tp/asciidoc", "asciidoc"],
		["tp/adoc", "asciidoc"],
		["tp/restructuredtext", "restructuredtext"],
		["tp/rst", "restructuredtext"],
		["tp/latex", "latex"],
		["tp/tex", "latex"],
	]);

const SCRIPT_TYPE_BY_LANGUAGE: Record<TpMarkupSinglePageLanguage, string> = {
	html: "tp/html",
	markdown: "tp/markdown",
	asciidoc: "tp/asciidoc",
	restructuredtext: "tp/restructuredtext",
	latex: "tp/latex",
};

function escapeHtml(value: string): string {
	return value
		.replaceAll("&", "&amp;")
		.replaceAll("<", "&lt;")
		.replaceAll(">", "&gt;")
		.replaceAll('"', "&quot;")
		.replaceAll("'", "&#39;");
}

function getLanguageFromPath(path: string): TpMarkupSinglePageLanguage | null {
	const pathname = path.split(/[?#]/, 1)[0]?.toLowerCase() ?? "";
	if (pathname.endsWith(".tex") || pathname.endsWith(".latex")) return "latex";
	if (pathname.endsWith(".html") || pathname.endsWith(".htm")) return "html";
	if (pathname.endsWith(".md") || pathname.endsWith(".markdown"))
		return "markdown";
	if (pathname.endsWith(".adoc") || pathname.endsWith(".asciidoc"))
		return "asciidoc";
	if (pathname.endsWith(".rst") || pathname.endsWith(".rest"))
		return "restructuredtext";
	return null;
}

function getRendererTagName(
	language: TpMarkupSinglePageLanguage,
): string | null {
	if (language === "latex") return "tp-latex";
	if (language === "markdown") return "tp-markdown";
	if (language === "asciidoc") return "tp-asciidoc";
	if (language === "restructuredtext") return "tp-restructuredtext";
	return null;
}

function getRenderedEventName(language: TpMarkupSinglePageLanguage): string {
	if (language === "latex") return "tp-latex-rendered";
	if (language === "markdown") return "tp-markdown-rendered";
	if (language === "asciidoc") return "tp-asciidoc-rendered";
	if (language === "restructuredtext") return "tp-restructuredtext-rendered";
	return "tp-markup-single-page-rendered";
}

/**
 * The custom `<tp-markup-single-page>` element renders one Markdown, AsciiDoc, reStructuredText, LaTeX or HTML document.
 *
 * @summary Renders one Markdown, AsciiDoc, reStructuredText, LaTeX or HTML document.
 * @tagname tp-markup-single-page
 * @attr {string} src = "" - Source file. The extension selects the renderer.
 * @attr {string | null} toolbar = null - Optional comma-separated controls: zip, code, calc, postit, clock, lang, color, theme, screen, fullscreen. Empty enables all; absent hides the toolbar.
 * @attr {string} git = "" - Repository URL. Adds a source link before Code when the toolbar is enabled.
 * @attr {string} label = "" - Text displayed in the center of the optional toolbar.
 * @attr {string} langs = "en" - Candidate document languages. The first uses the source directory; others use language subdirectories.
 * @event tp-markup-single-page-rendered Emitted after the selected renderer completes.
 * @eventdetail tp-markup-single-page-rendered { language: "html" | "markdown" | "asciidoc" | "restructuredtext" | "latex"; src: string }
 * @example
 * <tp-markup-single-page>
 *   <script type="tp/markdown">
 * ## A short guide
 *
 * This document is rendered as a single page.
 *
 * ### Getting started
 *
 * - Read the introduction
 * - Try a component
 *   </script>
 * </tp-markup-single-page>
 */
export class TpMarkupSinglePage extends TpRenderable {
	protected static override readonly componentStyle: TpComponentStyle = {
		id: STYLE_ID,
		cssText: style,
	};

	public static get observedAttributes(): string[] {
		return ["src", "toolbar", "langs", "label", "git", "logo", "logo-href"];
	}

	private readonly outputElement = document.createElement("div");
	private renderToken = 0;
	private toolbarToken = 0;
	private toolbarElement: HTMLElement | null = null;
	private calculatorDrawer: TpDrawer | null = null;
	private readonly sourceDrawer = new DocumentSourceDrawer();
	private pageUrl = "";
	private languageToken = 0;
	private languageSources = new Map<string, string>();
	private currentDocumentLanguage = "";

	public get langs(): string {
		return this.getAttribute("langs") ?? "en";
	}
	public set langs(value: string) {
		this.setAttribute("langs", value);
	}
	/** Current document language, independent of its markup syntax. */
	public get documentLanguage(): string {
		return this.currentDocumentLanguage;
	}

	/** Select a translation discovered for this document. */
	public setDocumentLanguage(language: string): void {
		const src = this.languageSources.get(language);
		if (src) this.src = src;
	}
	private inlineSourceSnapshot: InlineSource | null = null;
	/** Personal annotations share the rendered document's storage scope. */
	private annotations: TpPostItEditor | null = null;

	/** Language imposed by a format-specific subclass, or automatic detection. */
	protected get fixedLanguage(): TpMarkupSinglePageLanguage | null {
		return null;
	}

	protected override connectedCallback(): void {
		super.connectedCallback();
		this.classList.add("tp-markup-single-page");
		this.outputElement.className = "tp-markup-single-page-output";
		this.inlineSourceSnapshot ??= this.readInlineSource();
		this.replaceChildren(this.outputElement);
		this.renderToolbar();
		void this.render();
	}
	/** Removes annotation listeners and floating notes when detached. */
	public disconnectedCallback(): void {
		this.disposeToolbar();
		this.renderToken++;
	}

	protected attributeChangedCallback(name: string): void {
		if (!this.isConnected) return;
		if (name === "toolbar") this.renderToolbar();
		else if (name === "git") this.updateGit();
		else if (name === "logo" || name === "logo-href")
			updateDocumentLogo(this.toolbarElement, this.logo, this.logoHref);
		else if (name === "label") this.updateLabel();
		else if (name === "langs") void this.updateLanguages();
		else {
			void this.render();
			void this.updateLanguages();
		}
	}

	/** Null removes the toolbar; an empty string enables every control. */
	public get toolbar(): string | null {
		return this.getAttribute("toolbar");
	}

	public set toolbar(value: string | null) {
		if (value === null) this.removeAttribute("toolbar");
		else this.setAttribute("toolbar", value);
	}

	public get git(): string {
		return this.getAttribute("git") ?? "";
	}

	public set git(value: string) {
		this.setAttribute("git", value);
	}

	private updateGit(): void {
		const toolbar = this.toolbarElement;
		if (!toolbar) return;
		let source = toolbar.querySelector<HTMLElementTagNameMap["tp-source"]>(
			"tp-source[data-action='git']",
		);
		if (!this.git.trim()) {
			source?.remove();
			return;
		}
		if (!source) {
			source = document.createElement("tp-source");
			source.setAttribute("section", "start");
			source.dataset.action = "git";
			source.url = this.git;
			(toolbar.querySelector("[data-toolbar-start]") ?? toolbar).prepend(
				source,
			);
		} else source.url = this.git;
		updateDocumentLogo(toolbar, this.logo, this.logoHref);
	}

	/**
	 * Website opened in the current tab when activating the toolbar logo. Defaults to ./ when omitted or empty.
	 * @attr logo-href
	 */
	public get logoHref(): string {
		return this.getAttribute("logo-href")?.trim() || "./";
	}
	public set logoHref(value: string) {
		this.setAttribute("logo-href", value);
	}

	/**
	 * @summary Icon name from the tp library or SVG URL displayed at the start of the toolbar, in a borderless button with a fixed height of 2em and proportional width. Empty hides the logo.
	 * @attr logo
	 * @default ""
	 */
	public get logo(): string {
		return this.getAttribute("logo") ?? "";
	}

	public set logo(value: string) {
		this.setAttribute("logo", value);
	}

	public get label(): string {
		return this.getAttribute("label") ?? "";
	}

	public set label(value: string) {
		this.setAttribute("label", value);
	}

	private updateLabel(): void {
		const label = this.toolbarElement?.querySelector(
			".tp-markup-single-page-toolbar-label",
		);
		if (label) label.textContent = this.label;
	}

	private disposeToolbar(): void {
		this.toolbarToken++;
		this.sourceDrawer.dispose();
		this.languageToken++;
		this.annotations?.dispose();
		this.annotations = null;
		this.toolbarElement?.remove();
		this.toolbarElement = null;
		this.calculatorDrawer?.hide();
		this.calculatorDrawer?.remove();
		this.calculatorDrawer = null;
	}

	private renderToolbar(): void {
		this.disposeToolbar();
		const value = this.toolbar;
		if (value === null) return;
		if (!toolbarComponentsReady) {
			const token = this.toolbarToken;
			toolbarComponentsLoading ??= import("./toolbar-components.js").then(
				() => {
					toolbarComponentsReady = true;
				},
			);
			void toolbarComponentsLoading
				.then(() => {
					if (this.isConnected && token === this.toolbarToken)
						this.renderToolbar();
				})
				.catch((error: unknown) =>
					console.error("Unable to load document toolbar", error),
				);
			return;
		}
		const controls = [
			"zip",
			"code",
			"calc",
			"postit",
			"clock",
			"lang",
			"color",
			"theme",
			"screen",
			"fullscreen",
		];
		const selected = new Set(
			value.trim() === ""
				? controls
				: value.split(",").map((name) => name.trim().toLowerCase()),
		);
		const toolbar = document.createElement("tp-toolbar");
		toolbar.className = "tp-markup-single-page-toolbar";
		toolbar.setAttribute("orientation", "horizontal");
		this.toolbarElement = toolbar;
		this.updateGit();
		for (const name of controls) {
			if (!selected.has(name)) continue;
			let control: HTMLElement;
			if (name === "zip") {
				control = document.createElement("tp-icon-button");
				control.setAttribute("color", "currentColor");
				bindArchiveButton(control, this);
			} else if (name === "code" || name === "calc") {
				control = document.createElement("tp-icon-button");
				control.setAttribute("name", name === "calc" ? "calculator" : "code");
				control.setAttribute("label", name === "calc" ? "Calculator" : "Code");
				control.setAttribute("color", "currentColor");
				if (name === "calc") control.setAttribute("library", "components");
				control.addEventListener("click", () => {
					if (name === "calc") this.toggleCalculator();
					else void this.toggleSource();
				});
			} else if (name === "postit") {
				this.annotations = document.createElement("tp-post-it-editor");
				this.annotations.setTarget(this.outputElement);
				this.annotations.setPage(this.pageUrl);
				control = this.annotations;
			} else control = document.createElement(`tp-${name}`);
			if (name === "lang") control.hidden = true;
			control.dataset.action = name;
			control.setAttribute(
				"section",
				["zip", "code", "calc", "postit"].includes(name) ? "start" : "end",
			);
			toolbar.append(control);
		}
		const label = document.createElement("span");
		label.className = "tp-markup-single-page-toolbar-label";
		label.setAttribute("section", "center");
		label.textContent = this.label;
		toolbar.append(label);
		updateDocumentLogo(toolbar, this.logo, this.logoHref);
		this.prepend(toolbar);
		this.updateNavbar();
		void this.updateLanguages();
	}

	private updateNavbar(): void {
		const source = this.getOriginalSource(this.src.trim());
		const language =
			this.fixedLanguage ??
			getLanguageFromPath(source) ??
			this.inlineSourceSnapshot?.language ??
			"markdown";
		const extension = {
			html: "html",
			markdown: "md",
			asciidoc: "adoc",
			restructuredtext: "rst",
			latex: "tex",
		}[language];
		const base = source
			? resolveComponentSourceUrl(this, source).href
			: this.ownerDocument.baseURI;
		void updateDocumentNavbar(this.toolbarElement, [
			new URL(`navbar.${extension}`, base).href,
		]);
	}

	/** Resolve the authored source for the currently selected generated page. */
	private getOriginalSource(src: string): string {
		try {
			const manifest: unknown = JSON.parse(
				this.getAttribute("data-tp-prerendered") ?? "{}",
			);
			if (manifest && typeof manifest === "object" && src) {
				const current = resolveComponentSourceUrl(this, src).href;
				for (const [original, rendered] of Object.entries(manifest)) {
					if (
						typeof rendered === "string" &&
						resolveComponentSourceUrl(this, rendered).href === current
					)
						return original;
				}
			}
		} catch {
			// Older publications only provide the original source attribute.
		}
		return this.getAttribute("data-tp-original-src")?.trim() || src;
	}

	private async updateLanguages(): Promise<void> {
		const token = ++this.languageToken;
		const control = this.toolbarElement?.querySelector("tp-lang");
		this.languageSources.clear();
		if (!control) return;
		control.hidden = true;
		const langs = [
			...new Set(
				this.langs
					.split(",")
					.map((lang) => lang.trim().toLowerCase())
					.filter((lang) => /^[a-z]{2,3}(?:-[a-z0-9]+)*$/.test(lang)),
			),
		];
		const first = langs[0];
		if (!first || langs.length < 2 || !this.src.trim()) return;
		const source = resolveComponentSourceUrl(this, this.src);
		const directory = new URL(".", source);
		const parentLanguage =
			directory.pathname.split("/").filter(Boolean).at(-1) ?? "";
		const translated =
			parentLanguage !== first && langs.includes(parentLanguage);
		const base = translated ? new URL("../", directory) : directory;
		const filename = source.pathname.split("/").at(-1) ?? "";
		this.currentDocumentLanguage = translated ? parentLanguage : first;
		const available = new Map<string, string>();
		for (const lang of langs) {
			const url = new URL(
				`${lang === first ? "" : `${lang}/`}${filename}`,
				base,
			);
			url.search = source.search;
			url.hash = source.hash;
			if (lang === this.currentDocumentLanguage)
				available.set(lang, source.href);
			else {
				try {
					const response = await fetchSourceFile(url.href, { method: "HEAD" });
					if (token !== this.languageToken) return;
					const htmlFallback =
						getLanguageFromPath(source.pathname) !== "html" &&
						response.headers.get("content-type")?.includes("text/html");
					if (response.ok && !response.redirected && !htmlFallback)
						available.set(lang, url.href);
				} catch {
					/* An unavailable translation is not offered. */
				}
			}
			if (token !== this.languageToken) return;
		}
		this.languageSources = available;
		control.langs = [...available.keys()].join(",");
		control.hidden = available.size < 2;
	}

	/** Shows or hides the document calculator. */
	toggleCalculator(): void {
		if (!this.calculatorDrawer) {
			const drawer = document.createElement("tp-drawer") as TpDrawer;
			drawer.setAttribute("label", "Calculator");
			drawer.setAttribute("placement", "end");
			drawer.setAttribute("width", "min(52rem, 100vw)");
			drawer.dataset.role = "calculator-drawer";
			drawer.setContent(document.createElement("tp-calculator"));
			this.append(drawer);
			this.calculatorDrawer = drawer;
		}
		if (this.calculatorDrawer.hasAttribute("open"))
			this.calculatorDrawer.hide();
		else this.calculatorDrawer.show();
	}

	/** Saves the document, draft sources and local resources as a ZIP archive. */
	public async saveArchive(): Promise<void> {
		const original = this.getOriginalSource(this.src.trim());
		const drafts = this.sourceDrawer.drafts();
		const inline = this.inlineSourceSnapshot;
		await saveDocumentArchive(this, {
			sources: original ? [resolveComponentSourceUrl(this, original).href] : [],
			drafts,
			inline:
				!original && inline
					? {
							language: inline.language,
							source: drafts.get("") ?? dedent(inline.source),
						}
					: undefined,
		});
	}

	/** Shows or hides the document source. */
	async toggleSource(): Promise<void> {
		const originalSrc = this.getOriginalSource(this.src.trim());
		const language =
			getLanguageFromPath(originalSrc) ??
			this.inlineSourceSnapshot?.language ??
			this.fixedLanguage;
		await this.sourceDrawer.toggle(this, originalSrc, language, () => {
			if (!originalSrc) return dedent(this.inlineSourceSnapshot?.source ?? "");
			return fetchSourceFile(
				resolveComponentSourceUrl(this, originalSrc).href,
			).then((response) => {
				if (!response.ok)
					throw new Error(`Unable to load source (${response.status}).`);
				return response.text();
			});
		});
	}

	public get src(): string {
		return this.getAttribute("src") ?? "";
	}

	public set src(value: string) {
		if (value.trim() === "") this.removeAttribute("src");
		else this.setAttribute("src", value);
	}

	/** Renders the current draft without closing the source drawer. */
	public async playSource(): Promise<void> {
		if (this.sourceDrawer.apply(this.getOriginalSource(this.src.trim()), false))
			await this.renderPage();
	}

	/** Restores both the original source and the published page. */
	public async resetSource(): Promise<void> {
		if (this.sourceDrawer.apply(this.getOriginalSource(this.src.trim()), true))
			await this.renderPage();
	}

	protected override async render(): Promise<void> {
		this.updateNavbar();
		this.sourceDrawer.hide();
		await this.renderPage();
	}

	private async renderPage(): Promise<void> {
		const token = ++this.renderToken;
		this.pageUrl = "";
		this.annotations?.setPage("");
		this.removeAttribute("data-tp-markup-single-page-rendered");
		this.outputElement.replaceChildren();

		try {
			const rawSrc = this.src.trim();
			const original = this.getOriginalSource(rawSrc);
			const preview = this.sourceDrawer.preview(original);
			const language =
				getLanguageFromPath(original) ??
				this.inlineSourceSnapshot?.language ??
				this.fixedLanguage;
			if (preview !== undefined && language) {
				this.setAttribute("data-tp-markup-single-page-language", language);
				if (original)
					this.setAttribute(
						"data-tp-markup-single-page-source",
						resolveComponentSourceUrl(this, original).pathname,
					);
				else this.removeAttribute("data-tp-markup-single-page-source");
				if (language === "html") {
					this.outputElement.innerHTML = numberDocumentHtml(preview);
					this.finishRender(language, original);
				} else {
					await this.renderMarkupElement(language, token, original, preview);
				}
			} else if (rawSrc !== "") {
				await this.renderExternalSource(rawSrc, token);
			} else {
				await this.renderInlineSource(token);
			}
		} catch (error) {
			if (token !== this.renderToken) return;
			const message = error instanceof Error ? error.message : String(error);
			this.outputElement.innerHTML = `<pre class="tp-markup-single-page-error" role="alert"><code>${escapeHtml(message)}</code></pre>`;
			this.finishRender("html", "");
		}
	}

	private async renderExternalSource(
		src: string,
		token: number,
	): Promise<void> {
		const language = this.fixedLanguage ?? getLanguageFromPath(src);
		if (language === null) {
			throw new Error(`Unsupported single-page source extension: ${src}`);
		}

		this.setAttribute("data-tp-markup-single-page-language", language);
		this.setAttribute(
			"data-tp-markup-single-page-source",
			resolveComponentSourceUrl(this, src).pathname,
		);

		if (language === "html") {
			const currentUrl = resolveComponentSourceUrl(this, src);
			const response = await fetchSourceFile(currentUrl.href, {
				cache: "no-store",
			});
			if (!response.ok) {
				throw new Error(
					`Unable to load HTML file: ${currentUrl.pathname} (${String(response.status)})`,
				);
			}
			if (token !== this.renderToken) return;
			const source = await response.text();
			if (token !== this.renderToken) return;
			this.outputElement.innerHTML = numberDocumentHtml(source);
			this.finishRender(language, src);
			return;
		}

		await this.renderMarkupElement(language, token, src);
	}

	private async renderInlineSource(token: number): Promise<void> {
		const inline = this.inlineSourceSnapshot;
		if (inline === null) {
			throw new Error(
				'Missing single-page source. Provide a supported `src` file or a direct `<script type="tp/...">` child.',
			);
		}

		this.setAttribute("data-tp-markup-single-page-language", inline.language);
		this.removeAttribute("data-tp-markup-single-page-source");

		if (inline.language === "html") {
			this.outputElement.innerHTML = numberDocumentHtml(dedent(inline.source));
			this.finishRender(inline.language, "");
			return;
		}

		await this.renderMarkupElement(inline.language, token, "", inline.source);
	}

	private async renderMarkupElement(
		language: TpMarkupSinglePageLanguage,
		token: number,
		src = "",
		source?: string,
	): Promise<void> {
		const tagName = getRendererTagName(language);
		if (tagName === null) {
			throw new Error(`Unsupported single-page language: ${language}`);
		}
		if (!customElements.get(tagName)) {
			switch (language) {
				case "latex":
					await import("../latex/latex.js");
					break;
				case "markdown":
					await import("../markdown/markdown.js");
					break;
				case "asciidoc":
					await import("../asciidoc/asciidoc.js");
					break;
				case "restructuredtext":
					await import("../restructuredtext/restructuredtext.js");
					break;
			}
		}
		if (token !== this.renderToken || !this.isConnected) return;

		return new Promise((resolve) => {
			const element = document.createElement(tagName);
			const eventName = getRenderedEventName(language);

			element.addEventListener(
				eventName,
				() => {
					if (token === this.renderToken) this.finishRender(language, src);
					resolve();
				},
				{ once: true },
			);

			if (source === undefined) {
				element.setAttribute("src", src);
			} else {
				if (src)
					element.setAttribute(
						"data-tp-source",
						resolveComponentSourceUrl(this, src).href,
					);
				const script = document.createElement("script");
				script.type = SCRIPT_TYPE_BY_LANGUAGE[language];
				script.textContent = source;
				element.append(script);
			}

			this.outputElement.replaceChildren(element);
		});
	}

	private finishRender(
		language: TpMarkupSinglePageLanguage,
		src: string,
	): void {
		this.setAttribute("data-tp-markup-single-page-rendered", "");
		const originalSrc = this.getOriginalSource(src);
		const pageUrl = originalSrc
			? resolveComponentSourceUrl(this, originalSrc).href
			: `${this.ownerDocument.location.href.split("#")[0]}#${this.id || `${this.localName}-${Array.from(this.ownerDocument.querySelectorAll(this.localName)).indexOf(this)}`}`;
		this.pageUrl = pageUrl;
		this.annotations?.setPage(pageUrl);
		const detail = { language, src };
		this.dispatchEvent(
			new CustomEvent("tp-markup-single-page-rendered", {
				bubbles: true,
				detail,
			}),
		);
		if (this.localName !== "tp-markup-single-page")
			this.dispatchEvent(
				new CustomEvent(`${this.localName}-rendered`, {
					bubbles: true,
					detail,
				}),
			);
	}

	private readInlineSource(): InlineSource | null {
		const scripts = Array.from(
			this.querySelectorAll(':scope > script[type^="tp/"]'),
		);

		for (const script of scripts) {
			if (!(script instanceof HTMLScriptElement)) continue;
			const language = LANGUAGE_BY_SCRIPT_TYPE.get(
				`tp/${componentScriptLanguage(this, script, this.fixedLanguage ?? "markdown")}`,
			);
			if (language === undefined || script.textContent === null) continue;
			if (this.fixedLanguage !== null && language !== this.fixedLanguage)
				continue;
			return { language, source: script.textContent };
		}

		return null;
	}
}

if (!customElements.get("tp-markup-single-page")) {
	customElements.define("tp-markup-single-page", TpMarkupSinglePage);
}

declare global {
	interface HTMLElementTagNameMap {
		"tp-markup-single-page": TpMarkupSinglePage;
	}
}
