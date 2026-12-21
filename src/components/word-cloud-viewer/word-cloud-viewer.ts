/** @module components/word-cloud-viewer */
// tp-docgen:dependencies:start
/**
 * @tp-dependency tp-base
 * @summary Shared base class for tp-* components.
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
 * @tp-dependency tp-fullscreen
 * @summary Fullscreen controller button.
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
 * @tp-dependency tp-switcher
 * @summary Switches between horizontal and vertical layouts based on available space.
 */
/**
 * @tp-dependency tp-toolbar
 * @summary Sticky toolbar with start / center / end sections,
 */
/**
 * @tp-dependency tp-word-cloud
 * @summary Generates a responsive SVG word cloud inside a chosen silhouette.
 */
/**
 * @credit tp-utilities https://www.npmjs.com/package/@tp/tp-utilities
 * @summary Shared parsers, games and rendering utilities.
 */
// tp-docgen:dependencies:end

import { TpGraphicViewer } from "../markup-viewer/graphic-viewer.js";
import {
	configureLanguageHelp,
	showViewerLanguageHelp,
} from "../markup-viewer/language-help.js";
import { wordCloudHelp } from "./word-cloud-help.js";
import "../numberfield/numberfield.js";
import "../radio-list/radio-list.js";
import "../word-cloud/word-cloud.js";
import { COLORS, DEFAULT_PALETTE, SHAPES } from "../word-cloud/palettes.js";

const options = ["shape", "color", "bg-color", "scale", "rotate"] as const;
type Key = (typeof options)[number];
const choices = {
	shape: SHAPES,
	color: COLORS,
	"bg-color": [...COLORS, "transparent"],
};
const labels = {
	shape: "Shape",
	color: "Text color",
	"bg-color": "Background",
	scale: "Scale",
	rotate: "Rotation (°)",
};
let panelId = 0;

function normalize(key: Key, value: string | null) {
	const text = value?.trim() ?? "";
	if (key === "rotate" || key === "scale") {
		const [min, max, fallback] = key === "scale" ? [0.1, 4, 1] : [-90, 90, 0];
		return String(
			text && Number.isFinite(Number(text))
				? Math.min(max, Math.max(min, Number(text)))
				: fallback,
		);
	}
	if (key === "bg-color" && (value === "" || text === '""'))
		return "transparent";
	return choices[key].includes(text)
		? text
		: key === "shape"
			? "circle"
			: DEFAULT_PALETTE;
}

/** Only a leading block of known assignments is configuration. Keep blank ranks in the body. */
function parseSource(source: string, host: HTMLElement) {
	const settings = new Map<Key, string>();
	const lines = source.split(/\r?\n/);
	let start = 0;
	for (const line of lines) {
		const match = /^\s*([a-z-]+)\s*=\s*(.*?)\s*$/.exec(line);
		const key = options.find((name) => name === match?.[1]);
		if (!key || !match) break;
		settings.set(key, normalize(key, match[2] ?? ""));
		start++;
	}
	if (start && lines[start]?.trim() === "") start++;
	for (const key of options) {
		if (!settings.has(key))
			settings.set(key, normalize(key, host.getAttribute(key)));
	}
	return { settings, words: lines.slice(start) };
}

/**
 * The custom `<tp-word-cloud-viewer>` element lets you edit ranked words and preview their word cloud.
 *
 * @summary Lets you edit ranked words and preview their word cloud.
 * @tagname tp-word-cloud-viewer
 * @accessibility The editable source provides a text alternative to the preview.
 * @accessibilityresponsibility Explain the significant features of the result in adjacent text.
 * @cssprop [--tp-word-cloud-viewer-language-icon-size=1.5em] Toolbar icon size.
 * @cssprop [--tp-word-cloud-viewer-language-help-width=min(34rem, 100vw)] Width of the syntax cheat sheet.
 * @cssprop [--tp-word-cloud-viewer-panel-gap=0] Space between the editor and preview.
 * @cssprop [--tp-word-cloud-viewer-panel-threshold=60rem] Width below which panels stack.
 * @attr {boolean} readonly = false - Prevents source edits while keeping the viewer controls available.
 * @attr {string} src = "" - Comma-separated URLs of source files.
 * @attr {string} value = "" - Initial source text.
 * @attr {boolean} lite = false - Use compact controls.
 * @attr {"default" | "lite" | "simple"} mode = "default" - Viewer presentation.
 * @attr {boolean} show-code = false - Open the source editor on load.
 * @attr {"circle"|"triangle"|"square"|"pentagon"|"hexagon"|"cloud"|"heart"|"puzzle"} shape = "circle" - Outer silhouette, using English names only.
 * @attr {"default"|"red"|"orange"|"amber"|"yellow"|"lime"|"green"|"emerald"|"teal"|"glaz"|"cyan"|"sky"|"blue"|"indigo"|"violet"|"purple"|"fuchsia"|"pink"|"rose"|"zinc"|"ivory"|"stone"} color = "default" - Brand palette, with varied levels for individual words.
 * @attr {""|"default"|"red"|"orange"|"amber"|"yellow"|"lime"|"green"|"emerald"|"teal"|"glaz"|"cyan"|"sky"|"blue"|"indigo"|"violet"|"purple"|"fuchsia"|"pink"|"rose"|"zinc"|"ivory"|"stone"} bg-color = "default" - Brand palette for the shape background at level 100; an explicit empty value leaves it transparent.
 * @attr {number} scale = 1 - Positive font-size multiplier, clamped to 0.1–4; crowded clouds shrink together to fit.
 * @attr {number} rotate = 0 - Maximum word rotation in degrees, clamped to -90–90; orientations alternate between zero and both signs.
 * @keyboard {Shift+Enter} Run the current source.
 * @example
 * <tp-word-cloud-viewer show-code value="Ocean&#10;Waves, Tide&#10;Reef, Shells, Sand&#10;Coral, Wind, Salt, Foam"></tp-word-cloud-viewer>
 */
