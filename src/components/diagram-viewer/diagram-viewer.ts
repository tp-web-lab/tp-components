/** @module components/diagram-viewer */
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
 * @tp-dependency tp-diagram
 * @summary Accessible Mermaid diagram renderer.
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

import { TpGraphicViewer } from "../markup-viewer/graphic-viewer.js";
import {
	configureLanguageHelp,
	showViewerLanguageHelp,
} from "../markup-viewer/language-help.js";
import { diagramHelp } from "./diagram-help.js";
import "../diagram/diagram.js";
import "../button/button.js";

const options = ["engine", "label"];

/**
 * The custom `<tp-diagram-viewer>` element lets you edit diagrams and compare Pele and Mermaid renderings.
 *
 * @summary Lets you edit diagrams and compare Pele and Mermaid renderings.
 * @tagname tp-diagram-viewer
 * @accessibility The editable source provides a text alternative to the preview.
 * @accessibilityresponsibility Explain the significant features of the result in adjacent text.
 * @cssprop [--tp-diagram-viewer-language-icon-size=1.5em] Toolbar icon size.
 * @cssprop [--tp-diagram-viewer-language-help-width=min(34rem, 100vw)] Width of the diagram cheat sheet.
 * @cssprop [--tp-diagram-viewer-panel-gap=0] Space between the editor and preview.
 * @cssprop [--tp-diagram-viewer-panel-threshold=60rem] Width below which panels stack.
 * @attr {boolean} readonly = false - Prevents source edits while keeping the viewer controls available.
 * @attr {string} src = "" - Comma-separated URLs of source files.
 * @attr {string} value = "" - Initial source text.
 * @attr {boolean} lite = false - Use compact controls.
 * @attr {"default" | "lite" | "simple"} mode = "default" - Viewer presentation.
 * @attr {boolean} show-code = false - Open the source editor on load.
 * @attr {"mermaid" | "pele"} engine = "pele" - Rendering engine; only the explicit mermaid value loads Mermaid.
 * @attr {string} label = "Diagram" - Accessible name applied to the rendered SVG.
 * @keyboard {Shift+Enter} Run the current source.
 * @example
 * <tp-diagram-viewer show-code value="flowchart LR&#10;  Rain --&gt; River&#10;  River --&gt; Sea"></tp-diagram-viewer>
 */
export class TpDiagramViewer extends TpGraphicViewer {
	protected readonly viewerClassName = "tp-diagram-viewer";
	protected readonly rendererTag = "tp-diagram";
	protected override get sourceLabel() {
		return "Diagram";
	}
	protected readonly options = options;
	static override get observedAttributes() {
		return [...TpGraphicViewer.observedAttributes, ...options];
	}

	/** Rendering engine for the current diagram. */
	get engine(): "pele" | "mermaid" {
		return this.getAttribute("engine") === "mermaid" ? "mermaid" : "pele";
	}
	set engine(value: "pele" | "mermaid") {
		this.setAttribute("engine", value);
	}
	/** Switch engines and render the current editor contents. */
	public toggleEngine(): void {
		this.engine = this.engine === "pele" ? "mermaid" : "pele";
	}
	/** Open the diagram catalog and syntax examples for both engines. */
	public showLanguageHelp(): void {
		showViewerLanguageHelp(this, diagramHelp);
	}

	protected override configureControls(controls: HTMLElement) {
		configureLanguageHelp(this, "Diagram cheat sheet", () =>
			this.showLanguageHelp(),
		);
		const button = document.createElement("tp-button");
		button.dataset.role = "engine";
		button.setAttribute("variant", "brand");
		button.setAttribute("size", "s");
		const label = document.createElement("span");
		label.dataset.engineLabel = "";
		button.append(label);
		button.addEventListener("click", () => this.toggleEngine());
		controls.append(button);
		this.syncEngineButton();
	}
	protected override attributeChangedCallback(name: string) {
		super.attributeChangedCallback(name);
		if (name === "engine") this.syncEngineButton();
	}
	private syncEngineButton() {
		const button = this.querySelector<HTMLElement>('[data-role="engine"]');
		const label = button?.querySelector("[data-engine-label]");
		if (!button || !label) return;
		label.textContent = this.engine === "pele" ? "Pele ⇄" : "Mermaid ⇄";
		button.title =
			this.engine === "pele" ? "Switch to Mermaid" : "Switch to Pele";
	}
}
if (!customElements.get("tp-diagram-viewer"))
	customElements.define("tp-diagram-viewer", TpDiagramViewer);
declare global {
	interface HTMLElementTagNameMap {
		"tp-diagram-viewer": TpDiagramViewer;
	}
}
