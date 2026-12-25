/** @module components/markup-converter */
// tp-docgen:dependencies:start
/**
 * @tp-dependency tp-asciidoc-viewer
 * @summary Interactive AsciiDoc viewer with editable source and parser outputs.
 */
/**
 * @tp-dependency tp-base
 * @summary Shared base class for tp-* components.
 */
/**
 * @tp-dependency tp-color
 * @summary Brand color preset controller scoped to the containing element.
 */
/**
 * @tp-dependency tp-divider
 * @summary Visual separator for menus, dropdowns, toolbars, and layouts.
 */
/**
 * @tp-dependency tp-dropdown
 * @summary Dropdown menu component.
 */
/**
 * @tp-dependency tp-fullscreen
 * @summary Fullscreen controller button.
 */
/**
 * @tp-dependency tp-html-viewer
 * @summary Interactive HTML viewer with editable source, live rendering, and DOM inspection.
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
 * @tp-dependency tp-latex-viewer
 * @summary Editable LaTeX documents with rendered HTML and generated source views.
 */
/**
 * @tp-dependency tp-markdown-viewer
 * @summary Interactive Markdown viewer with editable source and parser outputs.
 */
/**
 * @tp-dependency tp-menu
 * @summary Accessible menu component.
 */
/**
 * @tp-dependency tp-restructuredtext-viewer
 * @summary Interactive reStructuredText viewer with editable source and parser outputs.
 */
/**
 * @tp-dependency tp-tabs
 * @summary Accessible tabs component with keyboard and reorder support.
 */
/**
 * @tp-dependency tp-theme
 * @summary Parent-scoped light/dark/auto theme controller with embedded UI.
 */
/**
 * @tp-dependency tp-toolbar
 * @summary Sticky toolbar with start / center / end sections,
 */
/**
 * @credit tp-latex https://www.npmjs.com/package/@tp/tp-latex
 * @summary LaTeX.js conversion and patched TikZJax assets.
 */
/**
 * @credit tp-restructuredtext https://www.npmjs.com/package/@tp/tp-restructuredtext
 * @summary reStructuredText parsing and rendering.
 */
/**
 * @credit tp-utilities https://www.npmjs.com/package/@tp/tp-utilities
 * @summary Shared parsers, games and rendering utilities.
 */
// tp-docgen:dependencies:end

import { dedent } from "../../utilities/code.js";
import { componentScriptLanguage } from "../../utilities/component-script.js";
import {
	convertMarkup,
	htmlToMarkup,
	type MarkupLanguage,
	markupFormats,
	markupLanguageFromPath,
	markupToHtml,
	normalizeMarkupLanguage,
} from "../../utilities/markup-conversion.js";
import { extractMarkupIncludes } from "../../utilities/markup-includes.js";
import { chooseSaveTarget, saveBlob } from "../../utilities/save-file.js";
import { fetchSourceFile } from "../../utilities/source-file.js";
import { resolveComponentSourceUrl } from "../../utilities/source-url.js";
import { type TpComponentStyle, TpRenderable } from "../base/base.js";
import "../tabs/tabs.js";
import { TpDropdown } from "../dropdown/dropdown.js";
import "../menu/menu.js";
import "../icon/icon.js";
import "../icon-button/icon-button.js";
import "../divider/divider.js";
import "../toolbar/toolbar.js";
import "../color/color.js";
import "../theme/theme.js";
import "../fullscreen/fullscreen.js";
import { extractTitledExamples } from "../asciidoc-viewer/asciidoc-viewer.js";
import { extractHtmlExamples } from "../html-viewer/html-viewer.js";
import { extractLatexExamples } from "../latex-viewer/latex-viewer.js";
import { extractFencedExamples } from "../markdown-viewer/markdown-viewer.js";
import "../restructuredtext-viewer/restructuredtext-viewer.js";

import { extractRstViewerExamples } from "@tp/tp-restructuredtext";
import type { TpHtmlViewer } from "../html-viewer/html-viewer.js";
import style from "./markup-converter.css?inline";

