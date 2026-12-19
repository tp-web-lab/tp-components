/**
 * @module components/binary/binary-playback
 */
/** Solver step containing the rule, one-based row and column, digit, and axis used by the solver. */
export type BinaryMove = [string, number, number, number, string];
/** Formats a solver step as an instruction identifying the rule, digit and cell. */
export declare function describeBinaryMove([rule, row, col, digit,]: BinaryMove): string;
