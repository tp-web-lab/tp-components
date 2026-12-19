/**
 * @module components/slope-simulator/motion
 */
/** Piecewise linear terrain; altitude uses the same scale as horizontal distance. */
export type Terrain = readonly (readonly [number, number])[];
/** Built-in terrain profiles defined by horizontal position and elevation. */
export declare const profiles: readonly {
    name: string;
    points: Terrain;
}[];
/** Finds the terrain segment at a position, using travel direction to resolve shared endpoints. */
export declare function segmentAt(points: Terrain, x: number, direction?: number): number;
/** Interpolates elevation and returns the local grade as a percentage. */
export declare function sample(points: Terrain, x: number, direction?: number): {
    /** Elevation interpolated at the sampled horizontal position. */
    altitude: number;
    /** Rise divided by horizontal distance, expressed as a percentage. */
    grade: number;
};
/** Spend relative input effort across segments, including when travelling backwards. */
export declare function advance(points: Terrain, position: number, effort: number): number;
