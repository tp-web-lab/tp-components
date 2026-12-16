import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { drawingLabel, geographicArea, geographicBearing } from "./drawings.js";
import "./map.js";

beforeEach(() => {
	vi.spyOn(Element.prototype, "clientWidth", "get").mockReturnValue(640);
	vi.spyOn(Element.prototype, "clientHeight", "get").mockReturnValue(360);
});
afterEach(() => {
	document.body.replaceChildren();
	vi.restoreAllMocks();
});
async function mount(toolbar: string | null = "") {
	const map = document.createElement("tp-map");
	map.basemap = "silent";
	map.toolbar = toolbar;
	document.body.append(map);
	await vi.waitFor(() =>
		expect(map.querySelector(".leaflet-container")).toBeTruthy(),
	);
	return map;
}
function click(map: HTMLElement, action: string) {
	const control = map.querySelector<HTMLElement>(`[data-action="${action}"]`);
	expect(control?.hasAttribute("disabled"), action).toBe(false);
	control?.click();
}
it("filters the toolbar and keeps vertical inline dividers between visible groups", async () => {
	const map = await mount(null);
	expect(map.querySelector("tp-toolbar, tp-fullscreen")).toBeNull();
	map.toolbar = "fullscreen";
	await vi.waitFor(() =>
		expect(map.querySelector("tp-toolbar tp-fullscreen")).toBeTruthy(),
	);
	expect(map.querySelector("[data-action]")).toBeNull();
	map.toolbar = "measure, annotations";
	await vi.waitFor(() =>
		expect(map.querySelector('[data-action="area"]')).toBeTruthy(),
	);
	expect(map.querySelector('[data-action="text"]')).toBeTruthy();
	expect(
		map.querySelector(
			'[data-action="polygon"],[data-action="undo"],[data-action="in"]',
		),
	).toBeNull();
	expect(
		map.querySelectorAll('tp-divider[orientation="vertical"][inline]').length,
	).toBeGreaterThan(1);
	expect(map.querySelector("tp-divider + tp-divider")).toBeNull();
	click(map, "area");
	map.toolbar = "navigation";
	await vi.waitFor(() => expect(map.tool).toBe("pan"));
	expect(
		map.querySelector('[data-action="area"],[data-action="basemap"]'),
	).toBeNull();
});
it("draws with Leaflet clicks and finishes and reverses the path with keyboard commands", async () => {
	const map = await mount();
	click(map, "length");
	const view = map.querySelector<HTMLElement>(".tp-map-viewport");
	for (const clientX of [30, 110, 220])
		view?.dispatchEvent(
			new MouseEvent("click", { bubbles: true, clientX, clientY: 100 }),
		);
	expect(map.drawings).toHaveLength(0);
	view?.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter" }));
	expect(map.drawings[0]?.points).toHaveLength(3);
	expect(
		map.querySelector(".tp-map-label:not(.tp-map-annotation)")?.textContent,
	).toMatch(/m$/);
	view?.dispatchEvent(
		new KeyboardEvent("keydown", { key: "z", ctrlKey: true }),
	);
	expect(map.drawings).toHaveLength(0);
	click(map, "redo");
	expect(map.drawings).toHaveLength(1);
	view?.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" }));
	expect(map.tool).toBe("pan");
});
it("keeps safe text, editable vertices and undoable erasure separate from authored data", async () => {
	const map = await mount();
	const changed = vi.fn();
	map.addEventListener("tp-map-drawings-change", changed);
	click(map, "text");
	const field = map.querySelector("tp-textfield");
	if (!field) throw new Error("Missing field");
	field.value = "<img> Brest";
	map.addDrawingPoint(48, -4);
	expect(
		map.querySelector(".tp-map-label.tp-map-annotation")?.textContent,
	).toBe("<img> Brest");
	expect(map.querySelector(".tp-map-label img")).toBeNull();
	click(map, "edit");
	expect(map.querySelector(".tp-map-handle")).toBeTruthy();
	map.moveDrawingPoint(0, 0, 49, -3);
	expect(map.drawings[0]?.points).toEqual([[49, -3]]);
	click(map, "undo");
	expect(map.drawings[0]?.points).toEqual([[48, -4]]);
	click(map, "erase");
	map
		.querySelector(".tp-map-shape")
		?.dispatchEvent(new MouseEvent("click", { bubbles: true }));
	expect(map.drawings).toHaveLength(0);
	expect(changed).toHaveBeenCalledTimes(4);
	click(map, "undo");
	click(map, "clear-drawings");
	expect(map.drawings).toHaveLength(0);
});
it("handles points, polygons, radius, distance and coordinates and cancels drafts", async () => {
	const map = await mount();
	for (const kind of [
		"point",
		"coordinates",
		"circle",
		"distance",
		"bearing",
		"polygon",
		"line",
		"area",
	] as const) {
		map.selectTool(kind);
		map.addDrawingPoint(0, 0);
		if (!["coordinates", "point"].includes(kind)) map.addDrawingPoint(0, 1);
		if (["polygon", "area", "line"].includes(kind)) {
			map.addDrawingPoint(1, 1);
			click(map, "finish");
		}
		expect(map.drawings.at(-1)?.kind).toBe(kind);
	}
	map.selectTool("polygon");
	map.addDrawingPoint(1, 1);
	map.undo();
	map.addDrawingPoint(90, 200);
	map.cancelDrawing();
	expect(map.drawings).toHaveLength(8);
});
it("measures on a sphere with short longitude differences across the date line", () => {
	expect(
		geographicArea([
			[0, 0],
			[0, 1],
			[1, 1],
			[1, 0],
		]),
	).toBeCloseTo(12363.68, 1);
	expect(
		geographicArea([
			[0, 179.5],
			[1, 179.5],
			[1, -179.5],
			[0, -179.5],
		]),
	).toBeCloseTo(12363.68, 1);
	expect(geographicBearing([0, 179], [0, -179])).toBeCloseTo(90);
	expect(geographicBearing([0, 0], [1, 0])).toBe(0);
	expect(
		drawingLabel({
			kind: "distance",
			points: [
				[0, 0],
				[0, 1],
			],
		}),
	).toMatch(/^111[.,]19 km$/);
});

