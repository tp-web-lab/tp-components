/**
 * @module components/puzzle/geometry
 */
/** Image-puzzle geometry in square-cell units. */
export type PuzzleShape = "square" | "puzzle" | "triangle" | "hexagon";
/** Position and rotation of an identified image-puzzle piece. */
export interface PuzzlePlacement {
    /** Index identifying the piece in the layout. */
    id: number;
    /** Horizontal coordinate in drawing units. */
    x: number;
    /** Vertical coordinate in drawing units. */
    y: number;
    /** Piece rotation in degrees. */
    angle: number;
}
/** Piece geometry, board dimensions and target position for an image puzzle. */
export interface PuzzleLayout {
    /** Width-to-height ratio of the source image. */
    aspect: number;
    /** Number of pieces in the layout. */
    count: number;
    /** Shape used to partition the source image. */
    shape: PuzzleShape;
    /** Extent of the assembled puzzle along this axis, in layout units. */
    boardWidth: number;
    /** Extent of the assembled puzzle along this axis, in layout units. */
    boardHeight: number;
    /** Piece centers and outline vertices in board coordinates. */
    cells: {
        x: number;
        y: number;
        vertices: number[][];
    }[];
    /** Number of columns in the board. */
    columns: number;
    /** Number of rows in the board. */
    rows: number;
    /** Extent of the full play area along this axis, in layout units. */
    width: number;
    /** Extent of the full play area along this axis, in layout units. */
    height: number;
    /** Offset of the assembly target along this axis. */
    targetX: number;
    /** Offset of the assembly target along this axis. */
    targetY: number;
}
/** Chooses an exact factorization closest to the image's aspect ratio. */
export declare function puzzleLayout(count: number, aspect: number, shape?: PuzzleShape): PuzzleLayout;
/** The solved center of a piece; piece IDs follow image rows. */
export declare function puzzleTarget(id: number, layout: PuzzleLayout): PuzzlePlacement;
/** Complementary edge signs in clockwise order: top, right, bottom, left. */
export declare function puzzleEdges(id: number, columns: number, rows: number): number[];
/** Builds a closed clipping path with exactly matching tabs on neighboring pieces. */
export declare function puzzlePath(id: number, layout: PuzzleLayout, shape: PuzzleShape): string;
/** Normalizes right-angle rotations, clamps to the play area and snaps to the target. */
export declare function puzzleDestination(piece: PuzzlePlacement, layout: PuzzleLayout, snap?: boolean): PuzzlePlacement | null;
/** A piece is solved only at its own image position with its original orientation. */
export declare function puzzlePieceSolved(piece: PuzzlePlacement, layout: PuzzleLayout): boolean;
/** Rotation increment for each tiling. */
export declare function puzzleRotationStep(shape: PuzzleShape): number;
/** Target silhouette; shared cell edges are omitted from its outline. */
export declare function puzzleContour(layout: PuzzleLayout): string;
