/** @module components/ocaml-playground */
import { type TpExecutionDocument, TpPlayground } from "../playground/playground.js";
import { TpProject } from "../playground/project.js";
/**
 * The custom `<tp-ocaml-playground>` element edits and runs an OCaml project.
 *
 * @summary Edits and runs an OCaml project.
 * @tagname tp-ocaml-playground
 * @accessibility The OCaml playground exposes keyboard-accessible code editors and marks unavailable example choices as disabled.
 * @accessibilityresponsibility Use descriptive project and file names and explain the expected result.
 * @cssprop [--tp-ocaml-playground-help-icon-size=1em] Size of the language help icon.
 * @cssprop [--tp-ocaml-playground-sidebar-position=30%] Initial file panel width as a percentage of the layout.
 * @cssprop [--tp-ocaml-playground-workspace-gap=0.75rem] Space between workspace panels.
 * @cssprop [--tp-ocaml-playground-workspace-threshold=52rem] Width below which the workspace stacks.
 * @attr {string} src = "" - JSON project or OCaml source file to load.
 * @attr {string} repository = "" - Project directory to load.
 * @keyboard {Shift+Enter} Run the current project.
 * @example
 * <tp-ocaml-playground src="/docs/components/_shared/intro-projects/ocaml.json"></tp-ocaml-playground>
 */
export declare class TpOCamlPlayground extends TpPlayground<TpProject> {
    /** Restores the source and releases this notebook's shared OCaml session. */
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
        "tp-ocaml-playground": TpOCamlPlayground;
    }
}
