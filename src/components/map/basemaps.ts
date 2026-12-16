/** @module components/map/basemaps */
import { type MapRegion, parseRegions } from "./regions.js";

// Keep the shapes out of the default Leaflet bundle. Vite emits a separate
// lazy module for each region, also when the library is served from a subpath.
const maps = {
	world: () => import("./basemaps/world.geojson?raw"),
	europe: () => import("./basemaps/europe.geojson?raw"),
	africa: () => import("./basemaps/africa.geojson?raw"),
	america: () => import("./basemaps/america.geojson?raw"),
	asia: () => import("./basemaps/asia.geojson?raw"),
	oceania: () => import("./basemaps/oceania.geojson?raw"),
	"middle-east": () => import("./basemaps/middle-east.geojson?raw"),
};
type Region = keyof typeof maps;
/** Tile provider, plain canvas or embedded regional outline map. */
export type MapBasemap = "osm" | "silent" | Region;
const aliases: Record<string, Region> = {
	monde: "world",
	afrique: "africa",
	amerique: "america",
	asie: "asia",
	oceanie: "oceania",
	"moyen-orient": "middle-east",
	americas: "america",
};

/** Resolve English names and their French equivalents. */
export function resolveBasemap(value: string | null): MapBasemap {
	const name =
		value
			?.trim()
			.toLowerCase()
			.normalize("NFD")
			.replace(/\p{M}/gu, "")
			.replace(/[ _]+/g, "-") ?? "";
	if (name === "silent") return name;
	if (Object.hasOwn(maps, name)) return name as Region;
	return Object.hasOwn(aliases, name) ? (aliases[name] ?? "osm") : "osm";
}

/** Place islands across the date line in the same Leaflet world as the mainland. */
export function regionalLongitude(map: MapBasemap, lon: number): number {
	if (map === "america" && lon > 75) return lon - 360;
	if ((map === "oceania" && lon < -10) || (map === "asia" && lon < -75))
		return lon + 360;
	return lon;
}

/** Parse a fresh copy for each map so that shifting islands never mutates shared data. */
export async function loadBasemap(
	name: Region,
	locale?: string,
): Promise<MapRegion[]> {
	const { default: text } = await maps[name]();
	const regions = parseRegions(text);
	let names: Intl.DisplayNames;
	try {
		names = new Intl.DisplayNames(locale, { type: "region" });
	} catch {
		names = new Intl.DisplayNames(undefined, { type: "region" });
	}
	for (const region of regions) {
		if (/^[A-Z]{2}$/.test(region.id))
			region.name = names.of(region.id) ?? region.id;
	}
	if (name === "world") return regions;
	for (const region of regions)
		for (const polygon of region.polygons)
			for (const ring of polygon)
				for (const point of ring) point[1] = regionalLongitude(name, point[1]);
	return regions;
}
