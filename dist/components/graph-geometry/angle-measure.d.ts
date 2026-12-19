/** @module components/graph-geometry/angle-measure */
type Vector = {
    x: number;
    y: number;
};
/** Measures the signed shorter turn between two nonzero arms in their coordinate system. */
export declare function measureAngleArms(from: Vector, to: Vector): {
    start: number;
    sweep: number;
    degrees: number;
    right: boolean;
};
/** Draws an angle at an SVG vertex using screen-space radians. */
export declare function angleMarkPath(vertex: Vector, start: number, sweep: number, right: boolean, radius: number): string;
export {};
