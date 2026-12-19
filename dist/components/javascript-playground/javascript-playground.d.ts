/**
 * @module components/javascript-playground
 * @summary JavaScript playground component.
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
 * @credit Chai https://www.chaijs.com/
 * @summary Assertions in browser tests.
 */
/**
 * @credit Lit https://lit.dev/
 * @summary Web-component examples and import maps.
 */
/**
 * @credit Mocha https://mochajs.org/
 * @summary Browser test execution.
 */
/**
 * @credit Shoelace https://shoelace.style/
 * @summary Web-component examples and import maps.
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
import { TpJavascriptProject } from "./javascript-project.js";
export { TpJavascriptProject } from "./javascript-project.js";
/**
 * The custom `<tp-javascript-playground>` element edits and runs a JavaScript project.
 *
 * Provides a file-based playground that runs JavaScript modules in an isolated preview.
 *
 * @summary Edits and runs a JavaScript project.
 * @tagname tp-javascript-playground
 * @cssprop [--tp-javascript-playground-help-icon-size=1em] Size of the language help icon.
 * @cssprop [--tp-javascript-playground-sidebar-position=30%] Initial file panel width as a percentage of the layout.
 * @cssprop [--tp-javascript-playground-workspace-gap=0.75rem] Space between workspace panels.
 * @cssprop [--tp-javascript-playground-workspace-threshold=52rem] Width below which the workspace stacks.
 *
 * @attr {string} repository = "" - Directory containing a JavaScript playground project to load at initialization.
 * @attr {string} src = "" - JSON project or javascript source file to load.
 *
 * @keyboard {Shift+Enter} Run the current project.
 * @example
 * <tp-javascript-playground src="/docs/components/_shared/intro-projects/javascript.json"></tp-javascript-playground>
 */
export declare class TpJavascriptPlayground extends TpPlayground<TpJavascriptProject> {
    protected get supportsTestExecution(): boolean;
    /** Replaces the project import map, retaining current file edits; undefined removes it. */
    setImportmap(importmap: Record<string, unknown> | undefined): Promise<void>;
    protected createEmptyProject(): TpJavascriptProject;
    protected createNewProject(): TpJavascriptProject;
    protected createClearProject(): TpJavascriptProject;
    protected normalizeProject(project: TpJavascriptProject): TpJavascriptProject;
    protected resolveEntry(project: TpJavascriptProject): string | null;
    protected getPlaygroundKind(): string;
    protected getLanguageIconName(): string;
    protected getLanguageHelp(): string;
    protected createProjectFromExample(metadata: TpExampleProjectMetadata, files: readonly TpFile[]): TpJavascriptProject;
    protected buildExecutionDocument(project: TpJavascriptProject): Promise<TpExecutionDocument>;
    protected buildTestDocument(project: TpJavascriptProject): Promise<TpExecutionDocument>;
    protected getAdditionalToolbarMenuItems(): string;
    protected handleAdditionalToolbarAction(action: string): boolean;
}
declare global {
    interface HTMLElementTagNameMap {
        "tp-javascript-playground": TpJavascriptPlayground;
    }
}
