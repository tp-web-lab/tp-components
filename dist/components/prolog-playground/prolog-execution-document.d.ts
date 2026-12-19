/**
 * @module components/prolog-playground/prolog-execution-document
 * @summary SWI-Prolog WASM execution document builder.
 */
import type { TpExecutionDocument } from "../playground/playground.js";
import type { TpPrologProject } from "./prolog-project.js";
/** Options for building a Prolog execution document. */
export interface BuildPrologExecutionDocumentOptions {
    /** Entry Prolog source file. */
    entry?: string;
    /** Query Prolog source file. */
    query?: string;
    /** Identifier used to share execution state within a notebook. */
    scope?: string;
    /** Position of this cell in the notebook's ordered source sequence. */
    index?: number;
}
/** Builds the SWI-Prolog WASM execution document. */
export declare function buildPrologExecutionDocument(project: TpPrologProject, options?: BuildPrologExecutionDocumentOptions): Promise<TpExecutionDocument>;
/** Returns a small escaped source preview for diagnostics. */
export declare function createPrologSourcePreview(source: string): string;
