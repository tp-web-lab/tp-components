/**
 * @module components/component-editor
 * @summary Configure an example using its component manifest and an isolated live preview.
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
 * @tp-dependency tp-checkbox-list
 * @summary Transforms a list into a group of checkboxes.
 */
/**
 * @tp-dependency tp-cluster
 * @summary Flexible cluster layout component.
 */
/**
 * @tp-dependency tp-code-editor
 * @summary CodeMirror-based code editor component.
 */
/**
 * @tp-dependency tp-datefield
 * @summary Native date field with labels, constraints, picker access, and clearing.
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
 * @tp-dependency tp-numberfield
 * @summary Numeric field with an optional native range slider.
 */
/**
 * @tp-dependency tp-radio-list
 * @summary Transforms a list into a group of radio buttons.
 */
/**
 * @tp-dependency tp-tabs
 * @summary Accessible tabs component with keyboard and reorder support.
 */
/**
 * @tp-dependency tp-textfield
 * @summary Single-line and automatically growing multiline text field.
 */
/**
 * @tp-dependency tp-timefield
 * @summary Native time field with labels, constraints, picker access, and clearing.
 */
/**
 * @credit tp-utilities https://www.npmjs.com/package/@tp/tp-utilities
 * @summary Shared parsers, games and rendering utilities.
 */
// tp-docgen:dependencies:end

import { type DefaultTreeAdapterTypes, parseFragment } from "parse5";
import { componentScriptSelector } from "../../utilities/component-script.js";
import { initialIntegerAttribute } from "../../utilities/initial-layout.js";
import { latexMarkup } from "../../utilities/latex-markup.js";
import { nativeMarkup } from "../../utilities/native-markup.js";
import { fetchSourceFile } from "../../utilities/source-file.js";
import {
	getComponentSourceBaseUrl,
	resolveComponentSourceUrl,
} from "../../utilities/source-url.js";
import { type TpComponentStyle, TpRenderable } from "../base/base.js";
import "../button/button.js";
import "../icon/icon.js";
import "../checkbox-list/checkbox-list.js";
import "../radio-list/radio-list.js";
import "../textfield/textfield.js";
import "../numberfield/numberfield.js";
import "../datefield/datefield.js";
import "../timefield/timefield.js";
import "../cluster/cluster.js";
import "../tabs/tabs.js";
import "../html-viewer/html-viewer.js";
import "../icon-button/icon-button.js";
import "../code-editor/code-editor.js";
import {
	type TpComponentManifest as Api,
	type TpComponentDocItem as ApiItem,
	componentAttributes,
	getComponentDoc,
} from "../../utilities/component-doc.js";
import catalog from "../component-viewer/controls.json";
import style from "./component-editor.css?inline";

type Choices = {
	values?: string[];
	choices?: { label: string; value: string }[];
};
type ValueControl = HTMLElement & { value: string };
const controlsCatalog: Record<string, Record<string, Choices>> = catalog;
const escapeHtml = (value: string) =>
	value
		.replaceAll("&", "&amp;")
		.replaceAll("<", "&lt;")
		.replaceAll('"', "&quot;");
/** Shorten boolean attributes without touching text, scripts or quoted values. */
function booleanHtmlSource(
	source: string,
	tag: string,
	attributes: ApiItem[],
): string {
	const names = new Set(
		attributes
			.filter((item) => item.type === "boolean")
			.map((item) => item.name),
	);
	const edits: { start: number; end: number; name: string }[] = [];
	const visit = (node: DefaultTreeAdapterTypes.Node): void => {
		if ("tagName" in node && node.tagName === tag) {
			for (const attribute of node.attrs) {
				const location = node.sourceCodeLocation?.attrs?.[attribute.name];
				if (names.has(attribute.name) && attribute.value === "" && location) {
					edits.push({
						start: location.startOffset,
						end: location.endOffset,
						name: attribute.name,
					});
				}
			}
		}
		if ("childNodes" in node) for (const child of node.childNodes) visit(child);
		if ("content" in node) visit(node.content);
	};
	visit(parseFragment(source, { sourceCodeLocationInfo: true }));
	for (const edit of edits.sort((left, right) => right.start - left.start)) {
		source = source.slice(0, edit.start) + edit.name + source.slice(edit.end);
	}
	return source;
}
function defaultValue(item: ApiItem): string {
	const value = item.default ?? "";
	try {
		return String(JSON.parse(value));
	} catch {
		return value.replace(/^'(.*)'$/, "$1");
	}
}
function fieldTag(item: ApiItem): string {
	switch (item.type?.toLowerCase()) {
		case "number":
		case "integer":
			return "tp-numberfield";
		case "date":
			return "tp-datefield";
		case "time":
			return "tp-timefield";
		default:
			return "tp-textfield";
	}
}

