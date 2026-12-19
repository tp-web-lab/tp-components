/**
 * @module components/python-playground/python-execution-document
 * @summary Python execution document builder.
 */
import type { TpExecutionDocument } from "../playground/playground.js";
import type { TpProject } from "../playground/project.js";
/** Options for building a Python execution document. */
export interface BuildPythonExecutionDocumentOptions {
    /** Project file to use as the entry point. */
    entry?: string;
    /** Additional libraries requested by the preview. */
    libs?: string[];
    /** Identifier used to share execution state within a notebook. */
    scope?: string;
}
/** Builds the Python execution document. */
export declare function buildPythonExecutionDocument(project: TpProject, options?: BuildPythonExecutionDocumentOptions): Promise<TpExecutionDocument>;