type ConverterExample = {
	allowScript?: boolean;
	description?: string;
	label: string;
	source: string;
	language: MarkupLanguage;
	base: string;
	filename: string;
};

const exampleReaders = {
	html: extractHtmlExamples,
	markdown: extractFencedExamples,
	asciidoc: extractTitledExamples,
	latex: extractLatexExamples,
	restructuredtext: (value: string) =>
		/^\.\.\s+example::/m.test(value) ? extractRstViewerExamples(value) : [],
};

function documentExamples(
	source: string,
	language: MarkupLanguage,
	base: string,
	filename: string,
	label: string,
): ConverterExample[] {
	const entries = exampleReaders[language](source);
	return (entries.length ? entries : [{ source, label }]).map((entry) => ({
		...entry,
		language,
		base,
		filename,
	}));
}

/**
 * The custom `<tp-markup-converter>` element provides bidirectional document conversion between HTML, [tp-asciidoc](http://127.0.0.1:4323/), [tp-latex](http://127.0.0.1:4325/), [tp-markdown](http://127.0.0.1:4322/) and [tp-restructuredtext](http://127.0.0.1:4324/), with editable code and rendered previews.
 *
 * @summary Provides bidirectional document conversion between HTML, [tp-asciidoc](http://127.0.0.1:4323/), [tp-latex](http://127.0.0.1:4325/), [tp-markdown](http://127.0.0.1:4322/) and [tp-restructuredtext](http://127.0.0.1:4324/), with editable code and rendered previews.
 * @tagname tp-markup-converter
 * @accessibility Labels the example selector, marks conversions busy and uses a status region for feedback.
 * @accessibilityresponsibility Name each example clearly and check that converted documents retain headings and text alternatives.
 * @cssprop [--tp-markup-converter-menu-icon-size=1.25em] Size of format and action icons.
 * @cssprop [--tp-markup-converter-title-icon-size=1.5em] Size of the converter title icon.
 * @cssprop --tp-toolbar-section-gap Spacing between controls in the toolbar section.
 * @cssprop --tp-toolbar-divider-size Length of the toolbar divider.
 * @attr {string} value = "" - Source text; takes precedence over inline script content.
 * @attr {"html" | "asciidoc" | "latex" | "markdown" | "restructuredtext"} language = "markdown" - Source language; aliases adoc, tex, md and rst are accepted.
 * @attr {string} src = "" - One or more comma-separated source URLs. Each file extension determines its language; src takes precedence over value.
 * @attr {boolean} lite = false - Shows only the five language tabs and their frame.
 * @attr {boolean} show-code = false - Initially displays code and rendered output together in every language viewer.
 * @event tp-markup-converter-change Emitted after a source document has been loaded and converted.
 * @eventdetail tp-markup-converter-change { language: string; value: string }
 * @event tp-markup-converter-error Emitted when loading, conversion or saving fails.
 * @eventdetail tp-markup-converter-error { message: string }
 * @see tp-prose-editor - Edit rich documents before converting them.
 * @see tp-table-editor - Build and convert tables interactively.
 * @example
 * <tp-markup-converter><script type="tp/markdown">
 * # Workshop
 *
 * A **practical** introduction to markup.
 *
 * | Formula | Image |
 * | :--- | :--- |
 * | :latexmath:`E = mc^2` | ![Canoe](/medias/image/canoe.svg){width=160} |
 * [Science and illustration]
 * </script></tp-markup-converter>
 */
export class TpMarkupConverter extends TpRenderable {
	protected static override readonly componentStyle: TpComponentStyle = {
		id: "tp-markup-converter-styles",
		cssText: style,
	};

