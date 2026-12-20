/**
 * @module components/sql-viewer
 * @summary Compact SQL code viewer and runner.
 *
 */
// tp-docgen:dependencies:start
/**
 * @tp-dependency tp-sql-playground
 * @summary SQL playground component.
 */
// tp-docgen:dependencies:end
import { componentScriptSelector } from "../../utilities/component-script.js";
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
export class TpSqlViewer extends TpSqlPlayground {
	protected override get viewerMode(): boolean {
		return true;
	}
	protected override get usesViewerEditorTabs(): boolean {
		return true;
	}

	protected override createInitialProject(): TpSqlProject {
		const project = super.createInitialProject();
		const scripts = Array.from(
			this.querySelectorAll<HTMLScriptElement>(
				componentScriptSelector(this, "tp/sql", "tp/sql-viewer"),
			),
		);

		if (scripts.length === 1 && !scripts[0]?.hasAttribute("filename")) {
			const tablesPath = project.setup ?? "/tables.sql";
			const queryPath = project.entry ?? "/query.sql";
			const queryFile = project.findFile(queryPath);
			const tablesFile = project.findFile(tablesPath);
			const content = queryFile?.content ?? "";

			project.setup = tablesPath;
			project.entry = queryPath;
			if (tablesFile === undefined) {
				project.files.push({ path: tablesPath, language: "sql", content });
			} else {
				tablesFile.content = content;
			}
			if (queryFile === undefined) {
				project.files.push({ path: queryPath, language: "sql", content: "" });
			} else {
				queryFile.content = "";
			}
		}

		return project;
	}

	protected override getViewerAdditionalFilePaths(
		project: TpSqlProject,
	): readonly string[] {
		const path = this.opensQueryFirst(project) ? project.setup : project.entry;
		return path === undefined ? [] : [path];
	}

	private opensQueryFirst(project: TpSqlProject): boolean {
		return (
			this.hasAttribute("query-first") &&
			project.entry !== undefined &&
			project.findFile(project.entry) !== undefined
		);
	}

	protected override resolveViewerPrimaryFile(
		project: TpSqlProject,
	): string | null {
		if (this.opensQueryFirst(project)) return project.entry ?? null;
		return project.setup !== undefined &&
			project.findFile(project.setup) !== undefined
			? project.setup
			: super.resolveViewerPrimaryFile(project);
	}
}

if (!customElements.get("tp-sql-viewer")) {
	customElements.define("tp-sql-viewer", TpSqlViewer);
}

declare global {
	interface HTMLElementTagNameMap {
		"tp-sql-viewer": TpSqlViewer;
	}
}
