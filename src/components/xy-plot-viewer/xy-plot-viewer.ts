/** @module components/xy-plot-viewer */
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
 * @tp-dependency tp-xy-plot
 * @summary XY graph rendering component.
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
import { xyPlotHelp } from "./xy-plot-help.js";
import "../xy-plot/xy-plot.js";

const options = ["axis", "grid", "no-legend", "settings", "label"];

/**
 * The custom `<tp-xy-plot-viewer>` element lets you edit graph definitions and preview curves on coordinate axes.
 *
 * @summary Lets you edit graph definitions and preview curves on coordinate axes.
 * @tagname tp-xy-plot-viewer
 * @accessibility The editable source provides a text alternative to the preview.
 * @accessibilityresponsibility Explain the significant features of the result in adjacent text.
 * @cssprop [--tp-xy-plot-viewer-language-icon-size=1.5em] Toolbar icon size.
 * @cssprop [--tp-xy-plot-viewer-language-help-width=min(34rem, 100vw)] Width of the syntax cheat sheet.
 * @cssprop [--tp-xy-plot-viewer-panel-gap=0] Space between the editor and preview.
 * @cssprop [--tp-xy-plot-viewer-panel-threshold=60rem] Width below which panels stack.
 * @attr {boolean} readonly = false - Prevents source edits while keeping the viewer controls available.
 * @attr {string} src = "" - Comma-separated URLs of source files.
 * @attr {string} value = "" - Initial source text.
 * @attr {boolean} lite = false - Use compact controls.
 * @attr {"default" | "lite" | "simple"} mode = "default" - Viewer presentation.
 * @attr {boolean} show-code = false - Open the source editor on load.
 * @attr {"both" | "horizontal" | "vertical" | "none"} axis = "both" - Visible axes and their ticks.
 * @attr {"both" | "horizontal" | "vertical" | "none"} grid = "both" - Visible grid directions; overrides the graph directive when present.
 * @attr {boolean} no-legend = false - Hides curve legends.
 * @attr {boolean} settings = false - Shows interactive settings below the graph and its controls.
 * @attr {string} label = "" - Title displayed at the left of the view toolbar.
 * @keyboard {Shift+Enter} Run the current source.
 * @example
 * <tp-xy-plot-viewer show-code value="x-axis = [-6, 6]&#10;y-axis = [-2, 2]&#10;curve Sine = function(x, sin(x))"></tp-xy-plot-viewer>
 */
export class TpXYPlotViewer extends TpGraphicViewer {
	protected readonly viewerClassName = "tp-xy-plot-viewer";
	protected readonly rendererTag = "tp-xy-plot";
	protected override get sourceLabel() {
		return "XY plot";
	}
	protected override configureControls(): void {
		configureLanguageHelp(this, "XY plot cheat sheet", () =>
			this.showLanguageHelp(),
		);
	}
	/** Open the XY plot syntax cheat sheet alongside the current graph. */
	public showLanguageHelp(): void {
		showViewerLanguageHelp(this, xyPlotHelp);
	}
	protected readonly options = options;
	static override get observedAttributes() {
		return [...TpGraphicViewer.observedAttributes, ...options];
	}
}
if (!customElements.get("tp-xy-plot-viewer"))
	customElements.define("tp-xy-plot-viewer", TpXYPlotViewer);
declare global {
	interface HTMLElementTagNameMap {
		"tp-xy-plot-viewer": TpXYPlotViewer;
	}
}
