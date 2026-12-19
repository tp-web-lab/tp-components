/**
 * @module components/yakazu/yakazu-prolog
 */
import type { YakazuTrace } from "./yakazu-playback.js";
import { type YakazuLevel } from "./yakazu-presets.js";
/** A solved board in row order, with null for each black square. */
export type YakazuGrid = (number | null)[][];
/** Solution multiplicity, difficulty rating and logical solving progress for a puzzle. */
export interface YakazuEvaluation {
    /** Number of solutions found, capped at two to distinguish multiple solutions. */
    solutionCount: 0 | 1 | 2;
    /** Completed grid when the solver identifies a unique solution. */
    solution: YakazuGrid | null;
    /** Computed difficulty, or null when no level is available. */
    level: YakazuLevel | null;
    /** Ordered pairs of difficulty level and solving technique. */
    steps: [YakazuLevel, string][];
    /** Number of cells left unresolved by the logical evaluation, when available. */
    remaining: number | null;
}
/** Generates a puzzle at the requested difficulty, optionally targeting a clue count. */
export declare function generateYakazu(level: YakazuLevel | "any", target?: number): Promise<{
    level: YakazuLevel;
    puzzle: string;
}>;
/** Analyzes the puzzle's solutions and the techniques needed to complete it. */
export declare function evaluateYakazu(puzzle: string): Promise<YakazuEvaluation>;
/** Returns the completed grid, encoded puzzle and solution digits satisfying the authored clues. */
export declare function solveYakazu(puzzle: string): Promise<{
    solution: YakazuGrid;
    puzzle: string;
    digits: number[];
}>;
/** Builds a playback trace from the clues, optionally replaying a supplied completion. */
export declare function traceYakazu(puzzle: string, completion?: number[]): Promise<{
    trace: YakazuTrace;
    clues: number[];
    labels: string[];
}>;
