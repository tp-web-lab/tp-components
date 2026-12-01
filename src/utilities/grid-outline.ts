export interface Point {
	row: number;
	col: number;
}
export function rowLabel(row: number): string {
	let label = "";
	for (let n = row + 1; n > 0; n = Math.floor((n - 1) / 26))
		label = String.fromCharCode(97 + ((n - 1) % 26)) + label;
	return label;
}

export function contains(vertices: Point[], row: number, col: number): boolean {
	let inside = false;
	let a = vertices[vertices.length - 1];
	if (!a) return false;
	for (const b of vertices) {
		const cross =
			(col - a.col) * (b.row - a.row) - (row - a.row) * (b.col - a.col);
		if (
			cross === 0 &&
			row >= Math.min(a.row, b.row) &&
			row <= Math.max(a.row, b.row) &&
			col >= Math.min(a.col, b.col) &&
			col <= Math.max(a.col, b.col)
		)
			return true;
		if (
			a.row > row !== b.row > row &&
			col < a.col + ((row - a.row) * (b.col - a.col)) / (b.row - a.row)
		)
			inside = !inside;
		a = b;
	}
	return inside;
}
