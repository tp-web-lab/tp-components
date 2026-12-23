import "../sql-playground/sql-playground.js";
import { TpSqlPlayground } from "../sql-playground/sql-playground.js";
import type { TpSqlProject } from "../sql-playground/sql-project.js";
/**
 * The custom `<tp-sql-viewer>` element displays and runs one SQL example in a compact interface.
 *
 * @tagname tp-sql-viewer
 * @cssprop [--tp-sql-viewer-language-icon-size=1.5em] Size of the language icon in the viewer toolbar.
 * @cssprop [--tp-sql-viewer-panel-gap=0] Space between viewer panels.
 * @cssprop [--tp-sql-viewer-panel-threshold=60rem] Width below which viewer panels stack.
 * @summary Displays and runs one SQL example in a compact interface.
 * @attr {boolean} readonly = false - Prevents source edits while keeping the viewer controls available.
 * @attr {boolean} query-first = false - Open the query before the database setup when loading a project.
 * @attr {string} repository = "" - Directory containing a project to load.
 * @attr {string} src = "" - JSON project or sql source file to load.
 * @event tp-playground-src-load Emitted after a project configured with `src` has loaded.
 * @eventdetail tp-playground-src-load { src: string; project: TpProject }
 * @event tp-playground-repository-load Emitted after a project configured with `repository` has loaded.
 * @eventdetail tp-playground-repository-load { repository: string; project: TpProject }
 * @keyboard {Shift+Enter} Run the current source.
 * @attr {"default" | "lite" | "simple"} mode = "default" - Viewer presentation: full controls, compact controls, or only source editor and rendered output.
 * @example
 * <tp-box>
 *   <p>The query lists three European capitals. Expand the query in the result panel to see its rows.</p>
 *   <tp-sql-viewer src="/docs/components/_shared/intro-projects/sql.json"></tp-sql-viewer>
 * </tp-box>
 */
export declare class TpSqlViewer extends TpSqlPlayground {
    protected get viewerMode(): boolean;
    protected get usesViewerEditorTabs(): boolean;
    protected createInitialProject(): TpSqlProject;
    protected getViewerAdditionalFilePaths(project: TpSqlProject): readonly string[];
    private opensQueryFirst;
    protected resolveViewerPrimaryFile(project: TpSqlProject): string | null;
}
declare global {
    interface HTMLElementTagNameMap {
        "tp-sql-viewer": TpSqlViewer;
    }
}
