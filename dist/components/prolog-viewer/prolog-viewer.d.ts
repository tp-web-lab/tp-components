import "../prolog-playground/prolog-playground.js";
import { TpPrologPlayground } from "../prolog-playground/prolog-playground.js";
import { TpPrologProject } from "../prolog-playground/prolog-project.js";
/**
 * The custom `<tp-prolog-viewer>` element displays and runs one Prolog example in a compact interface.
 *
 * @tagname tp-prolog-viewer
 * @cssprop [--tp-prolog-viewer-language-icon-size=1.5em] Size of the language icon in the viewer toolbar.
 * @cssprop [--tp-prolog-viewer-panel-gap=0] Space between viewer panels.
 * @cssprop [--tp-prolog-viewer-panel-threshold=60rem] Width below which viewer panels stack.
 * @summary Displays and runs one Prolog example in a compact interface.
 * @attr {boolean} readonly = false - Prevents source edits while keeping the viewer controls available.
 * @attr {string} repository = "" - Directory containing a project to load.
 * @attr {string} src = "" - JSON project or prolog source file to load.
 * @event tp-playground-src-load Emitted after a project configured with `src` has loaded.
 * @eventdetail tp-playground-src-load { src: string; project: TpProject }
 * @event tp-playground-repository-load Emitted after a project configured with `repository` has loaded.
 * @eventdetail tp-playground-repository-load { repository: string; project: TpProject }
 * @keyboard {Shift+Enter} Run the current source.
 * @attr {"default" | "lite" | "simple"} mode = "default" - Viewer presentation: full controls, compact controls, or only source editor and rendered output.
 * @example
 * <tp-prolog-viewer src="/docs/components/_shared/intro-projects/prolog.json"></tp-prolog-viewer>
 */
export declare class TpPrologViewer extends TpPrologPlayground {
    protected get viewerMode(): boolean;
    protected get usesViewerEditorTabs(): boolean;
    protected createInitialProject(): TpPrologProject;
    protected getViewerAdditionalFilePaths(project: TpPrologProject): readonly string[];
    protected resolveViewerPrimaryFile(project: TpPrologProject): string | null;
}
declare global {
    interface HTMLElementTagNameMap {
        "tp-prolog-viewer": TpPrologViewer;
    }
}
