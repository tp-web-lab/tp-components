/** @module components/wari/model
 * Oware Abapa: counterclockwise sowing, compulsory feeding and void grand slams.
 */
/** Side of the Wari board controlling the current move. */
export type WariSide = "south" | "north";
/** Selects human versus random play or automatic play by both sides. */
export type WariPlayMode = "user/random" | "random/random";
/** Seed distribution, captured scores and side to move. */
export interface WariPosition {
    /** Counts of seeds in board order. */
    pits: number[];
    /** Seeds collected by South and North respectively. */
    scores: [number, number];
    /** Side entitled to sow next. */
    turn: WariSide;
}
/** Recorded sowing path, captures and board state before and after a turn. */
export interface WariMove {
    /** Move number recorded by the game. */
    number: number;
    /** Side that played this move. */
    side: WariSide;
    /** Pit selected for sowing. */
    from: number;
    /** Pit receiving the final seed. */
    to: number;
    /** Number of seeds picked up from the starting pit. */
    seeds: number;
    /** Pits receiving seeds, in sowing order. */
    path: number[];
    /** Captured pits and the seed count taken from each. */
    captures: {
        pit: number;
        seeds: number;
    }[];
    /** Whether captures were suppressed to avoid emptying the opponent's side. */
    grandSlam: boolean;
    /** Seeds collected for each side during end-of-game settlement. */
    collected: [number, number];
    /** Encoded board position before the move. */
    before: string;
    /** Encoded board position after the move. */
    after: string;
}
/** Encoded starting position for a new game. */
export declare const DEFAULT_POSITION = "S:4,4,4,4,4,4,4,4,4,4,4,4:0,0";
/** Encoded empty board with the starting side to move. */
export declare const EMPTY_POSITION = "S:0,0,0,0,0,0,0,0,0,0,0,0:0,0";
/** Independent rule engine with snapshots for complete undo and replay. */
export declare class WariGame {
    private state;
    private past;
    /** Initializes game state from an encoded position or a position object. */
    constructor(value?: string | WariPosition);
    /** Encodes the pits, scores and side to move as a position string. */
    position(): string;
    /** Returns a detached copy of the pits, scores and side to move. */
    snapshot(): WariPosition;
    /** Returns the side whose turn it is to play. */
    turn(): WariSide;
    /** Returns copies of the moves played in chronological order. */
    history(): WariMove[];
    private candidates;
    /** Lists the pits from which the current side may sow. */
    legalMoves(): number[];
    private settle;
    /** Sows seeds from a legal pit, records the move and resolves captures. */
    move(from: number): WariMove;
    /** Restores the preceding position and returns the move undone, or null if history is empty. */
    undo(): WariMove | null;
    /** Reports whether play has reached a terminal position. */
    isGameOver(): boolean;
    /** Describes the side to move or the final game outcome. */
    result(): string;
}
