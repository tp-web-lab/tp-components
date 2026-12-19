/** @module components/chess/model */
import { Chess, DEFAULT_POSITION, type Square } from "chess.js";
/** Player controlling the white or black pieces. */
export type ChessSide = "white" | "black";
/** Selects human versus random play or automatic play by both sides. */
export type ChessPlayMode = "user/random" | "random/random";
/** Encodes a chess piece by color and uppercase piece letter. */
export type ChessPiece = `${"w" | "b"}${"K" | "Q" | "R" | "B" | "N" | "P"}`;
/** Maps occupied squares to encoded pieces. */
export type ChessPosition = Partial<Record<Square, ChessPiece>>;
/** Piece choices for a pawn reaching its promotion rank. */
export type ChessPromotion = "q" | "r" | "b" | "n";
export { DEFAULT_POSITION };
/** Encoded empty board with the starting side to move. */
export declare const EMPTY_FEN = "8/8/8/8/8/8/8/8 w - - 0 1";
/** Checks whether the supplied string is a valid square identifier. */
export declare function isSquare(value: string): value is Square;
/** Converts a placement or piece map to full FEN, preserving all supplied FEN fields. */
export declare function normalizePosition(value: string | ChessPosition): string;
/** Validates atomically; the empty board is an explicit non-playable diagram. */
export declare function createPosition(value: string | ChessPosition): Chess;