/**
 * @tagname tp-component-editor
 * @accessibility Labels the demo region and provides keyboard controls for resetting the example, reloading the preview and displaying its source.
 * @summary Edits a TP component using its documented attributes and content.
 * @attr {string} tag = "" - Component tag, inferred from the example when omitted.
 * @attr {string} src = "" - External HTML example.
 * @attr {string} api-src = "" - Override the component manifest URL.
 * @attr {boolean} demo = false - Synchronize runtime changes from the interactive preview.
 * @event tp-component-editor-ready Emitted when the controls and preview are available.
 * @example
 * <tp-component-editor tag="tp-button"></tp-component-editor>
 */
export class TpComponentEditor extends TpRenderable {
	protected static override readonly componentStyle: TpComponentStyle = {
		id: "tp-component-editor-styles",
		cssText: style,
	};
	private toggleSourceAction: () => void | Promise<void> = () => {};

	private inlineSource: string | null = null;
	private source = "";
	private contentOverride: string | null = null;
	private baseUrl = "";
	private componentTag = "";
	private editable = false;
	private api: Api | null = null;
	private values = new Map<string, string | null>();
	private cleared = new Set<string>();
	private revision = 0;
	private request: AbortController | null = null;
	private previewObserver: MutationObserver | null = null;
	private preview: Element | null = null;
	private pendingPreviewValues = new Map<string, string | null>();

	public static override get observedAttributes(): string[] {
		return [...TpRenderable.observedAttributes, "tag", "src", "api-src"];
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
		void this.load();
	}
	protected override attributeChangedCallback(name: string): void {
		if (this.isConnected && ["tag", "src", "api-src"].includes(name))
			void this.load();
	}
	protected disconnectedCallback(): void {
		this.revision++;
		this.request?.abort();
		this.previewObserver?.disconnect();
		this.preview = null;
	}
	private get attributesApi(): ApiItem[] {
		const attributes = this.api ? componentAttributes(this.api) : [];
		if (
			!this.hasAttribute("demo") &&
			!attributes.some((item) => item.name === "class")
		) {
			attributes.unshift({ name: "class", type: "string" });
		}
		return attributes;
	}

