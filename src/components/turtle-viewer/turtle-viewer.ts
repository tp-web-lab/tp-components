/**
 * @module components/turtle-viewer
 * @summary Editable Turtle programs with a drawing preview.
 */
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
 * @tp-dependency tp-switcher
 * @summary Switches between horizontal and vertical layouts based on available space.
 */
/**
 * @tp-dependency tp-toolbar
 * @summary Sticky toolbar with start / center / end sections,
 */
/**
 * @tp-dependency tp-turtle
 * @summary Turtle DSL rendering component.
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
import { turtleHelp } from "./turtle-help.js";
import "../turtle/turtle.js";

const drawingOptions = [
	"width",
	"height",
	"background",
	"label",
	"replay-label",
	"save-label",
	"download-name",
];
type Output = "render" | "html";

/**
 * The custom `<tp-turtle-viewer>` element lets you edit Turtle programs and preview their drawings.
 *
 * @summary Lets you edit Turtle programs and preview their drawings.
 * @tagname tp-turtle-viewer
 * @accessibility Provides a source editor so the drawing instructions can be read independently of the rendered picture.
 * @accessibilityresponsibility Describe the resulting drawing and its relevant spatial features.
 * @cssprop [--tp-turtle-viewer-language-icon-size=1.5em] Size of the viewer icon.
 * @cssprop [--tp-turtle-viewer-language-help-width=min(34rem, 100vw)] Width of the Turtle cheat sheet.
 * @cssprop [--tp-turtle-viewer-panel-gap=0] Space between the editor and drawing.
 * @cssprop [--tp-turtle-viewer-panel-threshold=60rem] Width below which panels stack.
 * @attr {boolean} readonly = false - Prevents source edits while keeping the viewer controls available.
 * @attr {string} src = "" - Comma-separated URLs of Turtle programs.
 * @attr {string} value = "" - Initial Turtle program.
 * @attr {boolean} lite = false - Use compact controls.
 * @attr {"default" | "lite" | "simple"} mode = "default" - Viewer presentation.
 * @attr {boolean} show-code = false - Open the source editor on load.
 * @attr {number} width = 900 - Drawing width in SVG units.
 * @attr {number} height = 420 - Drawing height in SVG units.
 * @attr {string} background = "transparent" - Drawing background color.
 * @attr {string} label = "" - Drawing caption.
 * @attr {string} replay-label = "Replay" - Replay button label.
 * @attr {string} save-label = "Save image" - Image export menu label.
 * @attr {string} download-name = "" - Base filename for image downloads.
 * @keyboard {Shift+Enter} Run the current Turtle program.
 * @example
 * <tp-turtle-viewer show-code value="repeat(3) {&#10;  forward 100&#10;  right 120&#10;}"></tp-turtle-viewer>
 */
export class TpTurtleViewer extends TpMarkupViewer<Output> {
	protected readonly sourceLanguage = "tp-turtle";
	protected readonly viewerClassName = "tp-turtle-viewer";
	protected readonly outputModes = [
		{ value: "render", label: "Drawing" },
		{ value: "html", label: "Generated HTML" },
	] as const;
	private preview?: { container: HTMLElement; source: string; mode: Output };

	protected override configureControls(): void {
		configureLanguageHelp(this, "Turtle cheat sheet", () =>
			this.showLanguageHelp(),
		);
	}

	/** Open the Turtle language reference alongside the drawing. */
	public showLanguageHelp(): void {
		showViewerLanguageHelp(this, turtleHelp);
	}

	static override get observedAttributes() {
		return [...TpMarkupViewer.observedAttributes, "value", ...drawingOptions];
	}

	/** Initial program. Use getValue() for the current editor contents. */
	get value(): string {
		return this.getAttribute("value") ?? "";
	}
	set value(source: string) {
		this.setAttribute("value", source);
	}

	protected override attributeChangedCallback(name: string) {
		if (drawingOptions.includes(name)) {
			const current = this.preview;
			if (current && this.contains(current.container))
				void this.renderOutput(current.source, current.mode, current.container);
			return;
		}
		if (name === "value" && this.src.trim()) return;
		super.attributeChangedCallback(name === "value" ? "src" : name);
	}
	protected readInlineSource() {
		const script = this.querySelector(
			'script[type="tp/turtle"],script[type="tp/turtle-viewer"],script[type="tp/tp-turtle-viewer"]',
		);
		return {
			label: "Turtle",
			source: dedent(script?.textContent ?? this.textContent ?? ""),
			context: undefined,
		};
	}
	protected override async loadExamples() {
		const examples = await super.loadExamples();
		if (!this.src.trim() && this.value.trim())
			return [{ label: "Turtle", source: this.value, context: undefined }];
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
		const turtle = document.createElement("tp-turtle");
		for (const name of drawingOptions) {
			const value = this.getAttribute(name);
			if (value !== null) turtle.setAttribute(name, value);
		}
		turtle.setAttribute("value", source);
		if (mode === "render") {
			container.replaceChildren(turtle);
			return;
		}
		await import("../code-editor/code-editor.js");
		if (this.contains(container) && this.preview?.mode !== mode) return;
		const editor = document.createElement("tp-code-editor");
		editor.language = "html";
		editor.readonly = true;
		editor.setValue(turtle.outerHTML.replaceAll("\n", "&#10;"));
		container.replaceChildren(editor);
		this.resyncEditorHeight(editor);
	}
}
if (!customElements.get("tp-turtle-viewer"))
	customElements.define("tp-turtle-viewer", TpTurtleViewer);
declare global {
	interface HTMLElementTagNameMap {
		"tp-turtle-viewer": TpTurtleViewer;
	}
}
