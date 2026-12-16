import { expect, it, vi } from "vitest";
import "./map.js";
import { geoArea, geoContains, geoOrthographic } from "d3-geo";
import { nightHemisphere } from "./globe.js";

it("shades half the Earth and reverses the polar night between solstices", () => {
	for (const angle of [0, 90, 180, 270]) {
		const june = nightHemisphere("june", angle);
		const december = nightHemisphere("december", angle);
		expect(geoArea(june)).toBeCloseTo(2 * Math.PI);
		expect(geoContains(june, [0, 80])).toBe(false);
		expect(geoContains(june, [0, -80])).toBe(true);
		expect(geoContains(december, [0, 80])).toBe(true);
		expect(geoContains(december, [0, -80])).toBe(false);
	}
	const march = nightHemisphere("march", 0);
	expect(nightHemisphere("september", 0)).toEqual(march);
	for (const lat of [-80, 0, 80]) {
		expect(geoContains(march, [-30, lat])).toBe(true);
		expect(geoContains(march, [30, lat])).toBe(false);
		expect(geoContains(nightHemisphere("march", 180), [30, lat])).toBe(true);
	}
});

it("identifies each visible reference line independently of country selection", async () => {
	const map = document.createElement("tp-map");
	map.lang = "fr";
	map.basemap = "world";
	map.projection = "globe";
	map.parallels = true;
	map.rotateTo(0, 0);
	try {
		document.body.append(map);
		await vi.waitFor(
			() =>
				expect(
					map
						.querySelector('.tp-map-meridian[data-longitude="0"]')
						?.getAttribute("d"),
				).toMatch(/^M/),
			{ timeout: 4000 },
		);
		const surface = map.querySelector(".tp-map-globe svg");
		const tip = map.querySelector<HTMLElement>(".tp-map-globe-tip");
		const projection = geoOrthographic().translate([320, 192]).scale(183);
		const hover = (lon: number, lat: number) => {
			const point = projection([lon, lat]);
			if (!point) throw new Error("Missing projected point");
			surface?.dispatchEvent(
				new MouseEvent("pointermove", { clientX: point[0], clientY: point[1] }),
			);
		};
		for (const [lon, lat, label] of [
			[25, 66.56, "Cercle polaire arctique — latitude 66,56° N"],
			[25, 23.44, "Tropique du Cancer — latitude 23,44° N"],
			[25, 0, "Équateur — latitude 0°"],
			[25, -23.44, "Tropique du Capricorne — latitude 23,44° S"],
			[25, -66.56, "Cercle polaire antarctique — latitude 66,56° S"],
			[0, 45, "Méridien de Greenwich — longitude 0°"],
		] as const) {
			hover(lon, lat);
			expect(tip?.hidden).toBe(false);
			expect(tip?.textContent?.split("\n")[0]).toBe(label);
			expect(tip?.textContent).toContain("Lat. ");
		}
		hover(30, 40);
		expect(tip?.textContent).toBe("Lat. 40,00° N · Long. 30,00° E");
		hover(-42.25, -12.5);
		expect(tip?.textContent).toBe("Lat. 12,50° S · Long. 42,25° O");
		surface?.dispatchEvent(
			new MouseEvent("pointermove", { clientX: 5, clientY: 5 }),
		);
		expect(tip?.hidden).toBe(true);
		const meridian = () =>
			map
				.querySelector('.tp-map-meridian[data-longitude="0"]')
				?.getAttribute("d");
		const front = meridian();
		map.rotateTo(0, 180);
		// D3 can retain the two poles on the horizon when Greenwich is behind the globe.
		await vi.waitFor(() => expect(meridian()).not.toBe(front));
		hover(0, 45);
		expect(
			map
				.querySelector('.tp-map-meridian[data-longitude="180"]')
				?.getAttribute("d"),
		).toBe(front);
		expect(tip?.textContent?.split("\n")[0]).toBe(
			"Antiméridien de Greenwich — longitude 180°",
		);
		expect(tip?.textContent).toContain("Lat. 45,00° N · Long. 180,00°");
		surface?.dispatchEvent(new MouseEvent("pointerleave"));
		expect(tip?.hidden).toBe(true);
	} finally {
		map.remove();
	}
});

