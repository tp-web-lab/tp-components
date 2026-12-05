/**
 * @module components/binary/binary-playback
 */

/** Solver step containing the rule, one-based row and column, digit, and axis used by the solver. */
export type BinaryMove = [string, number, number, number, string];
const descriptions: Record<string, string> = {
	balance: "Digit quota reached",
	pair: "Adjacent pair",
	gap: "Gap between equal digits",
	search: "Prolog search",
};

/** Formats a solver step as an instruction identifying the rule, digit and cell. */
export function describeBinaryMove([
	rule,
	row,
	col,
	digit,
]: BinaryMove): string {
	return `${descriptions[rule]}. Place ${digit} at row ${row}, column ${col}.`;
}
