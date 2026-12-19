/**
 * @module components/trace/trace-codec
 */
/** Lossless JSON tree interning: shared values are stored once, never evaluated. */
export function packTrace(data: any): {
    version: number;
    encoding: string;
    nodes: any[];
    root: any;
};
/** Expands a pooled trace representation and passes through traces that do not use it. */
export function unpackTrace(data: any): any;
/** Serializes trace data to JSON, pooling large Scheme traces. */
export function serializeTrace(data: any): string;