it("creates, edits and routes a user pin through the map controls", async () => {
	const map = await mount();
	const L = await import("leaflet");
	const added = vi.spyOn(L.Marker.prototype, "onAdd");
	const changes = vi.fn();
	map.addEventListener("tp-map-markers-change", changes);
	click(map, "marker");
	const view = map.querySelector<HTMLElement>(".tp-map-viewport");
	view?.dispatchEvent(
		new MouseEvent("click", { bubbles: true, clientX: 320, clientY: 180 }),
	);
	const fields = map.querySelectorAll<HTMLElementTagNameMap["tp-textfield"]>(
		".tp-map-marker-editor tp-textfield",
	);
	expect(fields).toHaveLength(2);
	fields.item(0).value = "Port";
	fields.item(1).value = "<b>Break</b>";
	click(map, "save-marker");
	expect(map.tool).toBe("pan");
	const pin = added.mock.contexts.at(-1);
	if (!(pin instanceof L.Marker)) throw new Error("Missing Leaflet marker");
	expect(pin.dragging?.enabled()).toBe(true);
	pin.setLatLng([48, -4]).fire("dragend");
	expect(map.markers[0]).toMatchObject({ lat: 48, lon: -4 });
	expect(changes).toHaveBeenCalledTimes(2);
	expect(map.markers[0]).toMatchObject({
		title: "Port",
		description: "<b>Break</b>",
	});
	map
		.querySelector<HTMLElement>(".leaflet-marker-icon.tp-map-user-pin")
		?.click();
	expect(map.querySelector(".tp-map-marker-card")?.textContent).toContain(
		"<b>Break</b>",
	);
	expect(map.querySelector(".tp-map-marker-card b")).toBeNull();
	click(map, "edit-marker");
	const title = map
		.querySelector(".tp-map-marker-editor")
		?.querySelector("tp-textfield");
	if (title) title.value = "Pier";
	click(map, "save-marker");
	expect(map.markers[0]?.description).toBe("<b>Break</b>");
	map.openUserMarker(0);
	click(map, "route-marker");
	expect(map.waypoints).toEqual([
		{ lat: map.markers[0]?.lat, lon: map.markers[0]?.lon, title: "Pier" },
	]);
	expect(map.querySelector(".tp-map-planner")).toBeTruthy();
	map.openUserMarker(0);
	click(map, "delete-marker");
	expect(map.markers).toHaveLength(0);
	click(map, "undo");
	expect(map.markers[0]?.title).toBe("Pier");
	click(map, "redo");
	expect(map.markers).toHaveLength(0);
});

it("shares undo across markers and drawings without changing source pins", async () => {
	const map = await mount("markers history");
	map.marker = true;
	await vi.waitFor(() =>
		expect(map.querySelector(".leaflet-marker-icon")).toBeTruthy(),
	);
	map.addMarker(48, -4, "A", "B");
	map.selectTool("point");
	map.addDrawingPoint(48, 1);
	map.moveMarker(0, 49, 2);
	map.undo();
	expect(map.markers[0]?.lat).toBe(48);
	map.undo();
	expect(map.drawings).toHaveLength(0);
	map.redo();
	map.clearMarkers();
	expect(map.markers).toEqual([]);
	expect(map.drawings).toHaveLength(1);
	expect(map.querySelectorAll(".leaflet-marker-icon")).toHaveLength(1);
	map.undo();
	map.updateMarker(0, "C");
	expect(map.markers[0]?.description).toBe("B");
	const [snapshot] = map.markers;
	if (snapshot) snapshot.title = "external";
	expect(map.markers[0]?.title).toBe("C");
	map.startMarker(50, 1);
	click(map, "cancel-marker");
	expect(map.markers).toHaveLength(1);
});
