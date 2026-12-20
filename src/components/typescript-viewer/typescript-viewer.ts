/**
 * @module components/typescript-viewer
 * @summary Compact TypeScript code viewer and runner.
 *
 */
// tp-docgen:dependencies:start
/**
 * @tp-dependency tp-typescript-playground
 * @summary TypeScript playground component.
 */
// tp-docgen:dependencies:end
import "../typescript-playground/typescript-playground.js";
import { TpTypescriptPlayground } from "../typescript-playground/typescript-playground.js";

/**
 * The custom `<tp-typescript-viewer>` element displays and runs one TypeScript example in a compact interface.
 *
 * @tagname tp-typescript-viewer
 * @cssprop [--tp-typescript-viewer-language-icon-size=1.5em] Size of the language icon in the viewer toolbar.
 * @cssprop [--tp-typescript-viewer-panel-gap=0] Space between viewer panels.
 * @cssprop [--tp-typescript-viewer-panel-threshold=60rem] Width below which viewer panels stack.
 * @summary Displays and runs one TypeScript example in a compact interface.
 * @attr {boolean} readonly = false - Prevents source edits while keeping the viewer controls available.
 * @attr {string} repository = "" - Directory containing a project to load.
 * @attr {string} src = "" - JSON project or typescript source file to load.
 * @event tp-playground-src-load Emitted after a project configured with `src` has loaded.
 * @eventdetail tp-playground-src-load { src: string; project: TpProject }
 * @event tp-playground-repository-load Emitted after a project configured with `repository` has loaded.
 * @eventdetail tp-playground-repository-load { repository: string; project: TpProject }
 * @keyboard {Shift+Enter} Run the current source.
 * @attr {"default" | "lite" | "simple"} mode = "default" - Viewer presentation: full controls, compact controls, or only source editor and rendered output.
 * @example
 * <tp-typescript-viewer src="/docs/components/_shared/intro-projects/typescript.json"></tp-typescript-viewer>
 */
export class TpTypescriptViewer extends TpTypescriptPlayground {
	protected override get viewerMode(): boolean {
		return true;
	}
}

if (!customElements.get("tp-typescript-viewer")) {
	customElements.define("tp-typescript-viewer", TpTypescriptViewer);
}

declare global {
	interface HTMLElementTagNameMap {
		"tp-typescript-viewer": TpTypescriptViewer;
	}
}
