/**
 * @module components/ocaml-playground/ocaml-execution-document
 */
import type { TpExecutionDocument } from "../playground/playground.js";
import type { TpProject } from "../playground/project.js";
/** Formats toplevel outcomes only; stdout and runtime errors use separate channels.
 * Self-contained because it is embedded in the execution document.
 */
export declare function formatOCamlResults(transcript: string): string;
/** Builds runnable OCaml, sharing a queued session only when a notebook scope is supplied. */
export declare function buildOCamlExecutionDocument(project: TpProject, scope?: string, tests?: boolean, resultsOnly?: boolean): Promise<TpExecutionDocument>;
