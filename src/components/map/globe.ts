/** @module components/map/globe */
import {
	type GeoCircleGenerator,
	geoArea,
	geoCircle,
	geoDistance,
	geoGraticule,
	geoOrthographic,
	geoPath,
	geoStream,
} from "d3-geo";
import type { MapLocation } from "./gpx.js";
import type { TpMap } from "./map.js";
import type { MapSeason } from "./map-toolbar.js";
import type { MapRegion } from "./regions.js";

function svg<K extends keyof SVGElementTagNameMap>(tag: K) {
	return document.createElementNS("http://www.w3.org/2000/svg", tag);
}

// D3 uses longitude first and clockwise exterior rings for small polygons.
function geometry(region: MapRegion) {
	const coordinates = region.polygons.map((polygon) => {
		const rings = polygon.map((ring) => ring.map(([lat, lon]) => [lon, lat]));
		if (geoArea({ type: "Polygon", coordinates: rings }) > 2 * Math.PI)
			for (const ring of rings) ring.reverse();
		return rings;
	});
	return { type: "MultiPolygon" as const, coordinates };
}
const grid = geoGraticule().step([15, 15])();

// At 06:00 mean solar time in Greenwich the subsolar meridian is 90° E.
// The night hemisphere is a spherical cap centered opposite the Sun.
const obliquity = 23.44;
const polarLatitude = 90 - obliquity;
const references = [
	["Arctic Circle", "Cercle polaire arctique", polarLatitude, "polar"],
	["Tropic of Cancer", "Tropique du Cancer", obliquity, "tropic"],
	["Equator", "Équateur", 0, "equator"],
	["Tropic of Capricorn", "Tropique du Capricorne", -obliquity, "tropic"],
	["Antarctic Circle", "Cercle polaire antarctique", -polarLatitude, "polar"],
	["Greenwich meridian", "Méridien de Greenwich", 0, "greenwich"],
	["Antimeridian", "Antiméridien de Greenwich", 180, "antimeridian"],
] as const;

function referenceLines(french: boolean) {
	return references.map(([english, fr, value, kind]) => {
		const meridian = kind === "greenwich" || kind === "antimeridian";
		const axis = meridian ? "longitude" : "latitude";
		const degrees = Math.abs(value).toLocaleString(french ? "fr" : "en");
		const direction = meridian || value === 0 ? "" : value > 0 ? " N" : " S";
		const label = `${french ? fr : english} — ${axis} ${degrees}°${direction}`;
		const line = svg("path");
		line.setAttribute(
			"class",
			meridian ? "tp-map-meridian" : "tp-map-parallel",
		);
		line.dataset.kind = kind;
		line.dataset[axis] = String(value);
		line.setAttribute("aria-label", label);
		const geometry = {
			type: "LineString" as const,
			coordinates: meridian
				? [
						[value, -90],
						[value, 0],
						[value, 90],
					]
				: Array.from({ length: 361 }, (_, i) => [i - 180, value]),
		};
		return { line, geometry, label };
	});
}

const declination = {
	march: 0,
	june: obliquity,
	september: 0,
	december: -obliquity,
};

/** Approximate geometric night without twilight or atmospheric refraction. */
export function nightHemisphere(
	season: Exclude<MapSeason, "none">,
	rotation: number,
): ReturnType<GeoCircleGenerator> {
	return geoCircle()
		.center([-90 - rotation, -declination[season]])
		.radius(90)
		.precision(1)();
}

