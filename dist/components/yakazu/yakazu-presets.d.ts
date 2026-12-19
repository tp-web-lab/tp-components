/**
 * @module components/yakazu/yakazu-presets
 */
/** Difficulty names accepted by the puzzle generator, in ascending order. */
export declare const levels: readonly ["basic", "intermediate", "advanced", "expert"];
/** Difficulty rating recognized by the puzzle solver and generator. */
export type YakazuLevel = (typeof levels)[number];
/** Builds a puzzle from a difficulty preset and a board symmetry. */
export declare function createYakazu(level: YakazuLevel, symmetry?: number): string;
