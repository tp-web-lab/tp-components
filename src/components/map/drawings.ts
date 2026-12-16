/** @module components/map/drawings */
import type { LayerGroup, Path } from "leaflet";
import { type MapBasemap, regionalLongitude } from "./basemaps.js";
import { geographicDistance } from "./gpx.js";

/** Latitude and longitude in decimal degrees, in Leaflet order. */
export type MapPoint = [number, number];

/** Geometry, measurement or plain-text annotation placed on the map. */
export type MapDrawingKind =
	| "point"
	| "line"
	| "polygon"
	| "circle"
	| "distance"
	| "length"
	| "area"
	| "bearing"
	| "coordinates"
	| "text";
/** Interaction modes available on the map. */
export type MapTool = MapDrawingKind | "marker" | "pan" | "edit" | "erase";
/** A user-created overlay, independent of authored map data. */
export interface MapDrawing {
	kind: MapDrawingKind;
	points: MapPoint[];
	text?: string;
}

const radians = Math.PI / 180;
const radius = 6371;

/** Spherical area in square kilometres for a simple ring, using the smaller enclosed region. */
export function geographicArea(points: MapPoint[]): number {
	let sum = 0;
	let previous = points.at(-1);
	if (!previous || points.length < 3) return 0;
	for (const point of points) {
		const delta = (((point[1] - previous[1] + 540) % 360) - 180) * radians;
		sum +=
			delta *
			(2 + Math.sin(previous[0] * radians) + Math.sin(point[0] * radians));
		previous = point;
	}
	const area = Math.abs(sum / 2) % (4 * Math.PI);
	return Math.min(area, 4 * Math.PI - area) * radius ** 2;
}

/** Initial great-circle bearing, clockwise from geographic north. */
export function geographicBearing(a: MapPoint, b: MapPoint): number {
	const d = (b[1] - a[1]) * radians;
	const x =
		Math.cos(a[0] * radians) * Math.sin(b[0] * radians) -
		Math.sin(a[0] * radians) * Math.cos(b[0] * radians) * Math.cos(d);
	const y = Math.sin(d) * Math.cos(b[0] * radians);
	return (Math.atan2(y, x) / radians + 360) % 360;
}

/** Number of points needed before a drawing can be committed. */
export function minimumPoints(kind: MapDrawingKind): number {
	switch (kind) {
		case "point":
		case "text":
		case "coordinates":
			return 1;
		case "area":
		case "polygon":
			return 3;
		default:
			return 2;
	}
}

/** Whether the user chooses the last vertex explicitly. */
export function needsFinish(kind: MapDrawingKind): boolean {
	return (
		kind === "length" ||
		kind === "line" ||
		kind === "area" ||
		kind === "polygon"
	);
}

/** Returns the label displayed beside a drawing, or an empty string for unlabelled shapes. */
export function drawingLabel({ kind, points, text }: MapDrawing): string {
	const [first, second] = points;
	if (!first || points.length < minimumPoints(kind)) return "";
	const format = (n: number, digits = 2) =>
		n.toLocaleString(undefined, { maximumFractionDigits: digits });
	switch (kind) {
		case "coordinates":
			return `${format(first[0], 5)}°, ${format(first[1], 5)}°`;
		case "text":
			return text ?? "";
		case "bearing":
			return second ? `${format(geographicBearing(first, second), 1)}°` : "";
		case "area": {
			const area = geographicArea(points);
			return area < 1 ? `${format(area * 1e6)} m²` : `${format(area)} km²`;
		}
		case "length":
		case "distance":
		case "circle": {
			let length = 0;
			let previous = first;
			for (const p of points) {
				length += geographicDistance(previous, p);
				previous = p;
			}
			const value =
				length < 1 ? `${format(length * 1000)} m` : `${format(length)} km`;
			return kind === "circle" ? `r = ${value}` : value;
		}
		default:
			return "";
	}
}

/** Draws an overlay into the dedicated group, keeping the base map and GPX layers intact. */
export function renderDrawing(
	L: typeof import("leaflet"),
	group: LayerGroup,
	basemap: MapBasemap,
	drawing: MapDrawing,
	mode: MapTool,
	draft: boolean,
	remove: () => void,
	move: (index: number, point: MapPoint) => void,
): void {
	const { kind } = drawing;
	const points = drawing.points.map(
		([lat, lon]): MapPoint => [lat, regionalLongitude(basemap, lon)],
	);
	const [first, second] = points;
	if (!first) return;
	const erase = !draft && mode === "erase";
	const options = {
		color: "var(--tp-map-drawing-color, #a02b70)",
		weight: 3,
		fillOpacity: 0.19,
		interactive: erase,
		bubblingMouseEvents: false,
		className: "tp-map-shape",
		dashArray: draft ? "5 5" : undefined,
	};
	let shape: Path;
	if (!second)
		shape = L.circleMarker(first, { ...options, radius: 5, fillOpacity: 1 });
	else if (kind === "circle")
		shape = L.circle(first, {
			...options,
			radius: geographicDistance(first, second) * 1000,
		});
	else if ((kind === "area" || kind === "polygon") && points.length >= 3)
		shape = L.polygon(points, options);
	else shape = L.polyline(points, options);
	shape.addTo(group);
	if (erase) shape.on("click", remove);
	const label = drawingLabel(drawing);
	if (label) {
		const span = document.createElement("span");
		span.textContent = label;
		const tooltip = L.tooltip({
			permanent: true,
			direction: "top",
			offset: [0, -7],
			className:
				kind === "text" ? "tp-map-label tp-map-annotation" : "tp-map-label",
			interactive: erase,
		})
			.setLatLng(points.at(-1) ?? first)
			.setContent(span)
			.addTo(group);
		if (erase) tooltip.on("click", remove);
	}
	for (const [index, point] of points.entries()) {
		if (draft)
			L.circleMarker(point, { ...options, radius: 4, fillOpacity: 1 }).addTo(
				group,
			);
		else if (mode === "edit") {
			const handle = L.marker(point, {
				icon: L.divIcon({ className: "tp-map-handle", iconSize: [14, 14] }),
				draggable: true,
				title: "Drag vertex",
			}).addTo(group);
			handle.on("dragend", () => {
				const { lat, lng } = handle.getLatLng().wrap();
				move(index, [lat, lng]);
			});
		}
	}
}

/** Whether the supplied location falls within geographic bounds. */
export function validPoint(lat: number, lon: number): boolean {
	return (
		Number.isFinite(lat) &&
		Number.isFinite(lon) &&
		Math.abs(lat) <= 90 &&
		Math.abs(lon) <= 180
	);
}
