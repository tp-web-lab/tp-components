/**
 * @module components/sql-playground
 * @summary SQL playground component.
 */
/**
 * @tp-dependency tp-base
 * @summary Shared base class for tp-* components.
 */
/**
 * @tp-dependency tp-button
 * @summary Button component that supports native button and link rendering.
 */
/**
 * @tp-dependency tp-code-editor
 * @summary CodeMirror-based code editor component.
 */
/**
 * @tp-dependency tp-console
 * @summary Displays structured console output.
 */
/**
 * @tp-dependency tp-drawer
 * @summary Drawer overlay component.
 */
/**
 * @tp-dependency tp-dropdown
 * @summary Dropdown menu component.
 */
/**
 * @tp-dependency tp-filesystem
 * @summary In-memory file system component.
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
 * @tp-dependency tp-iframe
 * @summary Controlled iframe component.
 */
/**
 * @tp-dependency tp-menu
 * @summary Accessible menu component.
 */
/**
 * @tp-dependency tp-splitter
 * @summary Splitter component with two resizable panels.
 */
/**
 * @tp-dependency tp-switcher
 * @summary Switches between horizontal and vertical layouts based on available space.
 */
/**
 * @tp-dependency tp-tabs
 * @summary Accessible tabs component with keyboard and reorder support.
 */
/**
 * @tp-dependency tp-toolbar
 * @summary Sticky toolbar with start / center / end sections,
 */
/**
 * @credit tp-utilities https://www.npmjs.com/package/@tp/tp-utilities
 * @summary Shared parsers, games and rendering utilities.
 */
/**
 * @credit es-module-lexer https://github.com/guybedford/es-module-lexer
 * @summary ECMAScript module import analysis.
 */
/**
 * @credit Lit https://lit.dev/
 * @summary Web-component examples and import maps.
 */
/**
 * @credit sql.js https://sql.js.org/
 * @summary SQLite execution in the browser.
 */
/**
 * @credit Zod https://zod.dev/
 * @summary Runtime schema validation.
 */
import "../playground/playground.js";
import type { TpFile } from "../filesystem/filesystem.types.js";
import type { TpExecutionDocument } from "../playground/playground.js";
import { TpPlayground } from "../playground/playground.js";
import type { TpExampleProjectMetadata } from "../playground/playground-example-loader.js";
import { TpSqlProject } from "./sql-project.js";
export { type TpSqlDatabase, type TpSqlDatabaseType, TpSqlProject, } from "./sql-project.js";
/**
 * The custom `<tp-sql-playground>` element edits and runs a SQL project.
 *
 * Provides a file-based playground that executes SQL with SQLite in the browser.
 *
 * @summary Edits and runs a SQL project.
 * @tagname tp-sql-playground
 * @cssprop [--tp-sql-playground-help-icon-size=1em] Size of the language help icon.
 * @cssprop [--tp-sql-playground-sidebar-position=30%] Initial file panel width as a percentage of the layout.
 * @cssprop [--tp-sql-playground-workspace-gap=0.75rem] Space between workspace panels.
 * @cssprop [--tp-sql-playground-workspace-threshold=52rem] Width below which the workspace stacks.
 *
 * @attr {string} repository = "" - Directory containing a SQL playground project to load at initialization.
 * @attr {string} src = "" - JSON project or sql source file to load.
 *
 * @keyboard {Shift+Enter} Run the current project.
 * @example
 * <tp-box>
 *   <p>The query lists three European capitals. Expand the query in the result panel to see its rows.</p>
 *   <tp-sql-playground src="/docs/components/_shared/intro-projects/sql.json"></tp-sql-playground>
 * </tp-box>
 */
export declare class TpSqlPlayground extends TpPlayground<TpSqlProject> {
    protected get supportsTestExecution(): boolean;
    protected buildTestDocument(project: TpSqlProject): Promise<TpExecutionDocument>;
    protected createEmptyProject(): TpSqlProject;
    protected createNewProject(): TpSqlProject;
    protected createClearProject(): TpSqlProject;
    protected normalizeProject(project: TpSqlProject): TpSqlProject;
    protected resolveEntry(project: TpSqlProject): string | null;
    protected getPlaygroundKind(): string;
    protected getLanguageIconName(): string;
    protected getLanguageHelp(): string;
    protected getAdditionalToolbarMenuItems(): string;
    protected handleAdditionalToolbarAction(action: string): boolean;
    protected createProjectFromExample(metadata: TpExampleProjectMetadata, files: readonly TpFile[]): TpSqlProject;
    protected buildExecutionDocument(project: TpSqlProject): Promise<TpExecutionDocument>;
    /** Restores the active database to its initial contents. */
    resetActiveDatabase(): Promise<void>;
}
declare global {
    interface HTMLElementTagNameMap {
        "tp-sql-playground": TpSqlPlayground;
    }
}