	public static get observedAttributes(): string[] {
		return ["value", "language", "src", "show-code", "lite"];
	}
	private static sequence = 0;
	private inlineSource = "";
	private inlineLanguage = "markdown";
	private examples: ConverterExample[] = [];
	private selectedExample = 0;
	private readonly exampleDescriptions = new Map<string, string>();
	private initialized = false;
	private revision = 0;
	private request?: AbortController;
	private ready: Promise<void> = Promise.resolve();
	private outputs = new Map<MarkupLanguage, string>();
	private originalOutputs = new Map<MarkupLanguage, string>();
	private originalLanguage: MarkupLanguage = "markdown";
	private originalBase = "";
	private loadedLanguage: MarkupLanguage = "markdown";
	private loadError: unknown;
	private filename = "document";
	private sourceBase = "";
	private batch = false;
	public get value(): string {
		return this.getAttribute("value") ?? this.inlineSource;
	}
	public set value(value: string) {
		this.setAttribute("value", value);
	}
	public get language(): string {
		return this.getAttribute("language") ?? this.inlineLanguage;
	}
	public set language(value: string) {
		this.setAttribute("language", value);
	}
	public get src(): string {
		return this.getAttribute("src") ?? "";
	}
	public set src(value: string) {
		this.setAttribute("src", value);
	}
	protected override connectedCallback(): void {
		super.connectedCallback();
		if (!this.initialized) {
			const script = this.querySelector<HTMLScriptElement>(
				":scope > script[type^='tp/']",
			);
			const template =
				this.querySelector<HTMLTemplateElement>(":scope > template");
			const html =
				template?.innerHTML ??
				(this.querySelector(':scope > div[role="example"]')
					? this.innerHTML
					: "");
			this.inlineSource = dedent(script?.textContent ?? html);
			this.inlineLanguage = script
				? componentScriptLanguage(this, script, "markdown")
				: html
					? "html"
					: "markdown";
			for (const term of this.querySelectorAll(":scope > dl > dt")) {
				const detail = term.nextElementSibling;
				if (detail?.localName === "dd")
					this.exampleDescriptions.set(
						term.textContent.trim(),
						detail.textContent.trim(),
					);
			}
			this.initialized = true;
		}
		this.ready = this.load();
	}
	protected attributeChangedCallback(name: string): void {
		if (name === "lite") return;
		if (name === "show-code") {
			for (const viewer of this.querySelectorAll("[data-converter-viewer]"))
				viewer.toggleAttribute("show-code", this.hasAttribute("show-code"));
			return;
		}
		if (this.isConnected && this.initialized && !this.batch)
			this.ready = this.load();
	}
	protected disconnectedCallback(): void {
		this.revision++;
		this.request?.abort();
	}
	/** Returns the source for a target language after the current conversion finishes. */
	public async getMarkup(language?: string): Promise<string> {
		await this.ready;
		if (this.loadError) throw this.loadError;
		return (
			this.outputs.get(
				normalizeMarkupLanguage(language ?? this.loadedLanguage),
			) ?? ""
		);
	}
	/** Replaces the source and selects its language tab. */
	public setSource(value: string, language: string): void {
		const normalized = normalizeMarkupLanguage(language);
		this.reflectSource(value, normalized);
		if (this.isConnected) this.ready = this.load();
	}
	private reflectSource(value: string, language: MarkupLanguage): void {
		this.batch = true;
		this.removeAttribute("src");
		this.language = language;
		this.value = value;
		this.batch = false;
	}
	private fail(error: unknown): void {
		const message = error instanceof Error ? error.message : String(error);
		const status = this.querySelector<HTMLElement>("[data-converter-status]");
		if (status) {
			status.textContent = message;
			status.setAttribute("role", "alert");
		}
		this.dispatchEvent(
			new CustomEvent("tp-markup-converter-error", {
				bubbles: true,
				detail: { message },
			}),
		);
	}
	private async readExamples(signal: AbortSignal): Promise<ConverterExample[]> {
		// A page can contain example blocks which belong to the document itself.
		if (!this.src && this.hasAttribute("data-document-source")) {
			return [
				{
					source: this.value,
					language: normalizeMarkupLanguage(this.language),
					base: this.dataset.documentSource || this.baseURI,
					filename: this.filename,
					label: "Document",
				},
			];
		}
		if (!this.src)
			return documentExamples(
				this.value,
				normalizeMarkupLanguage(this.language),
				this.baseURI,
				this.filename,
				"Example",
			);
		const files = this.src.startsWith("data:")
			? [this.src]
			: this.src
					.split(",")
					.map((path) => path.trim())
					.filter(Boolean);
		const examples: ConverterExample[] = [];
		for (const file of files) {
			const url = resolveComponentSourceUrl(this, file);
			const response = await fetchSourceFile(url.href, { signal });
			if (!response.ok)
				throw new Error(`Unable to load document (${response.status}).`);
			const label = url.pathname.split("/").pop() || "document";
			const source = await response.text();
			const language = markupLanguageFromPath(url.href);
			const entries = documentExamples(
				source,
				language,
				url.href,
				label.replace(/\.[^.]+$/, ""),
				label,
			);
			// Only inherit the explicit opt-in of same-origin documentation catalogs.
			if (
				language === "html" &&
				url.origin === location.origin &&
				/\/docs\/components\/[^/]+\/examples\/examples\.html$/.test(
					url.pathname,
				) &&
				new DOMParser()
					.parseFromString(source, "text/html")
					.querySelector(
						"body > tp-html-viewer[allow-script]:only-child > template",
					)
			) {
				for (const entry of entries) entry.allowScript = true;
			}
			examples.push(...entries);
		}
		return examples;
	}
	private async load(
		selection?: number,
		edit?: { source: string; language: MarkupLanguage },
	): Promise<void> {
		const revision = ++this.revision;
		this.request?.abort();
		this.request = new AbortController();
		this.outputs.clear();
		this.loadError = undefined;
		this.setAttribute("aria-busy", "true");
		if (!edit && selection === undefined) {
			this.examples = [];
			this.originalOutputs.clear();
			this.innerHTML =
				'<p data-converter-status role="status">Loading document…</p>';
		}
		try {
			let source = edit?.source ?? this.value;
			let base = this.sourceBase || this.baseURI;
			let language = edit?.language ?? normalizeMarkupLanguage(this.language);
			if (!edit) {
				const examples =
					selection === undefined
						? await this.readExamples(this.request.signal)
						: this.examples;
				if (revision !== this.revision || !this.isConnected) return;
				const index = selection ?? 0;
				const active = examples[index];
				if (!active) throw new Error("Missing document example.");
				this.examples = examples;
				this.selectedExample = index;
				({ source, base, language } = active);
				this.filename = active.filename;
			}
			// Do not block access to the original page on a parser or an external include.
			const showOriginal = !edit && this.hasAttribute("data-document-source");
			if (showOriginal) {
				this.loadedLanguage = language;
				this.sourceBase = base;
				this.outputs.set(language, source);
				this.render();
			}
			const html = extractMarkupIncludes(source, language).includes.length
				? undefined
				: await markupToHtml(source, language, base);
			const outputs = new Map<MarkupLanguage, string>();
			for (const format of markupFormats) {
				const code =
					format.language === language
						? source
						: html !== undefined
							? htmlToMarkup(html, format.language)
							: await convertMarkup(source, language, format.language, {
									baseURL: base,
								});
				outputs.set(
					format.language,
					format.language === "html" || format.language === "latex"
						? code.replace(/(?:\r?\n[ \t]*)+$/, "")
						: code,
				);
			}
			if (revision !== this.revision || !this.isConnected) return;
			this.sourceBase = base;
			this.outputs = outputs;
			if (!edit) {
				this.originalOutputs = new Map(outputs);
				this.originalLanguage = language;
				this.originalBase = base;
			}
			this.loadedLanguage = language;
			if (edit || showOriginal)
				this.syncEditors(showOriginal ? language : undefined);
			else {
				const tabs = this.querySelector("tp-tabs[data-converter-formats]");
				const selectedTab =
					selection === undefined ? null : tabs?.getAttribute("selected");
				const pickerFocused =
					this.ownerDocument.activeElement?.matches(
						"[data-converter-example]",
					) && this.contains(this.ownerDocument.activeElement);
				this.render(selectedTab == null ? undefined : Number(selectedTab));
				if (pickerFocused)
					this.querySelector<HTMLSelectElement>(
						"[data-converter-example]",
					)?.focus();
			}
			this.dispatchEvent(
				new CustomEvent("tp-markup-converter-change", {
					bubbles: true,
					detail: { language, value: source },
				}),
			);
		} catch (error) {
			if (revision !== this.revision || !this.isConnected) return;
			this.loadError = error;
			if (!edit && !this.hasAttribute("data-document-source")) {
				this.originalOutputs.clear();
				this.innerHTML = '<p data-converter-status role="status"></p>';
				this.addExampleSelector(this);
			}
			this.fail(error);
		} finally {
			if (revision === this.revision) this.removeAttribute("aria-busy");
		}
	}
	private addExampleSelector(host: Element): void {
		if (this.examples.length <= 1) return;
		const select = document.createElement("select");
		select.dataset.converterExample = "";
		select.setAttribute("aria-label", "Example");
		for (const example of this.examples) select.add(new Option(example.label));
		select.selectedIndex = this.selectedExample;
		select.addEventListener("change", () => {
			this.ready = this.load(select.selectedIndex);
		});
		const label = document.createElement("label");
		label.className = "tp-markup-converter-example-label";
		label.append("Example", select);
		const row = document.createElement("div");
		row.className = "tp-markup-converter-example";
		row.append(label);
		const example = this.examples[this.selectedExample];
		const description =
			example?.description ||
			this.exampleDescriptions.get(example?.label ?? "");
		if (description) {
			const note = document.createElement("span");
			note.id = `tp-markup-converter-description-${++TpMarkupConverter.sequence}`;
			note.textContent = description;
			select.setAttribute("aria-describedby", note.id);
			row.append(note);
		}
		host.prepend(row);
	}
	private sourceLabel(): string {
		const format = markupFormats.find(
			(item) => item.language === this.loadedLanguage,
		);
		return `Source: <tp-icon library="languages" name="${format?.icon ?? "file_type_html"}" size="var(--tp-markup-converter-menu-icon-size)" aria-hidden="true"></tp-icon><span data-converter-source-name>${format?.language === "html" ? "HTML" : (format?.label ?? this.loadedLanguage)}</span>`;
	}
	protected override render(
		selectedTab = markupFormats.findIndex(
			(f) => f.language === this.loadedLanguage,
		),
	): void {
		const id = `tp-markup-converter-files-${++TpMarkupConverter.sequence}`;
		const icon = (name: string) =>
			`<tp-icon library="languages" name="${name}" size="var(--tp-markup-converter-menu-icon-size)" aria-hidden="true"></tp-icon>`;
		const items = (action: string) =>
			markupFormats
				.map(
					(f) =>
						`<li data-${action}="${f.language}">${icon(f.icon)} ${f.label}</li>`,
				)
				.join("");
		this.innerHTML = `<tp-toolbar class="tp-markup-converter-toolbar" data-help-group="Files">
   <span section="start" class="tp-markup-converter-title"><tp-icon library="components" name="markup-converter" size="var(--tp-markup-converter-title-icon-size)"></tp-icon> Markup converter</span>
   <tp-divider section="start" orientation="vertical" inline class="tp-markup-converter-title-divider"></tp-divider>
   <tp-icon-button section="start" id="${id}" name="file" label="Files" data-help-description="Import a document or save it in another markup format." pill></tp-icon-button>
   <tp-dropdown section="start" data-converter-files anchor="#${id}" placement="bottom" outside-click><tp-menu><ul>
   <li><span class="tp-markup-converter-menu-label"><tp-icon name="file-import" size="var(--tp-markup-converter-menu-icon-size)"></tp-icon> Import</span><ul>${items("import")}</ul></li>
   <li><span class="tp-markup-converter-menu-label"><tp-icon name="file-upload-as" size="var(--tp-markup-converter-menu-icon-size)"></tp-icon> Export as</span><ul>${items("save")}</ul></li>
   </ul></tp-menu></tp-dropdown><span section="center" data-converter-source aria-live="polite">${this.sourceLabel()}</span><input data-converter-file type="file" hidden><tp-color section="end"></tp-color><tp-theme section="end"></tp-theme><tp-fullscreen section="end"></tp-fullscreen></tp-toolbar>
   <p data-converter-status role="status"></p>
   <tp-tabs data-converter-formats selected="${selectedTab}"><dl>
   ${markupFormats
			.map(
				(
					f,
				) => `<dt>${icon(f.icon)} ${f.label}</dt><dd data-converter-format="${f.language}">
<div data-converter-viewer-host id="${id}-${f.language}-viewer"></div></dd>`,
			)
			.join("")}
   </dl></tp-tabs>`;
		const formats = this.querySelector("[data-converter-formats]");
		if (formats) this.addExampleSelector(formats);
		const candidate = this.querySelector("[data-converter-files]");
		const dropdown = candidate instanceof TpDropdown ? candidate : null;
		const trigger = this.querySelector<HTMLElement>(`#${id}`);
		trigger?.setAttribute("aria-haspopup", "menu");
		trigger?.setAttribute("aria-expanded", "false");
		trigger?.addEventListener("click", () => dropdown?.toggle());
		dropdown?.addEventListener("tp-dropdown-toggle", () =>
			trigger?.setAttribute("aria-expanded", String(dropdown.open)),
		);
		for (const panel of this.querySelectorAll<HTMLElement>(
			"[data-converter-format]",
		)) {
			const language = normalizeMarkupLanguage(
				panel.dataset.converterFormat ?? "",
			);
			const viewer = document.createElement(
				`tp-${language}-viewer`,
			) as TpHtmlViewer;
			viewer.setAttribute("lite", "");
			if (
				language === "latex" &&
				this.examples[this.selectedExample]?.allowScript
			)
				viewer.setAttribute("allow-script", "");
			viewer.toggleAttribute("show-code", this.hasAttribute("show-code"));
			viewer.setAttribute("data-converter-viewer", "");
			viewer.setAttribute("data-tp-source", this.sourceBase || this.baseURI);
			const source = document.createElement("script");
			source.type = `tp/${language}`;
			source.textContent = this.outputs.get(language) ?? "";
			viewer.append(source);
			void viewer.setValue(source.textContent);
			viewer.addEventListener("tp-markup-viewer-run", (event) => {
				if (event.target !== viewer) return;
				event.preventDefault();
				void this.convert(language).catch((error) => this.fail(error));
			});
			viewer.addEventListener("tp-markup-viewer-reset", (event) => {
				if (event.target !== viewer) return;
				event.preventDefault();
				this.resetDocument();
			});
			panel.querySelector("[data-converter-viewer-host]")?.append(viewer);
		}
		for (const button of this.querySelectorAll<HTMLElement>("[data-save]"))
			button.addEventListener("click", () => {
				if (button.closest("tp-dropdown")) dropdown?.hide();
				void this.save(button.dataset.save ?? "html").catch((error) =>
					this.fail(error),
				);
			});
		const input = this.querySelector<HTMLInputElement>("[data-converter-file]");
		for (const item of this.querySelectorAll<HTMLElement>("[data-import]"))
			item.addEventListener("click", () => {
				this.openImport(item.dataset.import ?? "html");
			});
		input?.addEventListener("change", () => {
			const file = input.files?.[0];
			if (file) void this.importFile(file).catch((error) => this.fail(error));
			input.value = "";
		});
	}
	/** Opens the source-file chooser with the requested markup format filter. */
	public openImport(language: string): void {
		const input = this.querySelector<HTMLInputElement>("[data-converter-file]");
		if (!input) return;
		this.querySelector<TpDropdown>("[data-converter-files]")?.hide();
		input.accept =
			markupFormats.find(
				(format) => format.language === normalizeMarkupLanguage(language),
			)?.accept ?? "";
		input.click();
	}