it("rotates the world, clips the far hemisphere and shares the selection with Leaflet", async () => {
	const map = document.createElement("tp-map");
	map.basemap = "world";
	map.projection = "globe";
	map.toolbar = "";
	map.selectable = true;
	map.regionInfo = true;
	map.innerHTML = "<dl><dt>Paris</dt><dd>48.86, 2.35</dd></dl>";
	const loaded = vi.fn();
	map.addEventListener("tp-map-features-load", loaded);
	vi.spyOn(Element.prototype, "clientWidth", "get").mockReturnValue(640);
	vi.spyOn(Element.prototype, "clientHeight", "get").mockReturnValue(400);
	const region = (id: string) =>
		map.querySelector<SVGPathElement>(`[data-feature-id="${id}"]`);
	const button = (action: string) =>
		map.querySelector<HTMLElement>(`[data-action="${action}"]`);
	const globe = () => map.querySelector(".tp-map-globe");
	try {
		document.body.append(map);
		await vi.waitFor(
			() => expect(region("FR")?.getAttribute("d")).toBeTruthy(),
			{ timeout: 5000 },
		);
		expect(region("JP")?.style.display).toBe("none");
		expect(button("routing")).toBeNull();
		expect(button("projection")?.getAttribute("aria-pressed")).toBe("true");
		region("FR")?.dispatchEvent(new MouseEvent("click"));
		expect(map.selectedFeatures).toEqual(["FR"]);
		region("FR")?.dispatchEvent(new FocusEvent("focus"));
		expect(globe()?.querySelector(".tp-map-globe-tip")?.textContent).toBe(
			"France (FR)",
		);
		region("FR")?.dispatchEvent(
			new MouseEvent("pointermove", {
				bubbles: true,
				clientX: 327,
				clientY: 115,
			}),
		);
		expect(globe()?.querySelector(".tp-map-globe-tip")?.textContent).toMatch(
			/^France \(FR\)\nLat\. .*Long\. /,
		);
		const menu = map.querySelector<HTMLElementTagNameMap["tp-radio-list"]>(
			'tp-radio-list[data-action="season"]',
		);
		const shade = () =>
			globe()?.querySelector(".tp-map-night")?.getAttribute("d");
		expect(shade()).toBeNull();
		menu?.selectChoice(3);
		expect(map.season).toBe("june");
		await vi.waitFor(() => expect(shade()).toBeTruthy());
		const june = shade();
		const parallels = () =>
			Array.from(map.querySelectorAll<SVGPathElement>(".tp-map-parallel[d]"));
		expect(parallels()).toHaveLength(0);
		button("parallels")?.click();
		await vi.waitFor(() => expect(parallels()).toHaveLength(5));
		expect(parallels().map((line) => Number(line.dataset.latitude))).toEqual([
			66.56, 23.44, 0, -23.44, -66.56,
		]);
		for (const line of parallels())
			expect(line.getAttribute("d")).toMatch(/^M/);
		expect(button("parallels")?.getAttribute("aria-pressed")).toBe("true");
		expect(map.graticule).toBe(false);
		expect(shade()).toBe(june);
		map.setSeason("december");
		await vi.waitFor(() => expect(shade()).not.toBe(june));
		expect(menu?.value).toBe("5");
		expect(map.basemap).toBe("world");
		expect(map.selectedFeatures).toEqual(["FR"]);
		map.season = "none";
		await vi.waitFor(() => expect(shade()).toBeNull());
		const ocean = () =>
			globe()?.querySelector(".tp-map-ocean")?.getAttribute("d");
		const initial = ocean();
		button("in")?.click();
		await vi.waitFor(() => expect(ocean()).not.toBe(initial));
		expect(button("fit")?.hidden).toBe(false);
		button("fit")?.click();
		button("graticule")?.click();
		await vi.waitFor(() =>
			expect(
				globe()?.querySelector(".tp-map-graticule")?.getAttribute("d"),
			).toBeTruthy(),
		);
		expect(ocean()).toBe(initial);
		expect(parallels()).toHaveLength(5);
		map.toggleParallels();
		await vi.waitFor(() => expect(parallels()).toHaveLength(0));
		expect(map.graticule).toBe(true);
		const france = () => region("FR")?.getAttribute("d");
		const before = france();
		const pointer = (type: string, clientX: number) => {
			const event = new MouseEvent(type, { bubbles: true, clientX });
			Object.defineProperty(event, "isPrimary", { value: true });
			region("FR")?.dispatchEvent(event);
		};
		pointer("pointerdown", 300);
		pointer("pointermove", 350);
		pointer("pointerup", 350);
		pointer("click", 350);
		await vi.waitFor(() => expect(france()).not.toBe(before));
		expect(map.selectedFeatures).toEqual(["FR"]);
		const dragged = france();
		globe()?.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowRight" }));
		await vi.waitFor(() => expect(france()).not.toBe(dragged));
		map.rotateTo(0, 150);
		await vi.waitFor(() =>
			expect(region("JP")?.getAttribute("d")).toBeTruthy(),
		);
		expect(globe()?.querySelector("circle")?.style.display).toBe("none");
		const japan = region("JP")?.getAttribute("d");
		globe()
			?.querySelector("svg")
			?.dispatchEvent(
				new MouseEvent("pointermove", { clientX: 320, clientY: 200 }),
			);
		const coordinates = () =>
			globe()?.querySelector(".tp-map-globe-tip")?.textContent;
		const initialPoint = coordinates();
		expect(initialPoint).toContain("150");
		button("rotation")?.click();
		await vi.waitFor(() =>
			expect(region("JP")?.getAttribute("d")).not.toBe(japan),
		);
		expect(coordinates()).not.toBe(initialPoint);
		map.toggleRotation();
		button("projection")?.click();
		await vi.waitFor(
			() =>
				expect(
					map
						.querySelector(".leaflet-container [data-feature-id=FR]")
						?.getAttribute("aria-pressed"),
				).toBe("true"),
			{ timeout: 3000 },
		);
		expect(globe()).toBeNull();
		expect(button("season")).toBeNull();
		expect(button("parallels")).toBeNull();
		expect(button("routing")).toBeTruthy();
		map.toggleProjection();
		await vi.waitFor(() =>
			expect(
				globe()
					?.querySelector("[data-feature-id=FR]")
					?.getAttribute("aria-pressed"),
			).toBe("true"),
		);
		expect(loaded).toHaveBeenCalledOnce();
		map.basemap = "europe";
		await vi.waitFor(() => expect(globe()).toBeNull());
		expect(map.projection).toBe("flat");
		expect(map.selectedFeatures).toEqual([]);
	} finally {
		map.remove();
		vi.restoreAllMocks();
	}
}, 12000);