	private async load(): Promise<void> {
		const revision = ++this.revision;
		this.request?.abort();
		this.previewObserver?.disconnect();
		this.preview = null;
		this.request = new AbortController();
		const signal = this.request.signal;
		this.innerHTML = '<p role="status">Loading component API…</p>';
		try {
			this.baseUrl = getComponentSourceBaseUrl(this);
			let source = this.inlineSource ?? "";
			if (this.src.trim()) {
				this.baseUrl = resolveComponentSourceUrl(this, this.src).href;
				const response = await fetchSourceFile(this.baseUrl, { signal });
				if (!response.ok)
					throw new Error(`Unable to load example (${response.status}).`);
				source = await response.text();
			}
			if (revision !== this.revision) return;
			const parsed = new DOMParser().parseFromString(source, "text/html");
			const inferred = [...parsed.body.querySelectorAll("*")].find((item) =>
				item.localName.startsWith("tp-"),
			)?.localName;
			const tag = this.tag.trim() || inferred || "";
			if (!/^tp-[a-z0-9]+(?:-[a-z0-9]+)*$/.test(tag))
				throw new Error(
					"Provide a component tag or an HTML example containing a tp-* component.",
				);

			const api = await getComponentDoc(
				tag,
				this.apiSrc ? resolveComponentSourceUrl(this, this.apiSrc) : undefined,
			);
			if (revision !== this.revision) return;
			this.api = api;
			this.componentTag = tag;
			this.contentOverride = null;
			this.source = source || api.examples?.[0]?.code || `<${tag}></${tag}>`;
			const original = new DOMParser()
				.parseFromString(this.source, "text/html")
				.querySelector(tag);
			// A contextual example may load the component from a chapter or another document.
			this.values = new Map(
				this.attributesApi.map((item) => [
					item.name,
					original?.getAttribute(item.name) ?? null,
				]),
			);
			this.cleared.clear();
			this.editable = original !== null;
			this.render();
			this.dispatchEvent(
				new CustomEvent("tp-component-editor-ready", {
					detail: { tag, editable: this.editable },
				}),
			);
		} catch (error) {
			if (revision !== this.revision || signal.aborted) return;
			const message = document.createElement("p");
			message.setAttribute("role", "alert");
			message.textContent =
				error instanceof Error ? error.message : String(error);
			this.replaceChildren(message);
		}
	}
	private choices(
		item: ApiItem,
	): { label: string; value: string }[] | undefined {
		const settings = controlsCatalog[this.componentTag]?.[item.name];
		const configured =
			settings?.choices ??
			settings?.values?.map((value) => ({ label: value, value }));
		if (configured) return configured;
		// Closed string unions in a fresh API work before the catalog is rebuilt.
		// Open unions (for example "small" | string) must remain editable fields.
		const members = item.type?.split("|").map((member) => member.trim());
		if (!members || members.length < 2) return undefined;
		const values: string[] = [];
		for (const member of members) {
			const literal = member.match(/^(?:"([^"\\]*)"|'([^'\\]*)')$/);
			if (!literal) return undefined;
			values.push(literal[1] ?? literal[2] ?? "");
		}
		return [...new Set(values)].map((value) => ({ label: value, value }));
	}
	protected override render(): void {
		const api = this.api;
		if (!api) return;
		const editing = this.editable
			? `<h3>Attributes setting</h3><div data-component-controls></div><h3>Content setting</h3><tp-textfield data-component-content label="Content (HTML)" clearable multiline rows="${initialIntegerAttribute(this, "--tp-component-viewer-content-rows", 2)}"></tp-textfield><div class="tp-component-viewer-actions"><tp-button data-component-reset>Reset defaults</tp-button><tp-button data-component-reload>Reload preview</tp-button></div><p>Reload preview applies initialization-only settings.</p>`
			: `<p>The example does not contain an editable &lt;${escapeHtml(this.componentTag)}&gt; element.</p>`;
		this.innerHTML = `<section class="tp-component-viewer-demo" aria-label="Component demo"><div data-component-preview></div><tp-icon-button data-component-source-toggle name="code" label="Show markup source" aria-pressed="false"></tp-icon-button><div data-component-source hidden></div>${editing}</section>`;
		const content = this.querySelector<ValueControl>(
			"[data-component-content]",
		);
		if (content) {
			content.value =
				this.configuredDocument().querySelector(this.componentTag)?.innerHTML ??
				"";
			content.addEventListener("input", () => {
				if (this.contentOverride === content.value) return;
				this.contentOverride = content.value;
				this.renderPreview();
			});
		}
		const toggle = this.querySelector("[data-component-source-toggle]");
		this.toggleSourceAction = () => {
			const panel = this.querySelector<HTMLElement>("[data-component-source]");
			if (!panel || !toggle) return;
			panel.hidden = !panel.hidden;
			toggle.setAttribute("aria-pressed", String(!panel.hidden));
			toggle.setAttribute(
				"label",
				panel.hidden ? "Show markup source" : "Hide markup source",
			);
			this.syncSource();
		};
		toggle?.addEventListener("click", () => {
			void this.toggleSource();
		});
		const container = this.querySelector("[data-component-controls]");
		const booleans = this.attributesApi.filter(
			(item) => item.type === "boolean",
		);
		if (booleans.length) {
			const control = document.createElement(
				"tp-checkbox-list",
			) as ValueControl;
			control.setAttribute("label", "Boolean attributes");
			control.setAttribute("label-position", "top");
			control.setAttribute("orientation", "horizontal");
			control.dataset.componentBooleans = "";
			control.innerHTML = `<ul>${booleans.map((item) => `<li>${escapeHtml(item.name)}</li>`).join("")}</ul>`;
			container?.append(control);
			control.addEventListener("change", () => {
				const selected = new Set(control.value.split(","));
				for (const [index, item] of booleans.entries()) {
					this.apply(item.name, selected.has(String(index + 1)) ? "" : null);
				}
			});
		}
		const fields = document.createElement("tp-cluster");
		fields.setAttribute("align", "start");
		fields.dataset.componentFields = "";
		container?.append(fields);
		const nonBooleans = this.attributesApi.filter(
			(item) => item.type !== "boolean",
		);
		const ordered = [
			...nonBooleans.filter((item) => this.choices(item)),
			...nonBooleans.filter((item) => !this.choices(item)),
		];
		for (const item of ordered) {
			const choices = this.choices(item);
			const instrument =
				(this.api?.tagname === "tp-abc-music" ||
					this.api?.tagname === "tp-abc-music-viewer") &&
				item.name === "instrument";
			const control = document.createElement(
				instrument ? "select" : choices ? "tp-radio-list" : fieldTag(item),
			) as ValueControl;
			control.dataset.componentSetting = item.name;
			if (
				(this.api?.tagname === "tp-abc-music" ||
					this.api?.tagname === "tp-abc-music-viewer") &&
				item.name === "value"
			) {
				control.setAttribute("multiline", "");
				control.setAttribute("rows", "4");
				control.style.flexBasis = "100%";
			}
			control.setAttribute("label", item.name);
			control.setAttribute("label-position", "top");
			if (choices) {
				control.setAttribute("select", "");
				control.setAttribute("orientation", "vertical");
				control.innerHTML = `<ul>${choices.map((choice) => `<li>${escapeHtml(choice.label || "Default")}</li>`).join("")}</ul>`;
			} else {
				control.setAttribute("clearable", "");
				control.setAttribute("placeholder", defaultValue(item));
			}
			if (instrument) {
				const label = document.createElement("label");
				label.textContent = item.name;
				label.style.display = "grid";
				label.append(control);
				fields.append(label);
				for (let i = 0; i < 128; i++)
					control.append(new Option(String(i), String(i)));
				void import("abcjs")
					.then(({ default: abcjs }) => {
						const names: readonly string[] = abcjs.synth.instrumentIndexToName;
						for (const option of control.querySelectorAll("option")) {
							const name = names[Number(option.value)];
							if (name)
								option.textContent = `${option.value} · ${name.replaceAll("_", " ")}`;
						}
					})
					.catch(() => {
						/* Numeric programs remain usable if names cannot be loaded. */
					});
			} else fields.append(control);
			control.addEventListener("change", () => {
				const value = choices
					? (choices[Number(control.value) - 1]?.value ?? "")
					: control.value;
				if (value === "") this.cleared.add(item.name);
				else this.cleared.delete(item.name);
				this.apply(item.name, value === "" ? null : value);
			});
		}
		this.querySelector("[data-component-reset]")?.addEventListener(
			"click",
			() => this.resetDefaults(),
		);
		this.querySelector("[data-component-reload]")?.addEventListener(
			"click",
			() => this.renderPreview(),
		);
		this.syncControls();
		this.renderPreview();
	}
	private apply(name: string, value: string | null): void {
		this.values.set(name, value);
		if (!this.preview) this.pendingPreviewValues.set(name, value);
		if (value === null) this.preview?.removeAttribute(name);
		else this.preview?.setAttribute(name, value);
		this.syncSource();
	}
	private syncControls(): void {
		const booleans = this.attributesApi.filter(
			(item) => item.type === "boolean",
		);
		const control = this.querySelector<ValueControl>(
			"[data-component-booleans]",
		);
		if (control)
			control.value = booleans
				.flatMap((item, index) =>
					this.values.get(item.name) !== null ? [String(index + 1)] : [],
				)
				.join(",");
		for (const control of this.querySelectorAll<ValueControl>(
			"[data-component-setting]",
		)) {
			const item = this.attributesApi.find(
				(item) => item.name === control.dataset.componentSetting,
			);
			if (!item) continue;
			const value = this.cleared.has(item.name)
				? ""
				: (this.values.get(item.name) ?? defaultValue(item));
			const choices = this.choices(item);
			control.value = choices
				? String(
						choices.findIndex((choice) => String(choice.value) === value) + 1,
					)
				: value;
		}
	}
	/** Restores documented attribute defaults and restarts the preview. */
	public resetDefaults(): void {
		this.contentOverride = null;
		const content = this.querySelector<ValueControl>(
			"[data-component-content]",
		);
		if (content)
			content.value =
				this.configuredDocument().querySelector(this.componentTag)?.innerHTML ??
				"";
		this.cleared.clear();
		for (const item of this.attributesApi) {
			const value = defaultValue(item);
			this.values.set(
				item.name,
				item.type === "boolean"
					? value === "true"
						? ""
						: null
					: value || null,
			);
		}
		this.syncControls();
		this.renderPreview();
	}
	/** Returns the configured component without preview wrappers or runtime DOM. */
	public getConfiguredHTML(): string {
		if (!this.editable) return "";
		return (
			this.configuredDocument().querySelector(this.componentTag)?.outerHTML ??
			""
		);
	}

