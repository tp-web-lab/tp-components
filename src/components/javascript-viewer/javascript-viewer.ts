/**
 * @module components/javascript-viewer
 * @summary Compact JavaScript code viewer and runner.
 *
 */
// tp-docgen:dependencies:start
/**
 * @tp-dependency tp-javascript-playground
 * @summary JavaScript playground component.
 */
// tp-docgen:dependencies:end
import "../javascript-playground/javascript-playground.js";
import { TpJavascriptPlayground } from "../javascript-playground/javascript-playground.js";

/**
 * The custom `<tp-javascript-viewer>` element displays and runs one JavaScript example in a compact interface.
 *
 * @tagname tp-javascript-viewer
 * @cssprop [--tp-javascript-viewer-language-icon-size=1.5em] Size of the language icon in the viewer toolbar.
 * @cssprop [--tp-javascript-viewer-panel-gap=0] Space between viewer panels.
 * @cssprop [--tp-javascript-viewer-panel-threshold=60rem] Width below which viewer panels stack.
 * @summary Displays and runs one JavaScript example in a compact interface.
 * @attr {boolean} readonly = false - Prevents source edits while keeping the viewer controls available.
 * @attr {string} repository = "" - Directory containing a project to load.
 * @attr {string} src = "" - JSON project or javascript source file to load.
 * @event tp-playground-src-load Emitted after a project configured with `src` has loaded.
 * @eventdetail tp-playground-src-load { src: string; project: TpProject }
 * @event tp-playground-repository-load Emitted after a project configured with `repository` has loaded.
 * @eventdetail tp-playground-repository-load { repository: string; project: TpProject }
 * @keyboard {Shift+Enter} Run the current source.
 * @attr {"default" | "lite" | "simple"} mode = "default" - Viewer presentation: full controls, compact controls, or only source editor and rendered output.
 * @example
 * <tp-javascript-viewer src="/docs/components/_shared/intro-projects/javascript.json"></tp-javascript-viewer>
 */
export class TpJavascriptViewer extends TpJavascriptPlayground {
	protected override get viewerMode(): boolean {
		return true;
	}
}

if (!customElements.get("tp-javascript-viewer")) {
	customElements.define("tp-javascript-viewer", TpJavascriptViewer);
}

declare global {
	interface HTMLElementTagNameMap {
		"tp-javascript-viewer": TpJavascriptViewer;
	}
}
