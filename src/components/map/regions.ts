/** @module components/map/regions */
import type { LatLngTuple } from "leaflet";

/** A polygon or group of polygons sharing one selection state. */
export interface MapRegion {
	id: string;
	name?: string;
	polygons: LatLngTuple[][][];
}

/** Reads geographic GeoJSON coordinates, preserving holes and disjoint islands. */
export function parseRegions(text: string): MapRegion[] {
	const data = JSON.parse(text);
	if (
		data?.type !== "FeatureCollection" ||
		!Array.isArray(data.features) ||
		!data.features.length
	)
		throw new Error("Expected a GeoJSON FeatureCollection with polygons.");
	const ids = new Set<string>();
	return data.features.map(
		(
			feature: {
				type?: string;
				id?: unknown;
				properties?: { name?: unknown; NAME?: unknown };
				geometry?: { type?: string; coordinates?: unknown };
			},
			index: number,
		) => {
			const geometry = feature?.geometry;
			if (
				feature?.type !== "Feature" ||
				!geometry ||
				(geometry.type !== "Polygon" && geometry.type !== "MultiPolygon")
			)
				throw new Error("Expected a Polygon or MultiPolygon feature.");
			const id = String(feature.id ?? index);
			if (!id || ids.has(id))
				throw new Error("GeoJSON feature IDs must be unique and non-empty.");
			ids.add(id);
			const polygons =
				geometry.type === "Polygon"
					? [geometry.coordinates]
					: geometry.coordinates;
			if (!Array.isArray(polygons) || !polygons.length)
				throw new Error("Missing GeoJSON polygons.");
			const name = feature.properties?.name ?? feature.properties?.NAME;
			return {
				id,
				...(typeof name === "string" && name.trim()
					? { name: name.trim() }
					: {}),
				polygons: polygons.map((polygon: unknown) => {
					if (!Array.isArray(polygon) || !polygon.length)
						throw new Error("Missing GeoJSON rings.");
					return polygon.map((ring: unknown) => {
						if (!Array.isArray(ring) || ring.length < 4)
							throw new Error("Invalid GeoJSON ring.");
						const points = ring.map((point: unknown): LatLngTuple => {
							if (
								!Array.isArray(point) ||
								!Number.isFinite(point[0]) ||
								!Number.isFinite(point[1]) ||
								Math.abs(point[0]) > 180 ||
								Math.abs(point[1]) > 90
							)
								throw new Error("Invalid GeoJSON position.");
							return [point[1], point[0]];
						});
						if (
							points[0]?.[0] !== points.at(-1)?.[0] ||
							points[0]?.[1] !== points.at(-1)?.[1]
						)
							throw new Error("Unclosed GeoJSON ring.");
						return points;
					});
				}),
			};
		},
	);
}
