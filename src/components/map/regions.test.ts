import { expect, it } from "vitest";
import { parseRegions } from "./regions.js";

const ring = [
	[1, 2],
	[3, 4],
	[5, 6],
	[1, 2],
];
function collection(...coordinates: unknown[]) {
	return JSON.stringify({
		type: "FeatureCollection",
		features: coordinates.map((value) => ({
			type: "Feature",
			id: "A",
			geometry: { type: "MultiPolygon", coordinates: value },
		})),
	});
}
it("keeps all islands and holes in one selection, converting longitude first to latitude first", () => {
	const region = parseRegions(collection([[ring, ring], [ring]]))[0];
	expect(region?.id).toBe("A");
	expect(region?.polygons.map((p) => p.length)).toEqual([2, 1]);
	expect(region?.polygons[0]?.[0]?.[0]).toEqual([2, 1]);
});
it("rejects malformed, unclosed or duplicate regions", () => {
	expect(() => parseRegions(collection([[ring]], [[ring]]))).toThrow(/unique/);
	expect(() => parseRegions(collection([[[...ring, [0, 0]]]]))).toThrow(
		/Unclosed/,
	);
	expect(() => parseRegions(collection([[[...ring, [0, 91]]]]))).toThrow(
		/position/,
	);
	expect(() => parseRegions("{}")).toThrow(/FeatureCollection/);
});

it("loads each regional basemap with selectable country IDs and compact longitude bounds", async () => {
	const { loadBasemap, resolveBasemap } = await import("./basemaps.js");
	expect(
		[
			"Europe",
			"Afrique",
			"Amérique",
			"Asie",
			"Océanie",
			"Moyen-Orient",
			"Monde",
			"unknown",
		].map(resolveBasemap),
	).toEqual([
		"europe",
		"africa",
		"america",
		"asia",
		"oceania",
		"middle-east",
		"world",
		"osm",
	]);
	for (const [name, ids] of [
		["world", ["FR", "BR", "CA", "EG", "JP", "RU", "AU", "FJ", "AQ"]],
		["europe", ["FR", "FI", "CY"]],
		["america", ["CA", "US", "MX", "BR", "AR", "GF"]],
		["africa", ["EG", "ZA", "SC", "MU"]],
		["asia", ["JP", "RU", "CN", "IN"]],
		["oceania", ["AU", "NZ", "FJ", "WS"]],
		["middle-east", ["EG", "TR", "IL", "PS", "IR", "YE"]],
	] as const) {
		const regions = await loadBasemap(name);
		expect(regions.map((r) => r.id)).toEqual(expect.arrayContaining([...ids]));
		let west = Infinity,
			east = -Infinity;
		for (const region of regions)
			for (const polygon of region.polygons)
				for (const ring of polygon)
					for (const [, lon] of ring) {
						west = Math.min(west, lon);
						east = Math.max(east, lon);
					}
		if (name === "world") {
			expect([west, east]).toEqual([-180, 180]);
			expect(regions).toHaveLength(238);
		} else expect(east - west, name).toBeLessThan(180);
	}
});
