/**
 * @module components/ocaml-viewer
 * @summary Compact OCaml code viewer and runner.
 *
 */
// tp-docgen:dependencies:start
/**
 * @tp-dependency tp-ocaml-playground
 * @summary Edits and runs an OCaml project.
 */
// tp-docgen:dependencies:end

import "../ocaml-playground/ocaml-playground.js";
import { TpOCamlPlayground } from "../ocaml-playground/ocaml-playground.js";

/**
 * The custom `<tp-ocaml-viewer>` element displays and runs one OCaml example in a compact interface.
 *
 * @tagname tp-ocaml-viewer
 * @accessibility The code control makes the OCaml source available alongside the result. The current program can be run from the keyboard.
 * @accessibilityresponsibility Provide meaningful example names and a text alternative for graphical output.
 * @cssprop [--tp-ocaml-viewer-language-icon-size=1.5em] Size of the language icon in the viewer toolbar.
 * @cssprop [--tp-ocaml-viewer-panel-gap=0] Space between viewer panels.
 * @cssprop [--tp-ocaml-viewer-panel-threshold=60rem] Width below which viewer panels stack.
 * @summary Displays and runs one OCaml example in a compact interface.
 * @attr {boolean} readonly = false - Prevents source edits while keeping the viewer controls available.
 * @attr {string} repository = "" - Directory containing a project to load.
 * @attr {string} src = "" - JSON project or ocaml source file to load.
 * @event tp-playground-src-load Emitted after a project configured with `src` has loaded.
 * @eventdetail tp-playground-src-load { src: string; project: TpProject }
 * @event tp-playground-repository-load Emitted after a project configured with `repository` has loaded.
 * @eventdetail tp-playground-repository-load { repository: string; project: TpProject }
 * @keyboard {Shift+Enter} Run the current source.
 * @attr {"default" | "lite" | "simple"} mode = "default" - Viewer presentation: full controls, compact controls, or only source editor and rendered output.
 * @example
 * <tp-ocaml-viewer src="/docs/components/_shared/intro-projects/ocaml.json"></tp-ocaml-viewer>
 */
export class TpOCamlViewer extends TpOCamlPlayground {
	protected override get viewerMode(): boolean {
		return true;
	}
}

if (!customElements.get("tp-ocaml-viewer")) {
	customElements.define("tp-ocaml-viewer", TpOCamlViewer);
}

declare global {
	interface HTMLElementTagNameMap {
		"tp-ocaml-viewer": TpOCamlViewer;
	}
}
