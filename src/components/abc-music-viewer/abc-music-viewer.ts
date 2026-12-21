/** @module components/abc-music-viewer
 * @summary Interactive ABC notation editor and score preview.
 */
// tp-docgen:dependencies:start
/**
 * @tp-dependency tp-abc-music
 * @summary Sheet music from ABC notation with optional playback.
 */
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
 * @tp-dependency tp-switcher
 * @summary Switches between horizontal and vertical layouts based on available space.
 */
/**
 * @tp-dependency tp-toolbar
 * @summary Sticky toolbar with start / center / end sections,
 */
/**
 * @credit tp-utilities https://www.npmjs.com/package/@tp/tp-utilities
 * @summary Shared parsers, games and rendering utilities.
 */
// tp-docgen:dependencies:end

import { dedent } from "../../utilities/code.js";
import {
	configureLanguageHelp,
	showViewerLanguageHelp,
} from "../markup-viewer/language-help.js";
import { TpMarkupViewer } from "../markup-viewer/markup-viewer.js";
import type { TpSaveImageFormat } from "../save-image/save-image.js";
import { abcMusicHelp } from "./abc-music-help.js";
import "../abc-music/abc-music.js";

const options = [
	"play",

	"cursor",
	"hide-measure",
	"instrument",
	"transpose",
	"tablature",
	"tune-id",
];
type Output = "render" | "html";

/**
 * The custom `<tp-abc-music-viewer>` element provides an interactive ABC notation editor with a sheet music preview and optional playback.
 *
 * @summary Provides an interactive ABC notation editor with a sheet music preview and optional playback.
 * @tagname tp-abc-music-viewer
 * @accessibility The source panel exposes editable ABC notation alongside the rendered score.
 * @accessibilityresponsibility Include a description of the melody and a transcript of any lyrics.
 * @cssprop [--tp-abc-music-viewer-language-icon-size=1.5em] Size of the language icon in the viewer toolbar.
 * @cssprop [--tp-abc-music-viewer-language-help-width=min(34rem, 100vw)] Width of the ABC music cheat sheet.
 * @cssprop [--tp-abc-music-viewer-panel-gap=0] Space between viewer panels.
 * @cssprop [--tp-abc-music-viewer-panel-threshold=60rem] Width below which viewer panels stack.
 * @attr {boolean} readonly = false - Prevents source edits while keeping the viewer controls available.
 * @attr {boolean} lite = false - Uses the compact single-example viewer with rendered HTML output.
 * @attr {string} src = "" - Comma-separated URLs of external ABC example files.
 * @keyboard {Shift+Enter} Run the current source.
 * @attr {"default" | "lite" | "simple"} mode = "default" - Viewer presentation: full controls, compact controls, or only source editor and rendered output.
 * @attr {string} value = "" - ABC notation, taking precedence over an internal script.
 * @attr {boolean} play = false - Enable user-initiated playback.
 * @attr {boolean} cursor = false - Show a vertical cursor and highlight the sounding notes and their lyrics in the brand color during playback.
 * @attr {boolean} hide-measure = false - Hide the most recently completed measure during playback.
 * @attr {number} instrument = 0 - General MIDI program (0–127) used when the tune does not specify its own instrument.
 * @attr {number} transpose = 0 - Transpose the score and playback by a signed number of semitones (−48 to 48).
 * @attr {string} tablature = "none" - Show tablature for guitar, mandolin, violin, fiddle or string-quartet (four staves). Omit the attribute for notation only.
 * @attr {string} tune-id = "" - Select a tune by its ABC X: reference. Defaults to the first tune.
 * @example
 * <tp-abc-music-viewer play cursor value="X:1&#10;K:C&#10;C D E F G A B c|B A G F E D C2|&#10;w: c d e f g a b c b a g f e d c"></tp-abc-music-viewer>
 */
export class TpAbcMusicViewer extends TpMarkupViewer<Output> {
	protected readonly sourceLanguage = "abc";
	protected readonly viewerClassName = "tp-abc-music-viewer";
	protected readonly outputModes = [
		{ value: "render", label: "Score" },
		{ value: "html", label: "Generated HTML" },
	] as const;
	private preview?: { container: HTMLElement; source: string; mode: Output };

	protected override configureControls(): void {
		configureLanguageHelp(this, "ABC music cheat sheet", () =>
			this.showLanguageHelp(),
		);
	}

	/** Open the ABC notation reference and sample tunes alongside the editor. */
	public showLanguageHelp(): void {
		showViewerLanguageHelp(this, abcMusicHelp);
	}

	static override get observedAttributes() {
		return [...TpMarkupViewer.observedAttributes, "value", ...options];
	}
	/** Initial ABC text. Use getValue() to read the current editor buffer. */
	get value() {
		return this.getAttribute("value") ?? "";
	}
	set value(text: string) {
		this.setAttribute("value", text);
	}

