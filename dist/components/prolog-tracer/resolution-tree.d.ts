/**
 * @module components/prolog-tracer/resolution-tree
 */
/** Build only explored attempts, never hypothetical clauses or pruned branches. */
export function resolutionTree(recording: any, position: any): {
    nodes: {
        id: number;
        parent: null;
        goal: any;
        port: string;
        step: number;
        attempt: number;
        backtracked: boolean;
        line: number;
    }[];
    active: number;
    solutions: any;
};
/** Parses and validates serialized Prolog resolution trace data. */
export function parseResolutionTrace(text: any): any;