/** Orthographic SVG view. The host owns the geographic data and selection. */
export class MapGlobe {
	readonly root = document.createElement("div");
	private readonly surface = svg("svg");
	private readonly ocean = svg("path");
	private readonly lines = svg("path");
	private readonly references: ReturnType<typeof referenceLines>;
	private readonly night = svg("path");
	private readonly land = svg("g");
	private readonly pins = svg("g");
	private readonly projection = geoOrthographic().precision(0.5);
	private readonly path = geoPath(this.projection);
	private readonly observer?: ResizeObserver;
	private regions?: MapRegion[];
	private countries = new Map<
		string,
		{
			shape: SVGPathElement;
			label: string;
			data: ReturnType<typeof geometry>;
		}
	>();
	private markers: { dot: SVGCircleElement; point: [number, number] }[] = [];
	private scale = 1;
	private frame = 0;
	private time = 0;
	private dragging = false;
	private moved = false;
	private pointer?: [number, number];
	private readonly degrees: Intl.NumberFormat;
	private readonly west: string;
	private readonly tip = document.createElement("div");
	private drag?: { x: number; y: number; lat: number; lon: number };
	constructor(
		private host: TpMap,
		private lat: number,
		private lon: number,
		private rotation: number,
	) {
		const language =
			host.closest("[lang]")?.getAttribute("lang") || navigator.language;
		const french = /^fr(?:-|$)/i.test(language);
		this.references = referenceLines(french);
		this.west = french ? "O" : "W";
		this.degrees = new Intl.NumberFormat(french ? "fr" : "en", {
			minimumFractionDigits: 2,
			maximumFractionDigits: 2,
		});
		this.root.className = "tp-map-viewport tp-map-globe";
		this.root.dataset.tool = "pan";
		this.root.title = "";
		this.root.tabIndex = 0;
		this.root.setAttribute("role", "region");
		this.root.setAttribute(
			"aria-label",
			host.getAttribute("aria-label") || "World globe",
		);
		this.root.setAttribute("data-map-output", "");
		this.ocean.setAttribute("class", "tp-map-ocean");
		this.lines.setAttribute("class", "tp-map-graticule");
		this.night.setAttribute("class", "tp-map-night");
		this.night.setAttribute("aria-hidden", "true");
		this.tip.className = "tp-map-globe-tip";
		this.tip.hidden = true;
		this.surface.append(
			this.ocean,
			this.land,
			this.night,
			this.lines,
			...this.references.map(({ line }) => line),
			this.pins,
		);
		this.root.append(this.surface, this.tip);
		this.surface.addEventListener("pointerdown", (e) => {
			if (e.button !== 0 || !e.isPrimary) return;
			this.pointer = undefined;
			this.tip.hidden = true;
			this.drag = { x: e.clientX, y: e.clientY, lat: this.lat, lon: this.lon };
			this.moved = false;
		});
		this.surface.addEventListener("pointermove", (e) => {
			if (!this.drag) {
				if (e.pointerType === "touch") return;
				this.pointer = [e.clientX, e.clientY];
				this.showPoint(e.target);
				return;
			}
			if (!e.isPrimary) return;
			const dx = e.clientX - this.drag.x,
				dy = e.clientY - this.drag.y;
			if (!this.moved && Math.hypot(dx, dy) < 4) return;
			if (!this.moved) {
				this.surface.setPointerCapture?.(e.pointerId);
				this.moved = this.dragging = true;
				this.tip.hidden = true;
			}
			const degrees = 180 / Math.PI / this.projection.scale();
			this.turn(this.drag.lat + dy * degrees, this.drag.lon - dx * degrees);
		});
		const release = () => {
			this.drag = undefined;
			this.dragging = false;
		};
		this.surface.addEventListener("pointerup", release);
		this.surface.addEventListener("pointercancel", release);
		this.surface.addEventListener("lostpointercapture", release);
		this.surface.addEventListener("pointerleave", () => {
			this.pointer = undefined;
			this.tip.hidden = true;
			if (!this.dragging) release();
		});
		this.root.addEventListener("keydown", (e) => {
			switch (e.key) {
				case "ArrowRight":
					this.turn(this.lat, this.lon + 10);
					break;
				case "ArrowLeft":
					this.turn(this.lat, this.lon - 10);
					break;
				case "ArrowUp":
					this.turn(this.lat + 10, this.lon);
					break;
				case "ArrowDown":
					this.turn(this.lat - 10, this.lon);
					break;
				case "+":
				case "=":
					host.zoomIn();
					break;
				case "-":
					host.zoomOut();
					break;
				default:
					return;
			}
			e.preventDefault();
		});
		if (typeof ResizeObserver !== "undefined") {
			this.observer = new ResizeObserver(() => this.requestDraw());
			this.observer.observe(this.root);
		}
	}
	private showTip(text: string, clientX: number, clientY: number) {
		const box = this.root.getBoundingClientRect();
		this.tip.textContent = text;
		this.tip.hidden = false;
		this.tip.style.left = `${Math.max(0, Math.min(clientX - box.left + 10, box.width - this.tip.offsetWidth))}px`;
		this.tip.style.top = `${Math.max(0, clientY - box.top - this.tip.offsetHeight - 8)}px`;
	}