export class TpWordCloudViewer extends TpGraphicViewer {
	protected readonly viewerClassName = "tp-word-cloud-viewer";
	protected readonly rendererTag = "tp-word-cloud";
	protected override get sourceLabel() {
		return "Word cloud";
	}
	protected readonly options = options;
	static override get observedAttributes() {
		return [...TpGraphicViewer.observedAttributes, ...options];
	}

	private panel?: HTMLElement;
	private trigger?: HTMLElement;
	private readonly fields = new Map<
		Key,
		| HTMLElementTagNameMap["tp-radio-list"]
		| HTMLElementTagNameMap["tp-numberfield"]
	>();

	/** Open the word cloud syntax and palette reference alongside the editor. */
	public showLanguageHelp(): void {
		showViewerLanguageHelp(this, wordCloudHelp);
	}

	/** Show or hide the settings for the current word cloud. */
	public toggleSettings(): void {
		if (!this.panel) return;
		this.panel.hidden = !this.panel.hidden;
		this.trigger?.setAttribute("aria-expanded", String(!this.panel.hidden));
		if (!this.panel.hidden)
			this.syncFields(parseSource(this.getValue(), this).settings);
	}

	protected override configureControls(controls: HTMLElement) {
		configureLanguageHelp(this, "Word cloud cheat sheet", () =>
			this.showLanguageHelp(),
		);
		const button = document.createElement("tp-icon-button");
		button.setAttribute("name", "settings");
		button.setAttribute("label", "Settings");
		button.setAttribute("size", "s");
		button.setAttribute("aria-expanded", "false");
		const panel = document.createElement("div");
		panel.className = "tp-word-cloud-viewer-settings";
		panel.id = `tp-word-cloud-settings-${++panelId}`;
		panel.setAttribute("role", "group");
		panel.setAttribute("aria-label", "Word cloud settings");
		panel.hidden = true;
		panel.inert = this.readonly;
		button.setAttribute("aria-controls", panel.id);
		button.addEventListener("click", () => this.toggleSettings());
		this.panel = panel;
		this.trigger = button;
		controls.append(button);
		this.fields.clear();
		for (const key of options) {
			const field =
				key === "scale" || key === "rotate"
					? document.createElement("tp-numberfield")
					: document.createElement("tp-radio-list");
			field.setAttribute("label", labels[key]);
			field.dataset.setting = key;
			if (key === "scale" || key === "rotate") {
				field.setAttribute("min", key === "scale" ? "0.1" : "-90");
				field.setAttribute("max", key === "scale" ? "4" : "90");
				field.setAttribute("step", key === "scale" ? "0.1" : "1");
			} else {
				field.setAttribute("select", "");
				field.innerHTML = `<ul>${choices[key].map((name) => `<li>${name}</li>`).join("")}</ul>`;
			}
			this.fields.set(key, field);
			panel.append(field);
		}
		controls.closest("tp-toolbar")?.after(panel);
		panel.addEventListener("change", (event) => {
			if (this.readonly) return;
			const { settings, words } = parseSource(this.getValue(), this);
			for (const [key, field] of this.fields) {
				if (!field.contains(event.target as Node)) continue;
				const value =
					key === "scale" || key === "rotate"
						? field.value
						: choices[key][Number(field.value) - 1];
				if (!value) {
					this.syncFields(settings);
					return;
				}
				settings.set(key, normalize(key, value));
				const header = options
					.map((name) => `${name} = ${settings.get(name)}`)
					.join("\n");
				void this.setValue(`${header}\n\n${words.join("\n")}`);
			}
		});
		this.querySelector('[data-role="source"]')?.addEventListener(
			"tp-code-editor-change",
			() => {
				if (!panel.hidden)
					this.syncFields(parseSource(this.getValue(), this).settings);
			},
		);
	}
	protected override attributeChangedCallback(name: string) {
		super.attributeChangedCallback(name);
		if (name === "readonly" && this.panel) this.panel.inert = this.readonly;
	}
	private syncFields(settings: Map<Key, string>) {
		for (const [key, field] of this.fields) {
			const text = settings.get(key) ?? "";
			const value =
				key === "rotate" || key === "scale"
					? text
					: String(choices[key].indexOf(text) + 1);
			if (field.value !== value) field.value = value;
		}
	}

	protected override setContent(renderer: HTMLElement, source: string) {
		const { settings, words } = parseSource(source, this);
		this.syncFields(settings);
		for (const [key, value] of settings)
			renderer.setAttribute(key, value === "transparent" ? "" : value);
		const list = document.createElement("ol");
		for (const line of words) {
			const item = document.createElement("li");
			item.textContent = line;
			list.append(item);
		}
		renderer.append(list);
	}
}
if (!customElements.get("tp-word-cloud-viewer"))
	customElements.define("tp-word-cloud-viewer", TpWordCloudViewer);
declare global {
	interface HTMLElementTagNameMap {
		"tp-word-cloud-viewer": TpWordCloudViewer;
	}
}
