/**
 * @module components/trace/visible-steps
 */
/** The source/state actually displayed by the shared trace visualizer.
 * Event names alone are not a pedagogical change. Calls/returns remain distinct
 * whenever their stack, locals or returned value changes.
 */
export function traceVisibleState(step: any): string;
/** Combines consecutive steps with identical visible state while preserving call and error boundaries. */
export function compactTraceSteps(steps: any): any[];
