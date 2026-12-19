/**
 * @module components/sql-playground/sql-test-document
 */
import type { TpExecutionDocument } from "../playground/playground.js";
import type { TpSqlProject } from "./sql-project.js";
/** Builds an isolated SQLite test document from declarative query expectations. */
export declare function buildSqlTestDocument(project: TpSqlProject): Promise<TpExecutionDocument>;
