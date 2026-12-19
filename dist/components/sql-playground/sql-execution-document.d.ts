/**
 * @module components/sql-playground/sql-execution-document
 */
import type { TpExecutionDocument } from "../playground/playground.js";
import type { TpSqlProject } from "./sql-project.js";
/** Derives a browser storage key for a project's database. */
export declare function createSqlStorageKey(project: {
    name?: string;
}): string;
/** Entry file and execution scope overrides for the SQL preview. */
export interface BuildSqlExecutionDocumentOptions {
    /** Project file to use as the entry point. */
    entry?: string;
    /** Identifier used to share execution state within a notebook. */
    scope?: string;
}
/** Builds the browser execution document for a SQL playground project. */
export declare function buildSqlExecutionDocument(project: TpSqlProject, options?: BuildSqlExecutionDocumentOptions): Promise<TpExecutionDocument>;
