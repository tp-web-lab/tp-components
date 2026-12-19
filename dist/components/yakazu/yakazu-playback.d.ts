/**
 * @module components/yakazu/yakazu-playback
 */
/** Display labels for the techniques reported by the Yakazu solver. */
export declare const yakazuTechniques: {
    single: string;
    search: string;
    hidden_single: string;
    naked_pair: string;
    naked_triple: string;
    hidden_pair: string;
    isolated_count: string;
    x_wing: string;
};
/** Technique, supporting cells, action, target cell and digit for one deduction. */
export type YakazuMove = [
    keyof typeof yakazuTechniques,
    number[],
    "place" | "remove",
    number,
    number
];
/** Initial candidates and successive solver frames, with the final playback status. */
export interface YakazuTrace {
    /** Candidate lists before the first solver move. */
    Initial: number[][];
    /** Solver moves paired with the resulting candidate lists. */
    Frames: [YakazuMove, number[][]][];
    /** Whether playback reached a solution or stopped without further deductions. */
    Status: "solved" | "stalled";
}
/** Explains a deduction using the display labels of its supporting cells. */
export declare function describeYakazuMove(move: YakazuMove, labels: string[]): string;
/** Updates the puzzle cells to show the selected frame of the solver trace. */
export declare function paintYakazuFrame(host: HTMLElement, puzzle: number[], trace: YakazuTrace, frame: number): void;
