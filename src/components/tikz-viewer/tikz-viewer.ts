/**
 * @module components/tikz-viewer
 * @summary Editable TikZ examples with an isolated drawing preview.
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
 * @tp-dependency tp-tikz
 * @summary Compiles TikZ drawings into SVG with Unicode text, colors and directional fading.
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
 * @credit tp-utilities https://www.npmjs.com/package/@tp/tp-utilities
 * @summary Shared parsers, games and rendering utilities.
 */
// tp-docgen:dependencies:end

import { normalizeTikzScale, tikzPictureSource } from "@tp/tp-latex/tikz-frame";
import { extractLatexExamples } from "@tp/tp-latex/viewer-examples";
import { dedent } from "../../utilities/code.js";
import { componentScriptSelector } from "../../utilities/component-script.js";
import {
	type MarkupViewerExample,
	TpMarkupViewer,
} from "../markup-viewer/markup-viewer.js";
import "../tikz/tikz.js";

/**
 * The custom `<tp-tikz-viewer>` element displays editable TikZ source alongside its drawing.
 *
 * @summary Displays editable TikZ source alongside its drawing.
 * @tagname tp-tikz-viewer
 * @accessibility The source editor and its run command are keyboard accessible.
 * @accessibilityresponsibility Give the drawing a descriptive label and explain its essential information nearby.
 * @cssprop [--tp-tikz-viewer-language-icon-size=1.5em] Size of the language icon in the viewer toolbar.
 * @cssprop [--tp-tikz-viewer-panel-gap=0] Space between viewer panels.
 * @cssprop [--tp-tikz-viewer-panel-threshold=60rem] Width below which viewer panels stack.
 * @attr {boolean} readonly = false - Prevents source edits while keeping the viewer controls available.
 * @attr {string} src = "" - Comma-separated URLs of TikZ example files.
 * @attr {string} value = "" - Initial TikZ source.
 * @attr {string} label = "TikZ drawing" - Accessible drawing title.
 * @attr {string} libraries = "" - Comma-separated TikZ library names.
 * @attr {number} scale = "1" - Positive display scale of the drawing.
 * @attr {boolean} show-code = false - Initially display the editable source beside the drawing.
 * @attr {boolean} lite = false - Compact single-example viewer.
 * @attr {"default" | "lite" | "simple"} mode = "default" - Viewer presentation.
 * @keyboard {Shift+Enter} Run the current source.
 * @see tp-tikz - Render a drawing without an editor.
 * @see tp-latex-viewer - Edit a complete LaTeX document.
 * @example
 * <tp-tikz-viewer><script type="tp/tikz">\draw[blue,thick] (0,0) -- (3,0) -- (1,2) -- cycle;</script></tp-tikz-viewer>
 */
export class TpTikzViewer extends TpMarkupViewer<"render"> {
	protected readonly sourceLanguage = "stex";
	protected override get sourceLabel() {
		return "TikZ";
	}
	protected readonly viewerClassName = "tp-tikz-viewer";
	protected readonly outputModes = [
		{ value: "render", label: "Drawing" },
	] as const;
	public static override get observedAttributes(): string[] {
		return [
			...TpMarkupViewer.observedAttributes,
			"value",
			"libraries",
			"label",
			"scale",
		];
	}
	public get value(): string {
		return this.getAttribute("value") ?? "";
	}
	public set value(value: string) {
		this.setAttribute("value", value);
	}
	public get libraries(): string {
		return this.getAttribute("libraries") ?? "";
	}
	public set libraries(value: string) {
		this.setAttribute("libraries", value);
	}
	public get label(): string {
		return this.getAttribute("label") ?? "TikZ drawing";
	}
	public set label(value: string) {
		this.setAttribute("label", value);
	}
	public get scale(): number {
		return normalizeTikzScale(this.getAttribute("scale"));
	}
	public set scale(value: number) {
		this.setAttribute("scale", String(value));
	}

	protected override attributeChangedCallback(name: string): void {
		if (name === "scale" || name === "label" || name === "libraries") {
			const drawing = this.querySelector('[data-role="output"] > tp-tikz');
			if (drawing) drawing.setAttribute(name, String(this[name]));
			return;
		}
		super.attributeChangedCallback(name);
	}
	protected override get initialValue(): string | null {
		return this.getAttribute("value");
	}
	protected readInlineSource(): MarkupViewerExample {
		const script = this.querySelector(
			componentScriptSelector(this, "tp/tikz", "tp/tikz-viewer"),
		);
		return {
			label: "Example",
			source: dedent(script?.textContent ?? this.textContent ?? ""),
			context: undefined,
		};
	}
	protected override extractExamples(
		example: MarkupViewerExample,
	): MarkupViewerExample[] {
		const entries = extractLatexExamples(example.source);
		return entries.length
			? entries.map((entry) => ({ ...entry, context: undefined }))
			: [example];
	}
	protected createExternalContext(): undefined {
		return undefined;
	}
	// TeX drawing commands are literal input for the isolated TikZ engine.
	protected override async resolveIncludes(source: string): Promise<string> {
		return source;
	}
	protected async renderOutput(
		source: string,
		_mode: "render",
		container: HTMLElement,
	): Promise<void> {
		const drawing = document.createElement("tp-tikz");
		drawing.setAttribute("value", tikzPictureSource(source));
		drawing.setAttribute("label", this.label);
		drawing.setAttribute("libraries", this.libraries);
		drawing.setAttribute("scale", String(this.scale));
		container.replaceChildren(drawing);
	}
}
if (!customElements.get("tp-tikz-viewer"))
	customElements.define("tp-tikz-viewer", TpTikzViewer);
declare global {
	interface HTMLElementTagNameMap {
		"tp-tikz-viewer": TpTikzViewer;
	}
}
