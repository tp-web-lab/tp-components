/**
 * @module components/trace/semantic-navigation
 */
/** Pure navigation: snapshots are never deleted or rewritten by a jump. */
export function activeFrames(step: any): any;
/** Returns the highlighted active frame, falling back to the last active frame. */
export function currentFrame(step: any): any;
/** Finds the next trace stop after leaving the current frame or reaching an interruption. */
export function stepOutIndex(steps: any, position: any): any;
/** Finds the next stop in the current frame, stepping over nested calls. */
export function stepOverIndex(steps: any, position: any): any;
/** Finds the first trace step belonging to the appended query, or returns −1. */
export function queryStepIndex(steps: any, source: any, query: any): any;