	/** Restores the initially loaded source and updates all conversions. */
	resetDocument(): void {
		if (!this.originalOutputs.size) return;
		++this.revision;
		this.request?.abort();
		const value = this.originalOutputs.get(this.originalLanguage) ?? "";
		if (this.examples.length <= 1)
			this.reflectSource(value, this.originalLanguage);
		this.sourceBase = this.originalBase;
		this.outputs = new Map(this.originalOutputs);
		this.loadedLanguage = this.originalLanguage;
		this.loadError = undefined;
		this.ready = Promise.resolve();
		this.removeAttribute("aria-busy");
		this.syncEditors();
		this.dispatchEvent(
			new CustomEvent("tp-markup-converter-change", {
				bubbles: true,
				detail: { language: this.originalLanguage, value },
			}),
		);
	}
	/** Converts edited code into all five formats without replacing the active editor. */
	public async convert(language: string): Promise<void> {
		const normalized = normalizeMarkupLanguage(language);
		const editor = this.querySelector(
			`[data-converter-format="${normalized}"]`,
		)?.querySelector<TpHtmlViewer>("[data-converter-viewer]");
		if (!editor) return;
		const value = editor.hasAttribute("data-tp-viewer-ready")
			? editor.getValue()
			: (this.outputs.get(normalized) ?? "");
		if (this.examples.length <= 1) this.reflectSource(value, normalized);
		this.ready = this.load(undefined, { source: value, language: normalized });
		await this.ready;
		if (this.loadError) throw this.loadError;
	}
	private syncEditors(preserve?: MarkupLanguage): void {
		const sourceLabel = this.querySelector("[data-converter-source]");
		if (sourceLabel) sourceLabel.innerHTML = this.sourceLabel();
		const status = this.querySelector<HTMLElement>("[data-converter-status]");
		if (status) {
			status.textContent = "";
			status.setAttribute("role", "status");
		}
		for (const panel of this.querySelectorAll<HTMLElement>(
			"[data-converter-format]",
		)) {
			const language = normalizeMarkupLanguage(
				panel.dataset.converterFormat ?? "html",
			);
			if (language === preserve) continue;
			const viewer = panel.querySelector<TpHtmlViewer>(
				"[data-converter-viewer]",
			);
			const value = this.outputs.get(language) ?? "";
			if (viewer)
				void viewer.setValue(value).catch((error) => this.fail(error));
		}
	}

