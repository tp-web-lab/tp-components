/**
 * @module components/suguru/puzzle
 */

/** Read Suguru solution rows and region outlines through cell centres. */
import { contains, type Point } from "../../utilities/grid-outline.js";

export { rowLabel } from "../../utilities/grid-outline.js";

interface Cell {
	digit: number;
	given: boolean;
	region: number;
}
/** Colour the region adjacency graph. Only a shared edge creates a neighbour. */
function regionColors(cells: Cell[][], sizes: number[]): string[] {
	const palette = ["success", "danger", "warning", "info"];
	const neighbours = sizes.map(() => new Set<number>());
	for (const [r, row] of cells.entries()) {
		for (const [c, { region }] of row.entries()) {
			for (const other of [row[c - 1], cells[r - 1]?.[c]]) {
				if (other && other.region !== region) {
					neighbours[region]?.add(other.region);
					neighbours[other.region]?.add(region);
				}
			}
		}
	}
	// Try the palette in rotation. Backtrack if all four choices are blocked.
	const colors: string[] = [];
	const attempts = sizes.map(() => 0);
	let region = 0;
	while (region < sizes.length) {
		const attempt = attempts[region] ?? 0;
		if (attempt === palette.length) {
			attempts[region] = 0;
			region--;
			if (region < 0) throw Error("Cannot colour the region map.");
			colors.length = region;
			continue;
		}
		attempts[region] = attempt + 1;
		const color = palette[(region + attempt) % palette.length];
		if (
			color &&
			!Array.from(neighbours[region] ?? []).some(
				(other) => colors[other] === color,
			)
		) {
			colors.push(color);
			region++;
		}
	}
	return colors;
}

/** Reads Suguru clue rows and region outlines into a playable grid. */
export function parsePuzzle(rows: string[], outlines: string[]) {
	if (!rows.length || !outlines.length)
		throw Error(
			"Provide two ordered lists: solution rows and region outlines.",
		);
	const cells: Cell[][] = rows.map((line) => {
		if (!/^(?:[1-5]!?)+$/.test(line))
			throw Error("Use solution digits 1–5 and mark clues with !.");
		return Array.from(line.matchAll(/([1-5])(!?)/g), (m) => ({
			digit: Number(m[1]),
			given: !!m[2],
			region: -1,
		}));
	});
	const width = cells[0]?.length ?? 0;
	if (cells.some((row) => row.length !== width))
		throw Error("All rows must have the same width.");
	const sizes = outlines.map((outline, region) => {
		if (!/^(?:[a-z]+[1-9]\d*)+$/.test(outline))
			throw Error("Invalid region coordinates.");
		const vertices = Array.from(
			outline.matchAll(/([a-z]+)(\d+)/g),
			([, label = "", n]) => {
				let row = 0;
				for (const ch of label) row = row * 26 + ch.charCodeAt(0) - 96;
				const col = Number(n) - 1;
				if (row > cells.length || col >= width)
					throw Error("Region coordinate outside the grid.");
				return { row: row - 1, col };
			},
		);
		const members: Point[] = [];
		const digits = new Set<number>();
		for (const [r, row] of cells.entries())
			for (const [c, cell] of row.entries()) {
				if (!contains(vertices, r, c)) continue;
				if (cell.region !== -1) throw Error("Region outlines overlap.");
				cell.region = region;
				members.push({ row: r, col: c });
				digits.add(cell.digit);
			}
		const first = members[0];
		if (!first || members.length > 5)
			throw Error("Regions may contain at most five cells.");
		const connected = new Set([first]);
		for (const point of connected)
			for (const next of members)
				if (
					Math.abs(point.row - next.row) + Math.abs(point.col - next.col) ===
					1
				)
					connected.add(next);
		if (connected.size !== members.length)
			throw Error("A region must be connected by edges.");

		if (digits.size !== members.length || Math.max(...digits) > members.length)
			throw Error("Each region must contain the digits 1 through its size.");
		return members.length;
	});
	for (const [r, row] of cells.entries())
		for (const [c, cell] of row.entries()) {
			if (cell.region < 0) throw Error("Every cell must belong to a region.");
			for (const [dr, dc] of [
				[0, -1],
				[-1, -1],
				[-1, 0],
				[-1, 1],
			] as const)
				if (cells[r + dr]?.[c + dc]?.digit === cell.digit)
					throw Error("Touching cells cannot have equal solution digits.");
		}
	return { cells, sizes, width, colors: regionColors(cells, sizes) };
}