	private coordinate(
		value: number,
		negative: string,
		positive: string,
	): string {
		const direction =
			Math.abs(value) < 0.005 ? "" : value < 0 ? negative : positive;
		return `${this.degrees.format(Math.abs(value))}°${direction ? ` ${direction}` : ""}`;
	}

	private showPoint(target: EventTarget | null) {
		if (!this.pointer) return;
		const [clientX, clientY] = this.pointer;
		const box = this.surface.getBoundingClientRect();
		const x = clientX - box.left,
			y = clientY - box.top;
		const [cx, cy] = this.projection.translate();
		// Orthographic inversion also returns points outside the visible disk.
		const point =
			Math.hypot(x - cx, y - cy) <= this.projection.scale()
				? this.projection.invert?.([x, y])
				: null;
		if (!point) {
			this.tip.hidden = true;
			return;
		}
		const [lon, lat] = point;
		const coordinates = `Lat. ${this.coordinate(lat, "S", "N")} · Long. ${this.coordinate(lon, this.west, "E")}`;
		const lines = [];
		if (this.host.parallels) {
			const reference = this.referenceAt(x, y);
			if (reference) lines.push(reference);
		}
		if (target instanceof SVGElement) {
			const id = target.dataset.featureId;
			if (
				id &&
				this.host.regionInfo &&
				this.host.selectedFeatures.includes(id)
			) {
				const country = this.countries.get(id);
				if (country) lines.push(country.label);
			}
			if (target.localName === "circle")
				lines.push(target.getAttribute("aria-label"));
		}
		lines.push(coordinates);
		this.showTip(lines.join("\n"), clientX, clientY);
	}

	// Hit-test D3's visible segments, including dash gaps, without intercepting country clicks.
	private referenceAt(x: number, y: number): string {
		let nearest = 5 ** 2; // Squared distance in SVG pixels.
		let label = "";
		let previousX = NaN,
			previousY = NaN;
		let current = "";
		const stream = this.projection.stream({
			lineStart() {
				previousX = NaN;
			},
			lineEnd() {},
			polygonStart() {},
			polygonEnd() {},
			point(px, py) {
				if (
					Number.isFinite(previousX) &&
					(px !== previousX || py !== previousY)
				) {
					const dx = px - previousX,
						dy = py - previousY;
					const t = Math.max(
						0,
						Math.min(
							1,
							((x - previousX) * dx + (y - previousY) * dy) /
								(dx * dx + dy * dy),
						),
					);
					const distance =
						(x - previousX - t * dx) ** 2 + (y - previousY - t * dy) ** 2;
					if (distance < nearest) {
						nearest = distance;
						label = current;
					}
				}
				previousX = px;
				previousY = py;
			},
		});
		for (const reference of this.references) {
			current = reference.label;
			geoStream(reference.geometry, stream);
		}
		return label;
	}