	/** Loads a markup file as the new source document. */
	async importFile(file: File): Promise<void> {
		const language = markupLanguageFromPath(file.name);
		const source = await file.text();
		this.filename = file.name.replace(/\.[^.]+$/, "");
		this.setSource(source, language);
	}
	/** Saves the current conversion in the requested language. */
	async save(language: string): Promise<void> {
		const normalized = normalizeMarkupLanguage(language);
		const format = markupFormats.find((f) => f.language === normalized);
		if (!format) return;
		const source =
			this.querySelector(`[data-converter-format="${normalized}"]`)
				?.querySelector<TpHtmlViewer>(
					"[data-converter-viewer][data-tp-viewer-ready]",
				)
				?.getValue() ??
			this.outputs.get(normalized) ??
			"";
		const target = await chooseSaveTarget({
			suggestedName: `${this.filename}.${format.extension}`,
			extension: `.${format.extension}`,
			mimeType: normalized === "html" ? "text/html" : "text/plain",
			description: format.label,
		});
		if (target)
			await saveBlob(
				new Blob([source], { type: "text/plain;charset=utf-8" }),
				target,
			);
	}
}
if (!customElements.get("tp-markup-converter"))
	customElements.define("tp-markup-converter", TpMarkupConverter);
declare global {
	interface HTMLElementTagNameMap {
		"tp-markup-converter": TpMarkupConverter;
	}
}

export type { MarkupConversionOptions } from "../../utilities/markup-conversion.js";
/** Programmatic conversion independent of the component UI. */
export {
	convertMarkup as convert,
	convertMarkupFile as convertFile,
} from "../../utilities/markup-conversion.js";
