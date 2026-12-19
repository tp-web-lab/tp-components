/**
 * @module components/scheme-playground/scheme-execution-document
 */
import type { TpExecutionDocument } from "../playground/playground.js";
import type { TpProject } from "../playground/project.js";
/** Builds runnable Scheme, sharing a queued session only when a notebook scope is supplied. */
export declare function buildSchemeExecutionDocument(project: TpProject, scope?: string, tests?: boolean): Promise<TpExecutionDocument>;
