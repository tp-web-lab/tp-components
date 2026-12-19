/**
 * @module components/tangram/geometry
 */
/** Cartesian coordinates of a point in the drawing plane. */
export type Point = {
    /** Horizontal coordinate in drawing units. */
    x: number;
    /** Vertical coordinate in drawing units. */
    y: number;
};
/** Position, rotation and reflection of an identified tangram piece. */
export type Placement = Point & {
    /** Identifier of the tangram piece. */
    id: string;
    /** Rotation angle in degrees. */
    angle: number;
    /** Whether the piece is reflected. */
    flipped: boolean;
};
/** Returns the indexed item or throws if the index has no value. */
export declare function at<T>(items: readonly T[], index: number): T;
/** Geometry and identifiers of the seven tangram pieces. */
export declare const PIECES: {
    id: string;
    points: {
        x: number;
        y: number;
    }[];
    x: number;
    y: number;
}[];
/** Placements forming the reference tangram square. */
export declare const SQUARE: Placement[];
/** Computes the transformed vertices of a placed tangram piece. */
export declare function polygon(p: Placement): Point[];
/** Computes a polygon's unsigned area from its ordered vertices. */
export declare function area(points: Point[]): number;
/** Convex clipping; shared edges have zero intersection area. */
export declare function intersection(a: Point[], b: Point[]): Point[];
/** Checks for an intersection of positive area between two placed pieces. */
export declare function overlaps(a: Placement, b: Placement): boolean;
/** Validates a seven-piece tangram configuration and throws for invalid placements. */
export declare function validate(placements: Placement[]): void;
/** A readable square dissection using named vertices and geometric relations. */
export declare const SQUARE_SOURCE = "# Corners of a square of side 4\npoint A = (0, 0)\npoint B = (4, 0)\npoint C = (4, 4)\npoint D = (0, 4)\n\n# Shared landmarks\npoint O = midpoint(A, C)\npoint E = midpoint(B, C)\npoint F = midpoint(C, D)\npoint G = midpoint(B, O)\npoint H = midpoint(O, C)\npoint I = midpoint(O, D)\n\n# The seven pieces, described by their boundary vertices\ntriangle A B O\ntriangle A O D\ntriangle E C F\ntriangle B E G\ntriangle O H I\nsquare O G E H\nparallelogram D F H I";
/** Named vertices and geometric relations; legacy placement formats remain accepted. */
export declare function parseSolution(source: string): Placement[];
/** Whether one piece is entirely covered by the target silhouette. */
export declare function insideTarget(p: Placement, target: Placement[]): boolean;
/** Completion requires all seven unique pieces, no overlap, and full coverage. */
export declare function solved(state: Placement[], target: Placement[]): boolean;
