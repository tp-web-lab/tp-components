import { afterEach, beforeEach, expect, it, vi } from "vitest";
import "./map.js";
import { parseGpx } from "./gpx.js";
import { fetchRoute, osrmUrl, routeGpx } from "./map-services.js";

const fetcher = vi.fn<typeof fetch>();
const hit = {
	properties: { name: "Brest", country: "France" },
	geometry: { type: "Point", coordinates: [-4.48, 48.39] },
};
const destination = { lat: 48.11, lon: -1.67, title: "Rennes" };
const start = { lat: 48.39, lon: -4.48, title: "Brest" };
const ok = () =>
	Response.json({
		code: "Ok",
		routes: [
			{
				duration: 9000,
				distance: 246000,
				geometry: {
					type: "LineString",
					coordinates: [
						[-4.48, 48.39],
						[-3, 48],
						[-1.67, 48.11],
					],
				},
			},
		],
	});
beforeEach(() => {
	vi.stubGlobal("fetch", fetcher);
	vi.spyOn(Element.prototype, "clientWidth", "get").mockReturnValue(640);
	vi.spyOn(Element.prototype, "clientHeight", "get").mockReturnValue(360);
});
afterEach(() => {
	document.body.replaceChildren();
	fetcher.mockReset();
	vi.unstubAllGlobals();
	vi.restoreAllMocks();
});
async function mount(toolbar = "search routing") {
	const map = document.createElement("tp-map");
	map.basemap = "silent";
	map.geocoder = "https://test.example/api";
	map.router = "https://test.example/{profile}/route/v1/driving";
	map.toolbar = toolbar;
	document.body.append(map);
	await vi.waitFor(() =>
		expect(map.querySelector(".leaflet-container")).toBeTruthy(),
	);
	return map;
}
it("sends no network requests before explicit submission and safely displays Photon results", async () => {
	const map = await mount();
	map.querySelector<HTMLElement>('[data-action="search"]')?.click();
	const field = map.querySelector("tp-textfield");
	if (!field) throw new Error("Missing query field");
	field.value = "rue & port";
	field.dispatchEvent(new Event("input", { bubbles: true }));
	expect(fetcher).not.toHaveBeenCalled();
	fetcher.mockResolvedValueOnce(
		Response.json({
			features: [
				hit,
				{ ...hit, properties: { name: "<img>" } },
				{ geometry: { coordinates: [2, 190] } },
			],
		}),
	);
	field.dispatchEvent(
		new KeyboardEvent("keydown", { key: "Enter", bubbles: true }),
	);
	await vi.waitFor(() =>
		expect(map.querySelectorAll("[data-matches] tp-button")).toHaveLength(2),
	);
	expect(
		new URL(String(fetcher.mock.calls[0]?.[0])).searchParams.get("q"),
	).toBe("rue & port");
	expect(map.querySelector("[data-matches] img")).toBeNull();
	map.querySelector<HTMLElement>("[data-matches] tp-button")?.click();
	expect(map.querySelector(".leaflet-popup-content")?.textContent).toBe(
		"Brest, France",
	);
	expect(map.waypoints).toEqual([]);
	map.clearSearch();
	expect(map.querySelector(".tp-map-dot")).toBeNull();
});
it("routes map picks and addresses in travel order and exports the geometry", async () => {
	const map = await mount("");
	map.querySelector<HTMLElement>('[data-action="routing"]')?.click();
	expect(
		map.querySelector("[data-action=calculate]")?.hasAttribute("disabled"),
	).toBe(true);
	fetcher.mockResolvedValueOnce(Response.json({ features: [hit] }));
	await map.searchAddress("Brest");
	map.selectAddress(0);
	map
		.querySelector(".tp-map-viewport")
		?.dispatchEvent(
			new MouseEvent("click", { clientX: 110, clientY: 120, bubbles: true }),
		);
	expect(map.waypoints).toHaveLength(2);
	map.moveWaypoint(1, 48.11, -1.67);
	expect(
		map.querySelector(".tp-map-controls tp-radio-list[select]"),
	).toBeTruthy();
	map
		.querySelector(".tp-map-planner")
		?.querySelector("tp-radio-list")
		?.selectChoice(3);
	expect(map.basemap).toBe("silent");
	expect(map.routing).toBe("walking");
	fetcher.mockResolvedValueOnce(ok());
	map.querySelector<HTMLElement>("[data-action=calculate]")?.click();
	await vi.waitFor(() => expect(map.route?.distance).toBe(246000));
	expect(String(fetcher.mock.calls[1]?.[0])).toContain(
		"/foot/route/v1/driving/-4.48,48.39;-1.67,48.11?overview=full&geometries=geojson",
	);
	expect(map.querySelector("[data-route-message]")?.textContent).toContain(
		"246 km · 2 h 30 min",
	);
	expect(map.querySelectorAll(".tp-map-stop")).toHaveLength(2);
	const route = map.route;
	if (!route) throw new Error("Missing route");
	expect(parseGpx(routeGpx(route)).segments).toEqual([route.points]);
	map.reverseRoute();
	expect(map.route).toBeNull();
	expect(map.waypoints[0]?.lat).toBe(48.11);
	map.clearRoute();
	expect(map.querySelector(".tp-map-stop")).toBeNull();
});
it("keeps the itinerary separate from user drawings and invalidates obsolete requests", async () => {
	const map = await mount("");
	map.selectTool("point");
	map.addDrawingPoint(45, 0);
	map.toggleRouting();
	const list = document.createElement("dl");
	list.innerHTML =
		"<dt>Brest</dt><dd>48.39,-4.48</dd><dt>Rennes</dt><dd>48.11,-1.67</dd>";
	map.append(list);
	map.useMapWaypoints();
	expect(map.waypoints).toEqual([start, destination]);
	map.addWaypoint(48, 1);
	map.reorderWaypoint(2, 1);
	expect(map.waypoints[1]?.lon).toBe(1);
	map.removeWaypoint(1);
	fetcher.mockResolvedValueOnce(ok());
	const first = map.calculateRoute();
	map.routing = "cycling";
	expect(fetcher.mock.calls[0]?.[1]?.signal?.aborted).toBe(true);

	expect(await first).toBeNull();
	expect(map.route).toBeNull();
	fetcher.mockResolvedValueOnce(
		Response.json({ code: "NoRoute" }, { status: 400 }),
	);
	await map.calculateRoute();
	expect(map.querySelector("[data-route-message]")?.textContent).toContain(
		"No route found",
	);
	map.selectTool("area");
	expect(map.querySelector(".tp-map-planner")).toBeNull();
	expect(map.drawings).toHaveLength(1);
});
it("ignores stale searches, reports errors and aborts on removal", async () => {
	const map = await mount("search");
	map.toggleSearch();

	fetcher
		.mockResolvedValueOnce(Response.json({ features: [hit] }))
		.mockResolvedValueOnce(Response.json({ features: [] }));
	const stale = map.searchAddress("Paris");
	await map.searchAddress("xxx");

	expect(await stale).toEqual([]);
	expect(map.querySelector("[data-search-message]")?.textContent).toContain(
		"No matching",
	);
	fetcher.mockResolvedValueOnce(new Response("", { status: 429 }));
	await map.searchAddress("Rome");
	expect(map.querySelector("[data-search-message]")?.textContent).toContain(
		"busy",
	);
	fetcher.mockResolvedValueOnce(Response.json({ features: [hit] }));
	const last = map.searchAddress("Brest");
	map.remove();
	expect(await last).toEqual([]);
});
it("targets the bike backend and rejects invalid geometry", async () => {
	fetcher.mockResolvedValueOnce(
		Response.json({
			code: "Ok",
			routes: [
				{
					distance: 2,
					duration: 1,
					geometry: {
						coordinates: [
							[1, 2],
							[5, 91],
						],
					},
				},
			],
		}),
	);
	await expect(
		fetchRoute(
			osrmUrl,
			"cycling",
			[start, destination],
			new AbortController().signal,
		),
	).rejects.toThrow("Invalid route coordinates");
	expect(String(fetcher.mock.calls[0]?.[0])).toContain("/routed-bike/");
});
