/**
 * @module components/typescript-playground
 * @summary TypeScript playground component.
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
import { TpTypescriptProject } from "./typescript-project.js";
export { TpTypescriptProject } from "./typescript-project.js";
/**
 * The custom `<tp-typescript-playground>` element edits and runs a TypeScript project.
 *
 * Provides a file-based playground that transpiles and runs TypeScript in an isolated preview.
 *
 * @summary Edits and runs a TypeScript project.
 * @tagname tp-typescript-playground
 * @cssprop [--tp-typescript-playground-help-icon-size=1em] Size of the language help icon.
 * @cssprop [--tp-typescript-playground-sidebar-position=30%] Initial file panel width as a percentage of the layout.
 * @cssprop [--tp-typescript-playground-workspace-gap=0.75rem] Space between workspace panels.
 * @cssprop [--tp-typescript-playground-workspace-threshold=52rem] Width below which the workspace stacks.
 *
 * @attr {string} repository = "" - Directory containing a TypeScript playground project to load at initialization.
 * @attr {string} src = "" - JSON project or typescript source file to load.
 *
 * @keyboard {Shift+Enter} Run the current project.
 * @example
 * <tp-typescript-playground src="/docs/components/_shared/intro-projects/typescript.json"></tp-typescript-playground>
 */
export declare class TpTypescriptPlayground extends TpPlayground<TpTypescriptProject> {
    protected get supportsTestExecution(): boolean;
    protected createEmptyProject(): TpTypescriptProject;
    protected createNewProject(): TpTypescriptProject;
    protected createClearProject(): TpTypescriptProject;
    protected normalizeProject(project: TpTypescriptProject): TpTypescriptProject;
    protected resolveEntry(project: TpTypescriptProject): string | null;
    protected getPlaygroundKind(): string;
    protected getLanguageIconName(): string;
    protected getLanguageHelp(): string;
    protected getAdditionalToolbarMenuItems(): string;
    protected handleAdditionalToolbarAction(action: string): boolean;
    protected createProjectFromExample(metadata: TpExampleProjectMetadata, files: readonly TpFile[]): TpTypescriptProject;
    protected buildExecutionDocument(project: TpTypescriptProject): Promise<TpExecutionDocument>;
    protected buildTestDocument(project: TpTypescriptProject): Promise<TpExecutionDocument>;
    /** Replaces the project import map, retaining current file edits; undefined removes it. */
    setImportmap(importmap: Record<string, unknown> | undefined): Promise<void>;
}
declare global {
    interface HTMLElementTagNameMap {
        "tp-typescript-playground": TpTypescriptPlayground;
    }
}
