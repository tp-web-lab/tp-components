/** @module components/map/map-planner */
import type { LayerGroup, Map as LeafletMap } from "leaflet";
import { chooseSaveTarget, saveBlob } from "../../utilities/save-file.js";
import "../button/button.js";
import "../radio-list/radio-list.js";
import { regionalLongitude } from "./basemaps.js";
import { type MapPoint, validPoint } from "./drawings.js";
import { geographicDistance, type MapLocation } from "./gpx.js";
import type { TpMap } from "./map.js";
import {
	fetchRoute,
	findAddresses,
	type MapRoute,
	profiles,
	type RoutingProfile,
	routeGpx,
} from "./map-services.js";

type Panel = "search" | "routing";
const modes = Object.keys(profiles) as RoutingProfile[];
const attribution =
	'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a> · <a href="https://www.openstreetmap.org/fixthemap">Fix the map</a>';
const routeCredit =
	'<a href="https://routing.openstreetmap.de/about.html">OSRM / FOSSGIS</a>';
function label(p: MapLocation): string {
	return p.title || `${p.lat.toFixed(5)}, ${p.lon.toFixed(5)}`;
}
function distance(metres: number): string {
	return metres < 1000
		? `${Math.round(metres)} m`
		: `${(metres / 1000).toLocaleString(undefined, { maximumFractionDigits: 2 })} km`;
}
function summary(route: MapRoute, stops: MapLocation[]): string {
	let direct = 0;
	for (const [i, p] of stops.entries()) {
		const previous = stops[i - 1];
		if (previous)
			direct +=
				geographicDistance([previous.lat, previous.lon], [p.lat, p.lon]) * 1000;
	}
	const minutes = Math.round(route.duration / 60);
	const time =
		minutes >= 60
			? `${Math.floor(minutes / 60)} h ${minutes % 60} min`
			: `${minutes} min`;
	return `${distance(route.distance)} · ${time} · Straight-line distance: ${distance(direct)}`;
}

