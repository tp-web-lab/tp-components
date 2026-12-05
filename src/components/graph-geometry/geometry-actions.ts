/**
 * @module components/graph-geometry/geometry-actions
 */

import { registerTpIconLibrary } from "../icon/icon-registry.js";

/** Maps geometry tool names to their keyboard shortcuts. */
export const GEOMETRY_SHORTCUTS: Record<string, string> = {
	move: "v",
	pan: "h",
	point: "p",
	on: "Shift+p",
	segment: "s",
	line: "l",
	fixedSegment: "Shift+s",
	ray: "r",
	vector: "w",
	sector: "e",
	comment: "t",
	length: "d",
	area: "a",
	angle: "Shift+a",
	circle: "c",
	through: "Shift+c",
	arc: "b",
	intersection: "i",
	midpoint: "m",
	perpendicular: "Shift+l",
	parallel: "j",
	perpendicularBisector: "Shift+m",
	bisector: "Shift+b",
	tangent: "Shift+t",
	polygon: "n",
	regularPolygon: "Shift+n",
	axialSymmetry: "x",
	centralSymmetry: "Shift+x",
	homothety: "k",
	rotation: "Shift+r",
	translation: "Shift+w",
};

const paths: Record<string, string> = {
	move: '<path d="m5 3 14 10-7 1-3 7z"/>',
	pan: '<path d="M12 2v20M2 12h20m-13-7 3-3 3 3M9 19l3 3 3-3M5 9l-3 3 3 3m14-6 3 3-3 3"/>',
	point: '<circle cx="9" cy="15" r="2"/><path d="m13 10 3-7 3 7m-5-2h4"/>',
	on: '<path d="M2 19 22 5"/><circle cx="12" cy="12" r="3" fill="var(--tp-background-color,white)"/>',
	segment:
		'<path d="m5 18 14-12"/><circle cx="5" cy="18" r="2"/><circle cx="19" cy="6" r="2"/>',
	line: '<path d="M2 21 22 3"/><circle cx="7" cy="16.5" r="1.5"/><circle cx="17" cy="7.5" r="1.5"/>',
	fixedSegment: '<path d="M4 15h16M4 12v6m16-6v6M9 5h6m-3-2v7"/>',
	ray: '<path d="M5 18 22 3"/><circle cx="5" cy="18" r="2"/><circle cx="15" cy="9" r="1.5"/>',
	vector: '<path d="m4 20 16-16m-7 0h7v7"/><circle cx="4" cy="20" r="1.5"/>',
	sector:
		'<path d="M4 20V4a16 16 0 0 1 16 16Z" fill="currentColor" fill-opacity=".15"/>',
	comment: '<path d="M3 4h18v12H9l-5 4v-4H3zM7 8h10M7 12h7"/>',
	length: '<path d="m3 17 14-14 4 4L7 21zM7 13l2 2m2-6 2 2m2-6 2 2"/>',
	area: '<path d="M4 4h16v16H4zM4 10l6-6m-6 12L16 4M6 20 20 6m-8 14 8-8m-2 8 2-2"/>',
	angle: '<path d="M3 20h18M3 20 15 3M11 20a8 8 0 0 0-3-6"/>',
	circle: '<circle cx="12" cy="12" r="9"/><path d="M12 12h9m-11 0h4m-2-2v4"/>',
	through:
		'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="1.5"/><circle cx="19.2" cy="6.6" r="2" fill="var(--tp-background-color,white)"/>',
	arc: '<path d="M3 18A10 10 0 0 1 20 5"/><circle cx="3" cy="18" r="1.5"/><circle cx="20" cy="5" r="1.5"/>',
	intersection:
		'<path d="M3 3 21 21M3 21 21 3"/><circle cx="12" cy="12" r="3" fill="var(--tp-background-color,white)"/>',
	midpoint:
		'<path d="M3 12h18"/><circle cx="3" cy="12" r="1.5"/><circle cx="21" cy="12" r="1.5"/><circle cx="12" cy="12" r="3"/>',
	perpendicular: '<path d="M2 18h20M10 3v18m0-7h4v4"/>',
	parallel: '<path d="M3 9h18M3 17h9m4 0h5"/><circle cx="14" cy="17" r="2"/>',
	perpendicularBisector: '<path d="M2 15h20M12 2v20m0-11h4v4M6 13v4m12-4v4"/>',
	bisector: '<path d="M3 20h19M3 20 12 2m-9 18L20 9"/>',
	tangent:
		'<circle cx="9" cy="13" r="7"/><path d="M3 5h19M20 5 14 22"/><circle cx="20" cy="5" r="1.5"/>',
	polygon:
		'<path d="m3 16 3-12 8 4 7-2-3 15z"/><circle cx="6" cy="4" r="1.5"/>',
	regularPolygon: '<path d="m12 2 10 7-4 12H6L2 9z"/>',
	axialSymmetry: '<path d="M12 2v20M3 17V7l6 10zm18 0V7l-6 10z"/>',
	centralSymmetry:
		'<path d="M3 3h6v6zm18 18h-6v-6zM6 6l12 12"/><circle cx="12" cy="12" r="2"/>',
	homothety: '<path d="M2 22 7 3l15 14zM4 15l2-8 6 6z"/>',
	rotation:
		'<path d="M4 10a8 8 0 1 1 2 8M4 3v7h7"/><circle cx="12" cy="12" r="1.5"/>',
	translation: '<path d="M2 15V8l6 7zm12 5v-7l6 7zM7 5h14m-4-4 4 4-4 4"/>',
	undo: '<path d="M8 4 3 9l5 5M3 9h11a6 6 0 0 1 0 12"/>',
	redo: '<path d="m16 4 5 5-5 5m5-5H10a6 6 0 0 0 0 12"/>',
	out: '<path d="M4 12h16"/>',
	in: '<path d="M4 12h16M12 4v16"/>',
	fit: '<path d="M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6"/><rect x="8" y="8" width="8" height="8"/>',
	grid: '<path d="M3 3h18v18H3zM9 3v18M15 3v18M3 9h18M3 15h18"/>',
	palette:
		'<path d="M8 5h13M8 12h13M8 19h13"/><circle cx="3" cy="5" r="1"/><circle cx="3" cy="12" r="1"/><circle cx="3" cy="19" r="1"/>',
	zoom: '<path d="M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6M3 3l6 6m6 6 6 6M3 21l6-6m6-6 6-6"/>',
	close: '<path d="m5 5 14 14M5 19 19 5"/>',
};
registerTpIconLibrary(
	"geometry",
	Object.fromEntries(
		Object.entries(paths).map(([name, body]) => [
			name,
			`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`,
		]),
	),
);
