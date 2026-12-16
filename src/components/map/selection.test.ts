import { expect, it, vi } from "vitest";
import "./map.js";

it("renders a silent Leaflet polygon and preserves keyboard selection across refits", async () => {
	const map = document.createElement("tp-map");
	map.basemap = "silent";
	map.toolbar = "navigation";
	map.selectable = true;
	map.fitContent = true;
	map.innerHTML =
		'<script type="tp/geojson">{"type":"FeatureCollection","features":[{"type":"Feature","id":"A","geometry":{"type":"Polygon","coordinates":[[[1,2],[4,2],[4,5],[1,2]]]}}]}</script>';
	const change = vi.fn();
	map.addEventListener("tp-map-feature-select", change);
	const width = vi
		.spyOn(Element.prototype, "clientWidth", "get")
		.mockReturnValue(540);
	const height = vi
		.spyOn(Element.prototype, "clientHeight", "get")
		.mockReturnValue(360);
	try {
		document.body.append(map);
		await vi.waitFor(() =>
			expect(map.querySelector('[data-feature-id="A"]')).toBeTruthy(),
		);
		expect(map.querySelector(".leaflet-tile")).toBeNull();
		const region = map.querySelector('[data-feature-id="A"]');
		region?.dispatchEvent(
			new KeyboardEvent("keydown", { key: "Enter", bubbles: true }),
		);
		expect(map.selectedFeatures).toEqual(["A"]);
		expect(change.mock.calls[0]?.[0].detail).toEqual({
			id: "A",
			selected: true,
		});
		map.fitToContent();
		await new Promise((resolve) => setTimeout(resolve, 25));
		expect(region?.getAttribute("aria-pressed")).toBe("true");
		const originalZoom = map.zoom;
		const request = vi.fn(async () => {
			width.mockReturnValue(1080);
			height.mockReturnValue(720);
			map.dispatchEvent(new Event("fullscreenchange", { bubbles: true }));
		});
		Object.defineProperty(map, "requestFullscreen", { value: request });
		await map.toggleFullscreen();
		expect(request).toHaveBeenCalledOnce();
		await vi.waitFor(() => expect(map.zoom).toBeGreaterThan(originalZoom));
		width.mockReturnValue(540);
		height.mockReturnValue(360);
		map.dispatchEvent(new Event("fullscreenchange", { bubbles: true }));
		await vi.waitFor(() => expect(map.zoom).toBe(originalZoom));
		expect(map.selectedFeatures).toEqual(["A"]);
		map.querySelector<HTMLElement>('[data-action="clear"]')?.click();
		expect(map.selectedFeatures).toEqual([]);
		map.selectable = false;
		await vi.waitFor(() =>
			expect(region?.hasAttribute("tabindex")).toBe(false),
		);
	} finally {
		map.remove();
		vi.restoreAllMocks();
	}
});

it("opens a named dot from an external legend and removes the popup with the source", async () => {
	const map = document.createElement("tp-map");
	map.basemap = "silent";
	map.markerStyle = "dot";
	map.innerHTML = "<dl><dt>France — Paris</dt><dd>48.86, 2.35</dd></dl>";
	try {
		document.body.append(map);
		await vi.waitFor(() =>
			expect(map.querySelector(".tp-map-dot")?.getAttribute("aria-label")).toBe(
				"France — Paris",
			),
		);
		map.openMarker(0);
		expect(map.querySelector(".leaflet-popup-content")?.textContent).toBe(
			"France — Paris",
		);
		map.querySelector("dl")?.remove();
		await vi.waitFor(() =>
			expect(map.querySelector(".tp-map-dot, .leaflet-popup")).toBeNull(),
		);
	} finally {
		map.remove();
	}
});

