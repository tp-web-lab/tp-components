/**
 * @module utilities/games/grid-outline
 * @summary Grid coordinates, row labels and polygon containment.
 */
/** Vertex expressed in grid coordinates. */
export interface Point {
    /** Row coordinate of the vertex. */
    row: number;
    /** Column coordinate of the vertex. */
    col: number;
}
/** Converts a zero-based row index to a lowercase alphabetic label. */
export declare function rowLabel(row: number): string;
/** Tests whether the grid point lies inside the polygon or on its boundary. */
export declare function contains(vertices: Point[], row: number, col: number): boolean;
