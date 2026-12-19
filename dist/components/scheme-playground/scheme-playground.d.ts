/** @module components/scheme-playground */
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
 * @credit LIPS https://lips.js.org/
 * @summary Scheme execution in JavaScript with its standard library.
 */
/**
 * @credit Lit https://lit.dev/
 * @summary Web-component examples and import maps.
 */
/**
 * @credit SRFI-64 https://srfi.schemers.org/srfi-64/srfi-64.html
 * @summary Scheme test-suite reference implementation, loaded on demand.
 */
/**
 * @credit Zod https://zod.dev/
 * @summary Runtime schema validation.
 */
import { type TpExecutionDocument, TpPlayground } from "../playground/playground.js";
import { TpProject } from "../playground/project.js";
/**
 * The custom `<tp-scheme-playground>` element edits and runs a Scheme project with LIPS.
 *
 * @summary Edits and runs a Scheme project with LIPS.
 * @tagname tp-scheme-playground
 * @accessibility The Scheme playground exposes keyboard-accessible code editors and marks unavailable example choices as disabled.
 * @accessibilityresponsibility Use descriptive project and file names and explain the expected result.
 * @cssprop [--tp-scheme-playground-help-icon-size=1em] Size of the language help icon.
 * @cssprop [--tp-scheme-playground-sidebar-position=30%] Initial file panel width as a percentage of the layout.
 * @cssprop [--tp-scheme-playground-workspace-gap=0.75rem] Space between workspace panels.
 * @cssprop [--tp-scheme-playground-workspace-threshold=52rem] Width below which the workspace stacks.
 * @attr {string} src = "" - JSON project or Scheme source file to load.
 * @attr {string} repository = "" - Project directory to load.
 * @keyboard {Shift+Enter} Run the current project.
 * @example
 * <tp-scheme-playground src="/docs/components/_shared/intro-projects/scheme.json"></tp-scheme-playground>
 */
export declare class TpSchemePlayground extends TpPlayground<TpProject> {
    /** Restores the source and releases this notebook's shared Scheme session. */
    reset(): void;
    protected get supportsTestExecution(): boolean;
    protected createInitialProject(): TpProject;
    protected createEmptyProject(): TpProject;
    protected getPlaygroundKind(): string;
    protected getLanguageIconName(): string;
    protected getLanguageHelp(): string;
    protected resolveEntry(project: TpProject): string | null;
    protected buildExecutionDocument(project: TpProject): Promise<TpExecutionDocument>;
    protected buildTestDocument(project: TpProject): Promise<TpExecutionDocument>;
}
declare global {
    interface HTMLElementTagNameMap {
        "tp-scheme-playground": TpSchemePlayground;
    }
}