	/** Serialize author content with current public attributes, excluding generated DOM. */
	private configuredDocument(): Document {
		const parsed = new DOMParser().parseFromString(this.source, "text/html");
		const target = parsed.querySelector(this.componentTag);
		if (target && this.contentOverride !== null)
			target.innerHTML = this.contentOverride;
		for (const [name, value] of this.values) {
			if (value === null) target?.removeAttribute(name);
			else target?.setAttribute(name, value);
		}
		return parsed;
	}
	private syncSource(): void {
		const panel = this.querySelector<HTMLElement>("[data-component-source]");
		if (!panel || panel.hidden) return;
		const languages = [
			["html", "HTML", "html"],
			["adoc", "tp-asciidoc", "asciidoc"],
			["latex", "tp-latex", "latex"],
			["md", "tp-markdown", "markdown"],
			["rst", "tp-restructuredtext", "restructuredtext"],
		] as const;
		if (!panel.querySelector("tp-tabs")) {
			const tabs = document.createElement("tp-tabs");
			const list = document.createElement("dl");
			for (const [format, label, language] of languages) {
				const term = document.createElement("dt");
				const icon = document.createElement("tp-icon");
				icon.setAttribute("library", "languages");
				icon.setAttribute("name", `file_type_${language}`);
				icon.setAttribute("size", "var(--tp-component-viewer-icon-size)");
				icon.setAttribute("aria-hidden", "true");
				term.append(icon, document.createTextNode(` ${label}`));
				const content = document.createElement("dd");
				const editor = document.createElement("tp-code-editor");
				editor.dataset.componentSourceFormat = format;
				editor.setAttribute("language", language);
				for (const attribute of ["readonly", "line-numbers", "word-wrap"])
					editor.setAttribute(attribute, "");
				content.append(editor);
				list.append(term, content);
			}
			tabs.append(list);
			panel.append(tabs);
		}
		const parsed = this.configuredDocument();
		const source = /<!doctype|<html[\s>]/i.test(this.source)
			? `<!doctype html>\n${parsed.documentElement.outerHTML}`
			: `${parsed.head.innerHTML}${parsed.body.innerHTML}`.trim();
		for (const [format] of languages) {
			const editor = panel.querySelector<
				HTMLElementTagNameMap["tp-code-editor"]
			>(`[data-component-source-format="${format}"]`);
			const value =
				format === "html"
					? booleanHtmlSource(
							source,
							this.componentTag,
							this.api?.attributes ?? [],
						)
					: format === "latex"
						? `\\documentclass{article}\n\\begin{document}\n${latexMarkup(source)}\n\\end{document}\n`
						: nativeMarkup(format, source);
			if (editor && editor.value !== value) editor.value = value;
		}
	}