/** Per-map asynchronous state and Leaflet overlays, independent of the drawing history. */
export class MapPlanner {
	private panel: HTMLElement | null = null;
	private mode: Panel | null = null;
	private matches: MapLocation[] = [];
	private stops: MapLocation[] = [];
	private route: MapRoute | null = null;
	private result: MapLocation | null = null;
	private searchRequest: AbortController | null = null;
	private routeRequest: AbortController | null = null;
	private layer: LayerGroup | null = null;
	private map: LeafletMap | null = null;
	private L: typeof import("leaflet") | null = null;
	private query = "";
	private searchMessage = "";
	private routeMessage = "";
	constructor(private readonly host: TpMap) {}
	get routing() {
		return this.mode === "routing";
	}
	get waypoints() {
		return structuredClone(this.stops);
	}
	get hasLocations() {
		return !!this.stops.length || !!this.result;
	}
	private displayPoint(lat: number, lon: number): MapPoint {
		return [lat, regionalLongitude(this.host.basemap, lon)];
	}
	private routePoints(): MapPoint[] {
		const basemap = this.host.basemap;
		return (
			this.route?.points.map(
				([lat, lon]): MapPoint => [lat, regionalLongitude(basemap, lon)],
			) ?? []
		);
	}
	fitPoints(): MapPoint[] {
		const points: MapPoint[] = this.stops.map((p) =>
			this.displayPoint(p.lat, p.lon),
		);
		if (this.result)
			points.push(this.displayPoint(this.result.lat, this.result.lon));
		if (this.route && this.L) {
			const bounds = this.L.latLngBounds(this.routePoints());
			for (const corner of [bounds.getNorthEast(), bounds.getSouthWest()])
				points.push([corner.lat, corner.lng]);
		}
		return points;
	}
	get itinerary() {
		return structuredClone(this.route);
	}
	attach(L: typeof import("leaflet"), map: LeafletMap) {
		this.map = map;
		this.L = L;
		this.draw();
	}
	detach() {
		this.close();
		this.routeRequest?.abort();
		this.routeRequest = null;
		this.route = null;
		this.routeMessage = "";
		this.layer?.remove();
		this.layer = null;
		this.map = null;
		this.L = null;
	}
	close() {
		this.searchRequest?.abort();
		this.searchRequest = null;
		this.searchMessage = "";
		this.matches = [];
		this.panel?.remove();
		this.panel = null;
		this.mode = null;
		this.reflectMode();
	}
	private reflectMode() {
		for (const key of ["search", "routing"]) {
			const button = this.host.querySelector(
				`.tp-map-controls [data-action="${key}"]`,
			);
			button?.setAttribute("aria-expanded", String(this.mode === key));
			button?.setAttribute("variant", this.mode === key ? "brand" : "neutral");
		}
		this.host
			.querySelector(".tp-map-viewport")
			?.toggleAttribute("data-routing", this.routing);
	}
	toggle(mode: Panel) {
		this.host.cancelMarker();
		const wasOpen = this.mode === mode;
		this.close();
		if (wasOpen) return;
		if (this.host.tool !== "pan") this.host.cancelDrawing();
		this.mode = mode;
		const panel = document.createElement("section");
		this.panel = panel;
		panel.className = "tp-map-planner";
		panel.setAttribute("data-map-output", "");
		panel.setAttribute(
			"aria-label",
			this.routing ? "Route planner" : "Address search",
		);
		panel.innerHTML = `<div class="tp-map-query">
 <tp-textfield size="s" aria-label="Address or place" placeholder="Address or place" clearable></tp-textfield>
 <tp-icon-button size="s" name="search" label="Find address" data-action="find"></tp-icon-button>
 <tp-icon-button size="s" name="delete-outline" label="Clear search" data-action="clear-search"></tp-icon-button>
 <tp-icon-button size="s" name="close" label="Close panel" data-action="dismiss"></tp-icon-button>
 </div>
 <output data-search-message></output><div data-matches></div>
 ${
		this.routing
			? `<p>Click the map or choose an address to add stops. Drag a marker to move it.</p>
 ${this.host.querySelector(":scope > dl") ? '<tp-button size="s" outlined data-action="use-markers">Use map locations</tp-button>' : ""}
 <ol data-stops></ol>
 <div class="tp-map-route-actions">
 <tp-radio-list label="Travel" label-position="start" orientation="horizontal" value="${modes.indexOf(this.host.routing) + 1}"><ul><li>Car</li><li>Bike</li><li>Walk</li></ul></tp-radio-list>
 <tp-button size="s" variant="brand" data-action="calculate">Calculate route</tp-button>
 <tp-icon-button size="s" name="arrow-up" label="Reverse stops" data-action="reverse"></tp-icon-button>
 <tp-icon-button size="s" name="file-download" label="Download GPX" data-action="gpx"></tp-icon-button>
 <tp-icon-button size="s" name="delete-outline" label="Clear route" data-action="reset-route"></tp-icon-button>
 </div><output data-route-message></output>`
			: ""
}
 <small>Search: <a href="https://photon.komoot.io/">Photon</a> · ${this.routing ? `${routeCredit} · ` : ""}${attribution}</small>`;
		const field = panel.querySelector("tp-textfield");
		if (!field) return;
		field.value = this.query;
		field.addEventListener("input", () => {
			this.query = field.value;
			this.searchRequest?.abort();
			this.searchRequest = null;
			this.matches = [];
			this.searchMessage = "";
			this.showMatches();
		});
		const search = () => void this.host.searchAddress(field.value);
		field.addEventListener("keydown", (event) => {
			if (event.key === "Enter" && !event.isComposing) {
				event.preventDefault();
				search();
			}
		});
		panel.addEventListener("keydown", (event) => {
			if (event.key === "Escape") this.host.closePlanner();
		});
		const listen = (action: string, callback: () => void) =>
			panel
				.querySelector(`[data-action="${action}"]`)
				?.addEventListener("click", callback);
		listen("find", search);
		listen("clear-search", () => this.host.clearSearch());
		listen("use-markers", () => this.host.useMapWaypoints());
		listen("dismiss", () => this.host.closePlanner());
		listen("calculate", () => void this.host.calculateRoute());
		listen("reverse", () => this.host.reverseRoute());
		listen("reset-route", () => this.host.clearRoute());
		listen("gpx", () => void this.host.exportRoute());
		const radio = panel.querySelector("tp-radio-list");
		radio?.addEventListener("tp-radio-list-change", () => {
			const mode = modes[Number(radio.value) - 1];
			if (mode && mode !== this.host.routing) this.host.routing = mode;
		});
		this.host.querySelector(".tp-map-viewport")?.before(panel);
		this.reflectMode();
		this.refresh();
		field.focus({ preventScroll: true });
	}
	private showMatches() {
		const list = this.panel?.querySelector("[data-matches]");
		const status = this.panel?.querySelector("output[data-search-message]");
		if (!list || !status) return;
		status.textContent = this.searchMessage;
		list.replaceChildren();
		for (const [i, item] of this.matches.entries()) {
			const button = document.createElement("tp-button");
			button.setAttribute("size", "s");
			button.setAttribute("outlined", "");
			button.textContent = label(item);
			button.addEventListener("click", () => this.host.selectAddress(i));
			list.append(button);
		}
	}
	clearSearch() {
		this.searchRequest?.abort();
		this.searchRequest = null;
		this.query = "";
		this.matches = [];
		this.searchMessage = "";
		this.result = null;
		const field = this.panel?.querySelector("tp-textfield");
		if (field) field.value = "";
		this.showMatches();
		this.draw();
	}
	async search(query: string): Promise<MapLocation[]> {
		this.searchRequest?.abort();
		this.searchRequest = null;
		this.query = query.trim();
		this.matches = [];
		this.searchMessage = this.query
			? "Searching…"
			: "Enter an address or place.";
		this.showMatches();
		if (!this.query) return [];
		const request = new AbortController();
		this.searchRequest = request;
		try {
			const matches = await findAddresses(
				this.host.geocoder,
				this.query,
				request.signal,
			);
			if (request.signal.aborted) return [];
			this.matches = matches;
			this.searchMessage = matches.length ? "" : "No matching address.";
			this.host.dispatchEvent(
				new CustomEvent("tp-map-search-results", {
					bubbles: true,
					detail: { results: structuredClone(matches) },
				}),
			);
			return structuredClone(matches);
		} catch (error) {
			if (!request.signal.aborted)
				this.searchMessage =
					error instanceof Error ? error.message : "Address search failed.";
			return [];
		} finally {
			if (this.searchRequest === request) {
				this.searchRequest = null;
				this.showMatches();
			}
		}
	}
	select(index: number) {
		const item = this.matches[index];
		if (!item) return;
		this.matches = [];
		this.searchMessage = "";
		this.query = "";
		const field = this.panel?.querySelector("tp-textfield");
		if (field) field.value = "";
		this.showMatches();
		this.map?.setView(this.displayPoint(item.lat, item.lon), 15);
		if (this.routing) {
			this.host.addWaypoint(item.lat, item.lon, item.title);
			field?.focus({ preventScroll: true });
		} else {
			this.result = item;
			this.draw();
		}
	}
	invalidate() {
		this.routeRequest?.abort();
		this.routeRequest = null;
		this.route = null;
		this.routeMessage = "";
		this.refresh();
		this.draw();
	}
	replace(stops: MapLocation[]) {
		if (!stops.every((p) => validPoint(p.lat, p.lon)))
			throw new RangeError("Invalid route waypoint.");
		this.stops = structuredClone(stops);
		this.result = null;
		this.invalidate();
		this.host.dispatchEvent(
			new CustomEvent("tp-map-waypoints-change", {
				bubbles: true,
				detail: { waypoints: this.waypoints },
			}),
		);
	}
	private refresh() {
		const list = this.panel?.querySelector("[data-stops]");
		const status = this.panel?.querySelector("output[data-route-message]");
		if (!list || !status) return;
		list.replaceChildren();
		const radio = this.panel?.querySelector("tp-radio-list");
		if (radio && radio.value !== String(modes.indexOf(this.host.routing) + 1))
			radio.value = String(modes.indexOf(this.host.routing) + 1);
		for (const [index, stop] of this.stops.entries()) {
			const row = document.createElement("li");
			const name = document.createElement("span");
			name.textContent = label(stop);
			row.append(name);
			const control = (icon: string, title: string, action: () => void) => {
				const button = document.createElement("tp-icon-button");
				button.setAttribute("size", "xs");
				button.setAttribute("name", icon);
				button.setAttribute("label", title);
				button.addEventListener("click", action);
				row.append(button);
			};
			if (index)
				control("arrow-up", "Move stop up", () =>
					this.host.reorderWaypoint(index, index - 1),
				);
			control("close", "Remove stop", () => this.host.removeWaypoint(index));
			list.append(row);
		}
		const disable = (key: string, state: boolean) =>
			this.panel
				?.querySelector(`[data-action="${key}"]`)
				?.toggleAttribute("disabled", state);
		disable("calculate", this.stops.length < 2 || !!this.routeRequest);
		disable("reverse", this.stops.length < 2);
		disable("reset-route", !this.stops.length);
		disable("gpx", !this.route);
		status.textContent = this.routeMessage;
	}
	private draw() {
		const L = this.L,
			map = this.map;
		this.host
			.querySelector('[data-action="fit"]')
			?.toggleAttribute(
				"hidden",
				!this.hasLocations && !this.host.hasMapContent,
			);
		this.layer?.clearLayers();
		if (!map || !L || (!this.stops.length && !this.result && !this.route))
			return;
		this.layer ??= L.layerGroup().addTo(map);
		if (this.route)
			L.polyline(this.routePoints(), {
				color: "var(--tp-map-route-color, #2458cf)",
				weight: 5,
				opacity: 0.88,
				interactive: false,
				attribution: `${routeCredit} · ${attribution}`,
			}).addTo(this.layer);
		for (const [i, p] of this.stops.entries()) {
			const marker = L.marker(this.displayPoint(p.lat, p.lon), {
				draggable: true,
				title: label(p),
				icon: L.divIcon({
					className: "tp-map-stop",
					html: String(i + 1),
					iconSize: [24, 24],
				}),
			}).addTo(this.layer);
			marker.on("dragend", () => {
				const { lat, lng } = marker.getLatLng().wrap();
				this.host.moveWaypoint(i, lat, lng);
			});
		}
		if (this.result) {
			const { lat, lon, title } = this.result;
			const tag = document.createElement("span");
			tag.textContent = title;
			L.marker(this.displayPoint(lat, lon), {
				icon: L.divIcon({ className: "tp-map-dot", iconSize: [12, 12] }),
				title,
				attribution,
			})
				.addTo(this.layer)
				.bindPopup(tag)
				.openPopup();
		}
	}
	async calculate(): Promise<MapRoute | null> {
		if (this.stops.length < 2) return null;
		this.invalidate();
		const request = new AbortController();
		this.routeRequest = request;
		this.routeMessage = "Calculating…";
		this.refresh();
		try {
			const route = await fetchRoute(
				this.host.router,
				this.host.routing,
				this.stops,
				request.signal,
			);
			if (request.signal.aborted) return null;
			this.route = route;
			this.routeMessage = summary(route, this.stops);
			this.draw();
			this.map?.fitBounds(this.fitPoints(), {
				padding: [28, 28],
				maxZoom: 16,
				animate: false,
			});
			this.host.dispatchEvent(
				new CustomEvent("tp-map-route", {
					bubbles: true,
					detail: { route: this.itinerary },
				}),
			);
			return this.itinerary;
		} catch (error) {
			if (!request.signal.aborted)
				this.routeMessage =
					error instanceof Error ? error.message : "Route calculation failed.";
			return null;
		} finally {
			if (this.routeRequest === request) {
				this.routeRequest = null;
				this.refresh();
			}
		}
	}
	async save() {
		if (!this.route) return;
		const blob = new Blob([routeGpx(this.route)], {
			type: "application/gpx+xml",
		});
		try {
			const target = await chooseSaveTarget({
				suggestedName: "route.gpx",
				description: "GPS Exchange Format",
				extension: ".gpx",
				mimeType: blob.type,
			});
			if (target) await saveBlob(blob, target);
		} catch {
			this.routeMessage = "Unable to save the route.";
			this.refresh();
		}
	}
}
