/**
 * @module components/python-viewer
 * @summary Compact Python code viewer and runner.
 *
 */
// tp-docgen:dependencies:start
/**
 * @tp-dependency tp-python-playground
 * @summary Python playground component.
 */
// tp-docgen:dependencies:end
import "../python-playground/python-playground.js";
import { TpPythonPlayground } from "../python-playground/python-playground.js";

/**
 * The custom `<tp-python-viewer>` element displays and runs one Python example in a compact interface.
 *
 * @tagname tp-python-viewer
 * @cssprop [--tp-python-viewer-language-icon-size=1.5em] Size of the language icon in the viewer toolbar.
 * @cssprop [--tp-python-viewer-panel-gap=0] Space between viewer panels.
 * @cssprop [--tp-python-viewer-panel-threshold=60rem] Width below which viewer panels stack.
 * @summary Displays and runs one Python example in a compact interface.
 * @attr {boolean} readonly = false - Prevents source edits while keeping the viewer controls available.
 * @attr {string} repository = "" - Directory containing a project to load.
 * @attr {string} src = "" - JSON project or python source file to load.
 * @event tp-playground-src-load Emitted after a project configured with `src` has loaded.
 * @eventdetail tp-playground-src-load { src: string; project: TpProject }
 * @event tp-playground-repository-load Emitted after a project configured with `repository` has loaded.
 * @eventdetail tp-playground-repository-load { repository: string; project: TpProject }
 * @keyboard {Shift+Enter} Run the current source.
 * @attr {"default" | "lite" | "simple"} mode = "default" - Viewer presentation: full controls, compact controls, or only source editor and rendered output.
 * @example
 * <tp-python-viewer src="/docs/components/_shared/intro-projects/python.json"></tp-python-viewer>
 */
export class TpPythonViewer extends TpPythonPlayground {
	protected override get viewerMode(): boolean {
		return true;
	}
}

if (!customElements.get("tp-python-viewer")) {
	customElements.define("tp-python-viewer", TpPythonViewer);
}

declare global {
	interface HTMLElementTagNameMap {
		"tp-python-viewer": TpPythonViewer;
	}
}
