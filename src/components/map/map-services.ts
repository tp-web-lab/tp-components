/** @module components/map/map-services */
import { type MapPoint, validPoint } from "./drawings.js";
import type { MapLocation } from "./gpx.js";

/** Transport profiles and the corresponding OSRM backend names. */
export const profiles = {
	driving: "car",
	cycling: "bike",
	walking: "foot",
} as const;
export type RoutingProfile = keyof typeof profiles;
export const photonUrl = "https://photon.komoot.io/api/";
export const osrmUrl =
	"https://routing.openstreetmap.de/routed-{profile}/route/v1/driving";

/** OSRM route in Leaflet coordinate order. */
export interface MapRoute {
	/** Total routed distance in metres. */
	distance: number;
	/** Estimated travel time in seconds. */
	duration: number;
	/** Complete route geometry, in latitude and longitude order. */
	points: MapPoint[];
}

function coordinates(value: unknown): MapPoint | null {
	if (!Array.isArray(value) || !validPoint(value[1], value[0])) return null;
	return [value[1], value[0]];
}

// Share the public server budget across maps in this document, including aborted requests.
const nextRequest = new Map<string, number>();
async function request(url: URL, signal: AbortSignal) {
	if (url.protocol !== "https:" && url.protocol !== "http:")
		throw new Error("Use an HTTP or HTTPS service URL.");
	if (["routing.openstreetmap.de", "photon.komoot.io"].includes(url.hostname)) {
		while (true) {
			signal.throwIfAborted();
			const wait = (nextRequest.get(url.hostname) ?? 0) - Date.now();
			if (wait <= 0) break;
			await new Promise((resolve) => setTimeout(resolve, wait));
		}
		nextRequest.set(url.hostname, Date.now() + 1050);
	}
	const response = await fetch(url, {
		signal,
		headers: { Accept: "application/json" },
	});
	if (response.status === 429)
		throw new Error("Service busy. Please try again later.");
	if (!response.ok && response.status !== 400)
		throw new Error(`Map service unavailable (HTTP ${response.status}).`);
	return response.json();
}

/** Resolve an explicit query with a Photon-compatible endpoint. */
export async function findAddresses(
	endpoint: string,
	query: string,
	signal: AbortSignal,
): Promise<MapLocation[]> {
	const url = new URL(endpoint, document.baseURI);
	url.searchParams.set("q", query);
	url.searchParams.set("limit", "5");
	const data = await request(url, signal);
	if (!Array.isArray(data?.features))
		throw new Error("Invalid address search response.");
	const matches: MapLocation[] = [];
	for (const feature of data.features) {
		const point = coordinates(feature?.geometry?.coordinates);
		const p = feature?.properties;
		if (!point || !p) continue;
		const fields = [
			p.name,
			[p.housenumber, p.street].filter(Boolean).join(" "),
			p.postcode,
			p.city,
			p.state,
			p.country,
		];
		const title = [
			...new Set(fields.filter((v) => typeof v === "string" && v.trim())),
		].join(", ");
		if (title) matches.push({ lat: point[0], lon: point[1], title });
		if (matches.length === 5) break;
	}
	return matches;
}

/** Calculate the requested itinerary with an OSRM Route service. */
export async function fetchRoute(
	endpoint: string,
	profile: RoutingProfile,
	stops: MapLocation[],
	signal: AbortSignal,
): Promise<MapRoute> {
	const url = new URL(
		endpoint.replaceAll("{profile}", profiles[profile]),
		document.baseURI,
	);
	url.pathname =
		url.pathname.replace(/\/$/, "") +
		"/" +
		stops.map((p) => `${p.lon},${p.lat}`).join(";");
	url.searchParams.set("overview", "full");
	url.searchParams.set("geometries", "geojson");
	const data = await request(url, signal);
	if (data?.code === "NoRoute" || data?.code === "NoSegment")
		throw new Error(
			"No route found. Move the stops closer to accessible roads or paths.",
		);
	const route = data?.routes?.[0];
	if (
		data?.code !== "Ok" ||
		!Number.isFinite(route?.distance) ||
		route.distance < 0 ||
		!Number.isFinite(route.duration) ||
		route.duration < 0 ||
		!Array.isArray(route.geometry?.coordinates) ||
		route.geometry.coordinates.length < 2
	)
		throw new Error("Invalid routing response.");
	const points: MapPoint[] = route.geometry.coordinates.map((raw: unknown) => {
		const point = coordinates(raw);
		if (!point) throw new Error("Invalid route coordinates.");
		return point;
	});
	return { distance: route.distance, duration: route.duration, points };
}

/** Export the computed line without serializing user-supplied addresses. */
export function routeGpx(route: MapRoute): string {
	return `<?xml version="1.0" encoding="UTF-8"?>
<gpx version="1.1" creator="tp-map" xmlns="http://www.topografix.com/GPX/1/1">
<trk><trkseg>
${route.points.map(([lat, lon]) => `<trkpt lat="${lat}" lon="${lon}"/>`).join("\n")}
</trkseg></trk></gpx>`;
}