it("frames built-in regions, switches countries and ignores a stale preset", async () => {
	const map = document.createElement("tp-map");
	const viewportWidth = vi
		.spyOn(Element.prototype, "clientWidth", "get")
		.mockReturnValue(640);
	vi.spyOn(Element.prototype, "clientHeight", "get").mockReturnValue(400);
	map.toolbar = "basemap";
	map.title = "Brest, Brittany, France";
	map.innerHTML =
		'<script type="tp/gpx"><gpx><wpt lat="-14" lon="-172"><name>Samoa</name></wpt><trk><trkseg><trkpt lat="-14" lon="-172"/><trkpt lat="-15" lon="-173"/></trkseg></trk></gpx></script>';
	map.selectable = true;
	try {
		document.body.append(map);
		const path = (id: string) => map.querySelector(`[data-feature-id="${id}"]`);
		await vi.waitFor(() =>
			expect(map.querySelector(".leaflet-tile")).toBeTruthy(),
		);
		const choice = map.querySelector("tp-radio-list");
		if (!choice) throw new Error("Missing basemap selector");
		const toggle = map.querySelector<HTMLElement>('[data-action="selectable"]');
		if (!toggle) throw new Error("Missing region selection button");
		const viewport = map.querySelector(".tp-map-viewport");
		expect(viewport?.getAttribute("title")).toBe("");
		expect(viewport?.getAttribute("aria-label")).toBe(map.title);
		expect(toggle.hidden).toBe(true);
		choice.selectChoice(3);
		await vi.waitFor(() => expect(path("FR")).toBeTruthy());
		expect(map.querySelector("tp-callout")?.textContent).toBe("");
		expect(map.zoom).toBeLessThan(6);
		expect(map.zoom).toBeGreaterThan(1.7);
		const initialZoom = map.zoom;
		map.zoomIn();
		expect(map.zoom).toBeGreaterThan(initialZoom);
		expect(
			map.querySelector('.leaflet-marker-icon[title="Samoa"]'),
		).toBeTruthy();
		expect(
			map.querySelector(".leaflet-overlay-pane path:not(.tp-map-region)"),
		).toBeTruthy();
		expect(map.querySelectorAll("[data-feature-id]")).toHaveLength(51);
		const label = () =>
			choice.querySelector("[data-tp-choice-summary]")?.textContent;
		expect(label()).toBe("Europe");
		expect(viewport?.getAttribute("aria-label")).toBe("Europe");
		expect(path("FR")?.closest("[title]")?.getAttribute("title")).toBe("");
		expect(map.title).toBe("Brest, Brittany, France");
		expect(choice.querySelectorAll("input")).toHaveLength(9);
		expect(choice.querySelectorAll("tp-divider")).toHaveLength(2);
		expect(toggle.hidden).toBe(false);
		expect(toggle.getAttribute("aria-pressed")).toBe("true");
		const info = map.querySelector<HTMLElement>('[data-action="region-info"]');
		if (!info) throw new Error("Missing region info button");
		const hover = () =>
			path("FR")?.dispatchEvent(new MouseEvent("mouseover", { bubbles: true }));
		const tooltip = () => map.querySelector(".leaflet-tooltip")?.textContent;
		expect(info.getAttribute("aria-pressed")).toBe("false");
		info.click();
		await vi.waitFor(() =>
			expect(info.getAttribute("aria-pressed")).toBe("true"),
		);
		hover();
		expect(tooltip()).toBeUndefined();
		map.selectFeature("FR");
		hover();
		expect(tooltip()).toBe("France (FR)");
		map.toggleRegionInfo();
		expect(tooltip()).toBeUndefined();
		hover();
		expect(tooltip()).toBeUndefined();
		map.regionInfo = true;
		path("FR")?.dispatchEvent(new FocusEvent("focus"));
		expect(tooltip()).toBe("France (FR)");
		map.selectFeature("FR", false);
		expect(tooltip()).toBeUndefined();
		map.selectFeature("FR");
		toggle.click();
		expect(map.selectable).toBe(false);
		await vi.waitFor(() =>
			expect(toggle.getAttribute("aria-pressed")).toBe("false"),
		);
		expect(path("FR")?.hasAttribute("tabindex")).toBe(false);
		expect(map.selectedFeatures).toEqual(["FR"]);
		map.toggleSelectable();
		await vi.waitFor(() =>
			expect(toggle.getAttribute("aria-pressed")).toBe("true"),
		);
		expect(path("FR")?.getAttribute("aria-pressed")).toBe("true");
		choice.querySelector("tp-button")?.click();
		expect(choice.querySelector("tp-dropdown")?.hasAttribute("open")).toBe(
			true,
		);
		choice.querySelectorAll("input").item(5).click();
		expect(map.basemap).toBe("asia");
		expect(choice.querySelector("tp-dropdown")?.hasAttribute("open")).toBe(
			false,
		);
		await vi.waitFor(() => expect(path("JP")).toBeTruthy());
		expect(label()).toBe("Asia");
		expect(viewport?.getAttribute("aria-label")).toBe("Asia");
		map.basemap = "oceania";
		map.basemap = "afrique";
		expect(map.basemap).toBe("africa");
		expect(label()).toBe("Africa");
		expect(map.getAttribute("basemap")).toBe("afrique");
		await vi.waitFor(() => expect(path("SN")).toBeTruthy());
		expect(map.selectedFeatures).toEqual([]);
		expect(path("JP")).toBeNull();
		expect(map.querySelector(".leaflet-tile")).toBeNull();
		choice.selectChoice(9);
		await vi.waitFor(() => expect(path("AQ")).toBeTruthy(), { timeout: 3000 });
		expect(label()).toBe("World");
		expect(map.querySelectorAll("[data-feature-id]")).toHaveLength(238);
		expect(map.querySelector(".leaflet-tile")).toBeNull();
		expect(map.zoom).toBeGreaterThanOrEqual(0);
		expect(map.zoom).toBeLessThan(0.3);
		map.selectFeature("AU");
		expect(map.selectedFeatures).toEqual(["AU"]);
		choice.selectChoice(1);
		await vi.waitFor(() =>
			expect(map.querySelector(".leaflet-tile")).toBeTruthy(),
		);
		choice.selectChoice(2);
		await vi.waitFor(() =>
			expect(map.querySelector(".leaflet-tile")).toBeNull(),
		);
		map.zoomOut();
		expect(map.querySelector("tp-callout")?.textContent).toBe("");
		await vi.waitFor(() =>
			expect(map.querySelector("[data-feature-id]")).toBeNull(),
		);
		map.remove();
		viewportWidth.mockReturnValue(320);
		map.basemap = "world";
		document.body.append(map);
		await vi.waitFor(() => expect(path("AQ")).toBeTruthy(), { timeout: 3000 });
		expect(map.zoom).toBeLessThan(0);
		expect(512 * 2 ** map.zoom).toBeLessThanOrEqual(320);
		expect(map.querySelector("tp-callout")?.textContent).toBe("");
		expect(map.querySelector(".leaflet-tile")).toBeNull();
	} finally {
		map.remove();
		vi.restoreAllMocks();
	}
});
