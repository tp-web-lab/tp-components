/**
 * @module components/logigram/logigram-results
 */
import type { LogigramCell, LogigramMark, LogigramPuzzle } from "./logigram-model.js";
/** Derives certain associations from player marks, never from the authored solution. */
export declare function deriveLogigramResults(categories: LogigramPuzzle["categories"], cells: readonly LogigramCell[], marks: readonly LogigramMark[]): {
    /** Inferred associations per entity, with null for undetermined items. */
    rows: (string | null)[][];
    /** Whether the player marks imply inconsistent associations. */
    conflict: boolean;
};