	/** Enables playback. */
	get play() {
		return this.hasAttribute("play");
	}
	set play(v: boolean) {
		this.toggleAttribute("play", v);
	}
	/** Show a vertical cursor and highlight the sounding notes and their lyrics in the brand color during playback. */
	get cursor() {
		return this.hasAttribute("cursor");
	}
	set cursor(v: boolean) {
		this.toggleAttribute("cursor", v);
	}
	/** Hide the most recently completed measure during playback. */
	get hideMeasure() {
		return this.hasAttribute("hide-measure");
	}
	set hideMeasure(v: boolean) {
		this.toggleAttribute("hide-measure", v);
	}
	/** General MIDI program (0–127) used when the tune does not specify its own instrument. */
	get instrument() {
		return Number(this.getAttribute("instrument") ?? 0);
	}
	set instrument(v: number) {
		this.setAttribute("instrument", String(v));
	}
	/** Transpose the score and playback by a signed number of semitones (−48 to 48). */
	get transpose() {
		return Number(this.getAttribute("transpose") ?? 0);
	}
	set transpose(v: number) {
		this.setAttribute("transpose", String(v));
	}
	/** Show tablature for guitar, mandolin, violin, fiddle or string-quartet (four staves). Omit the attribute for notation only. */
	get tablature() {
		return this.getAttribute("tablature") ?? "none";
	}
	set tablature(v: string) {
		this.setAttribute("tablature", String(v));
	}
	/** Select a tune by its ABC X: reference. Defaults to the first tune. */
	get tuneId() {
		return this.getAttribute("tune-id") ?? "";
	}
	set tuneId(v: string) {
		this.setAttribute("tune-id", String(v));
	}

	/** Save the currently rendered score as SVG, PNG or WebP. */
	async saveImage(format: TpSaveImageFormat = "svg"): Promise<void> {
		await this.preview?.container
			.querySelector("tp-abc-music")
			?.saveImage(format);
	}

	/** Save the currently rendered tune as a WAV recording. */
	async saveAudio(): Promise<boolean> {
		return (
			(await this.preview?.container
				.querySelector("tp-abc-music")
				?.saveAudio()) ?? false
		);
	}

	/** Save the currently rendered tune as a Standard MIDI File. */
	async saveMidi(): Promise<void> {
		await this.preview?.container.querySelector("tp-abc-music")?.saveMidi();
	}

	protected override attributeChangedCallback(name: string) {
		if (options.includes(name)) {
			const p = this.preview;
			if (p && this.contains(p.container)) {
				const score = p.container.querySelector("tp-abc-music");
				if (score) this.copyOption(score, name);
				else void this.renderOutput(p.source, p.mode, p.container);
			}
			return;
		}
		if (name === "value" && this.src.trim()) return;
		super.attributeChangedCallback(name === "value" ? "src" : name);
	}
	private copyOption(score: HTMLElement, name: string) {
		const v = this.getAttribute(name);
		if (v === null) score.removeAttribute(name);
		else score.setAttribute(name, v);
	}
	protected readInlineSource() {
		const script = this.querySelector(
			'script[type="tp/abc"],script[type="tp/abc-music"],script[type="tp/abc-music-viewer"],script[type="tp/tp-abc-music-viewer"]',
		);
		return {
			label: "ABC",
			source: dedent(script?.textContent ?? this.textContent ?? ""),
			context: undefined,
		};
	}
	protected override async loadExamples() {
		const examples = await super.loadExamples();
		if (!this.src.trim() && this.value.trim())
			return [{ label: "ABC", source: this.value, context: undefined }];
		return examples;
	}
	protected createExternalContext() {
		return undefined;
	}
	protected override disposeViewer() {
		this.preview = undefined;
	}
	protected async renderOutput(
		source: string,
		mode: Output,
		container: HTMLElement,
	) {
		if (this.contains(container)) this.preview = { source, mode, container };
		const score = document.createElement("tp-abc-music");
		for (const name of options) this.copyOption(score, name);
		score.toggleAttribute("lite", this.lite);
		score.setAttribute("value", source);
		if (mode === "render") {
			container.replaceChildren(score);
			return;
		}
		const editor = document.createElement(
			"tp-code-editor",
		) as import("../code-editor/code-editor.js").TpCodeEditor;
		editor.language = "html";
		editor.readonly = true;
		editor.setValue(score.outerHTML.replaceAll("\n", "&#10;"));
		container.replaceChildren(editor);
		this.resyncEditorHeight(editor);
	}
}
if (!customElements.get("tp-abc-music-viewer"))
	customElements.define("tp-abc-music-viewer", TpAbcMusicViewer);
declare global {
	interface HTMLElementTagNameMap {
		"tp-abc-music-viewer": TpAbcMusicViewer;
	}
}
