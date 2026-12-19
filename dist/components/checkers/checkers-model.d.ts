/** @module components/checkers/model
 * International 10×10 draughts: mandatory majority captures, flying kings and terminal promotion.
 */
/** Player controlling the white or black pieces. */
export type CheckersSide = "white" | "black";
/** Selects human versus random play or automatic play by both sides. */
export type CheckersPlayMode = "user/random" | "random/random";
/** Encodes the color and rank of a draughts piece. */
export type CheckersPiece = `${"w" | "b"}${"M" | "K"}`;
/** Maps occupied squares to encoded pieces. */
export type CheckersPosition = Record<string, CheckersPiece>;
/** Playable draughts square numbered from 1 to 50. */
export type Square = string;
/** Color and rank of the piece occupying a draughts square. */
export interface Piece {
    /** Side owning the moving piece, encoded as w or b. */
    color: "w" | "b";
    /** Rank of the piece, encoded as man (m) or king (k). */
    type: "m" | "k";
}
/** Records a move, its capture sequence and the positions before and after play. */
export interface CheckersMove {
    /** Square occupied before the move. */
    from: Square;
    /** Final landing square. */
    to: Square;
    /** Ordered squares traversed during the move. */
    path: Square[];
    /** Captured pieces and the squares from which they were removed. */
    captures: (Piece & {
        square: Square;
    })[];
    /** Side owning the moving piece, encoded as w or b. */
    color: "w" | "b";
    /** Rank of the piece, encoded as man (m) or king (k). */
    piece: "m" | "k";
    /** Whether the move crowned a man as a king. */
    promotion: boolean;
    /** Move number recorded by the game. */
    number: number;
    /** Printable draughts notation for this move. */
    notation: string;
    /** Encoded board position before the move. */
    before: string;
    /** Encoded board position after the move. */
    after: string;
}
/** Encoded starting position for a new game. */
export declare const DEFAULT_POSITION = "W:W31-50:B1-20";
/** Encoded empty board with the starting side to move. */
export declare const EMPTY_FEN = "W:W:B";
/** Checks whether the supplied string is a valid square identifier. */
export declare function isSquare(value: string): boolean;
/** Converts a numbered draughts square to its zero-based row and column. */
export declare function coordinates(square: Square): [number, number];
/** Returns the numbered square at a row and column, or undefined for an unplayable cell. */
export declare function squareAt(row: number, column: number): Square | undefined;
/** Pure state engine; snapshots preserve repetition and draw counters during undo/replay. */
export declare class CheckersGame {
    private state;
    private past;
    /** Initializes game state from an encoded position or a position object. */
    constructor(value?: string | CheckersPosition);
    /** Serializes the board and side to move in draughts position notation. */
    fen(): string;
    /** Returns the side whose turn it is to play. */
    turn(): "w" | "b";
    /** Returns a copy of the piece at the square, or undefined for an empty square. */
    get(square: Square): Piece | undefined;
    /** Returns copies of the pieces remaining on the board. */
    board(): Piece[];
    /** Returns copies of the moves played in chronological order. */
    history(): CheckersMove[];
    /** All full legal turns, filtered by origin only after applying the global majority rule. */
    moves(options?: {
        square?: Square;
    }): CheckersMove[];
    /** Plays a complete move; an ambiguous destination requires the full path, including origin. */
    move(input: {
        from: Square;
        to: Square;
        path?: readonly Square[];
    }): CheckersMove;
    /** Restores the preceding position and returns the move undone, or null if history is empty. */
    undo(): CheckersMove | null;
    /** Winner detection takes precedence over a draw reached on the same move. */
    result(): string;
    /** Reports whether play has reached a terminal position. */
    isGameOver(): boolean;
}
/** Creates a draughts game from a position string or a map of occupied squares. */
export declare function createPosition(value: string | CheckersPosition): CheckersGame;