	/** Rebuilds the independent demo from the current attribute controls and source. */
	public renderPreview(): void {
		this.pendingPreviewValues.clear();
		this.previewObserver?.disconnect();
		this.preview = null;
		const parsed = this.configuredDocument();
		this.syncSource();
		let base = parsed.querySelector("base");
		if (!base) {
			base = parsed.createElement("base");
			parsed.head.prepend(base);
		}
		base.href = new URL(base.getAttribute("href") || ".", this.baseUrl).href;
		const viewer = document.createElement("tp-html-viewer");
		viewer.setAttribute("lite", "");
		viewer.classList.add("tp-component-viewer-preview");
		viewer.setAttribute("data-tp-render-eager", "");
		const source = document.createElement("script");
		source.type = "tp/html";
		source.textContent = `<!doctype html>${parsed.documentElement.outerHTML}`;
		viewer.append(source);
		viewer.addEventListener(
			"load",
			(event) => {
				if (!viewer.isConnected || !(event.target instanceof HTMLIFrameElement))
					return;
				const preview = event.target.contentDocument?.querySelector(
					this.componentTag,
				);
				if (!preview) return;
				this.previewObserver?.disconnect();
				this.preview = preview;
				for (const [name, value] of this.pendingPreviewValues) {
					if (value === null) preview.removeAttribute(name);
					else preview.setAttribute(name, value);
				}
				this.pendingPreviewValues.clear();
				// Runtime defaults and interaction state do not belong in the authored source.
				if (!this.hasAttribute("demo")) return;
				const sync = () => {
					for (const item of this.attributesApi) {
						const value = preview.getAttribute(item.name);
						this.values.set(item.name, value);
						if (
							this.cleared.has(item.name) &&
							value !== null &&
							value !== defaultValue(item)
						)
							this.cleared.delete(item.name);
					}
					this.syncControls();
					this.syncSource();
				};
				this.previewObserver = new MutationObserver(sync);
				this.previewObserver.observe(preview, {
					childList: true,
					subtree: true,
					attributes: true,
					attributeFilter: this.attributesApi.map((item) => item.name),
				});
				sync();
			},
			true,
		);
		this.querySelector("[data-component-preview]")?.replaceChildren(viewer);
	}

	/** Shows or hides the current demo markup source. */
	async toggleSource(): Promise<void> {
		await this.toggleSourceAction();
	}
}

if (!customElements.get("tp-component-editor"))
	customElements.define("tp-component-editor", TpComponentEditor);
declare global {
	interface HTMLElementTagNameMap {
		"tp-component-editor": TpComponentEditor;
	}
}