	private addRegion(region: MapRegion) {
		const { id, name } = region;
		const shape = svg("path");
		shape.setAttribute("class", "tp-map-region");
		shape.setAttribute("data-feature-id", id);
		shape.setAttribute("aria-label", id);
		const toggle = () => {
			if (this.host.selectable)
				this.host.selectFeature(
					id,
					shape.getAttribute("aria-pressed") !== "true",
				);
		};
		shape.addEventListener("click", () => {
			if (!this.moved) toggle();
		});
		shape.addEventListener("keydown", (e) => {
			if (e.key === "Enter" || e.key === " ") {
				e.preventDefault();
				if (!e.repeat) toggle();
			}
		});
		const label = name && name !== id ? `${name} (${id})` : id;
		shape.addEventListener("focus", () => {
			if (
				!this.host.regionInfo ||
				!this.host.selectedFeatures.includes(id) ||
				this.dragging
			)
				return;
			const rect = shape.getBoundingClientRect();
			this.showTip(label, rect.x + rect.width / 2, rect.y);
		});
		shape.addEventListener("blur", () => {
			this.tip.hidden = true;
		});
		this.countries.set(id, { shape, label, data: geometry(region) });
		this.land.append(shape);
	}
	update(regions: MapRegion[], locations: MapLocation[]) {
		if (this.regions !== regions) {
			this.land.replaceChildren();
			this.countries.clear();
			this.regions = regions;
			for (const region of regions) this.addRegion(region);
		}
		this.selection();
		this.pins.replaceChildren();
		this.markers = locations.map(({ lat, lon, title }) => {
			const dot = svg("circle");
			dot.setAttribute("r", "4");
			dot.setAttribute("aria-label", title || "Location");
			this.pins.append(dot);
			return { dot, point: [lon, lat] as [number, number] };
		});
		this.draw();
		if (this.host.rotating) this.requestDraw();
	}
	selection() {
		this.tip.hidden = true;
		const selected = new Set(this.host.selectedFeatures);
		for (const [id, { shape }] of this.countries) {
			shape.setAttribute("role", this.host.selectable ? "button" : "img");
			if (this.host.selectable) {
				shape.setAttribute("tabindex", "0");
				shape.setAttribute("aria-pressed", String(selected.has(id)));
			} else {
				shape.removeAttribute("tabindex");
				shape.removeAttribute("aria-pressed");
			}
		}
	}
	get rotationAngle(): number {
		return this.rotation;
	}
	get center(): [number, number] {
		return [this.lat, this.lon];
	}
	turn(lat: number, lon: number) {
		this.tip.hidden = true;
		this.lat = Math.min(90, Math.max(-90, lat));
		this.lon = lon % 360;
		this.requestDraw();
	}
	zoom(step: number) {
		this.scale =
			step === 0 ? 1 : Math.min(8, Math.max(0.5, this.scale * 1.25 ** step));
		this.requestDraw();
	}
	private requestDraw() {
		if (this.frame) return;
		this.frame = requestAnimationFrame((now) => {
			this.frame = 0;
			if (this.host.rotating && !this.drag && this.time) {
				// Earth turns eastward. The observer and Sun move west in Earth coordinates.
				const step = Math.min(now - this.time, 100) * 0.008;
				this.lon = (this.lon - step) % 360;
				this.rotation = (this.rotation + step) % 360;
			}
			this.time = this.host.rotating ? now : 0;
			this.draw();
			if (this.host.rotating) this.requestDraw();
		});
	}
	private draw() {
		const w = this.root.clientWidth || 640,
			h = this.root.clientHeight || 384;
		this.projection
			.translate([w / 2, h / 2])
			.scale(Math.max(1, Math.min(w, h) / 2 - 9) * this.scale)
			.rotate([-this.lon, -this.lat, 0]);
		this.ocean.setAttribute("d", this.path({ type: "Sphere" }) || "");
		const { season } = this.host;
		if (season === "none") this.night.removeAttribute("d");
		else
			this.night.setAttribute(
				"d",
				this.path(nightHemisphere(season, this.rotation)) ?? "",
			);
		this.lines.setAttribute(
			"d",
			this.host.graticule ? this.path(grid) || "" : "",
		);
		const visibleParallels = this.host.parallels;
		for (const { line, geometry } of this.references) {
			if (visibleParallels) line.setAttribute("d", this.path(geometry) ?? "");
			else line.removeAttribute("d");
		}
		for (const { shape, data } of this.countries.values()) {
			const d = this.path(data);
			shape.style.display = d ? "" : "none";
			shape.setAttribute("d", d || "");
		}
		for (const { dot, point } of this.markers) {
			const pos = this.projection(point);
			const visible =
				pos && geoDistance([this.lon, this.lat], point) <= Math.PI / 2;
			dot.style.display = visible ? "" : "none";
			if (pos && visible) {
				dot.setAttribute("cx", String(pos[0]));
				dot.setAttribute("cy", String(pos[1]));
			}
		}
		if (this.pointer)
			this.showPoint(
				this.root.ownerDocument.elementFromPoint?.(...this.pointer) ?? null,
			);
		for (const [action, disabled] of [
			["in", this.scale >= 8],
			["out", this.scale <= 0.5],
		] as const)
			this.host
				.querySelector(`[data-action="${action}"]`)
				?.toggleAttribute("disabled", disabled);
	}
	dispose() {
		cancelAnimationFrame(this.frame);
		this.observer?.disconnect();
		this.root.remove();
	}
}
