export type BinaryMove = [string, number, number, number, string];
const descriptions: Record<string, string> = {
	balance: "Digit quota reached",
	pair: "Adjacent pair",
	gap: "Gap between equal digits",
	search: "Prolog search",
};

export function describeBinaryMove([
	rule,
	row,
	col,
	digit,
]: BinaryMove): string {
	return `${descriptions[rule]}. Place ${digit} at row ${row}, column ${col}.`;
}
