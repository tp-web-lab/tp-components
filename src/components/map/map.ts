/** @module components/map */

import { reportToolLoaded } from "@tp/tp-utilities";
import type { MapGlobe } from "./globe.js";
// tp-docgen:dependencies:start
/**
 * @tp-dependency tp-base
 * @summary Shared base class for tp-* components.
 */
/**
 * @tp-dependency tp-button
 * @summary Button component that supports native button and link rendering.
 */
/**
 * @tp-dependency tp-callout
 * @summary Callout component for highlighted contextual content.
 */
/**
 * @tp-dependency tp-divider
 * @summary Visual separator for menus, dropdowns, toolbars, and layouts.
 */
/**
 * @tp-dependency tp-fullscreen
 * @summary Fullscreen controller button.
 */
/**
 * @tp-dependency tp-icon-button
 * @summary Accessible icon button component.
 */
/**
 * @tp-dependency tp-radio-list
 * @summary Transforms a list into a group of radio buttons.
 */
/**
 * @tp-dependency tp-textfield
 * @summary Single-line and automatically growing multiline text field.
 */
/**
 * @tp-dependency tp-toolbar
 * @summary Sticky toolbar with start / center / end sections,
 */
/**
 * @tp-dependency tp-xy-plot
 * @summary XY graph rendering component.
 */
/**
 * @credit tp-utilities https://www.npmjs.com/package/@tp/tp-utilities
 * @summary Shared parsers, games and rendering utilities.
 */
/**
 * @credit D3 Geo https://d3js.org/d3-geo
 * @summary Orthographic projection and spherical geometry for the world globe.
 */
/**
 * @credit Leaflet https://leafletjs.com/
 * @summary Interactive geographic maps.
 */
/**
 * @credit OpenStreetMap https://www.openstreetmap.org/copyright
 * @summary Map tiles and geographic data; attribution required.
 */
// tp-docgen:dependencies:end

import type {
	LayerGroup,
	Map as LeafletMap,
	Marker,
	Polygon,
	Polyline,
	TileLayer,
	Tooltip,
} from "leaflet";
import markerUrl from "leaflet/dist/images/marker-icon.png";
import markerRetinaUrl from "leaflet/dist/images/marker-icon-2x.png";
import markerShadowUrl from "leaflet/dist/images/marker-shadow.png";
import leafletStyle from "leaflet/dist/leaflet.css?inline";
import { TpDeclarativeTextSource } from "../../utilities/declarative-text-source.js";
import { type TpComponentStyle, TpRenderable } from "../base/base.js";
import {
	drawingLabel,
	type MapDrawing,
	type MapPoint,
	type MapTool,
	minimumPoints,
	needsFinish,
	renderDrawing,
	validPoint,
} from "./drawings.js";
import {
	elevationStatistics,
	type GpxData,
	type MapLocation,
	parseGpx,
} from "./gpx.js";
import { type MapUserMarker, markerCard, markerEditor } from "./map-markers.js";
import { MapPlanner } from "./map-planner.js";
import {
	type MapRoute,
	osrmUrl,
	photonUrl,
	type RoutingProfile,
} from "./map-services.js";
import {
	basemapLabels,
	createMapToolbar,
	type MapSeason,
	seasons,
	syncBasemapChoice,
	syncSeasonChoice,
	tools,
} from "./map-toolbar.js";
import "../icon-button/icon-button.js";
import "../callout/callout.js";
import "../xy-plot/xy-plot.js";
import {
	loadBasemap,
	type MapBasemap,
	regionalLongitude,
	resolveBasemap,
} from "./basemaps.js";
import style from "./map.css?inline";
import { type MapRegion, parseRegions } from "./regions.js";

type MapEdit = { drawings: MapDrawing[]; markers: MapUserMarker[] };

/**
 * The custom `<tp-map>` element displays an interactive map with GeoJSON regions, markers and GPX tracks.
 *
 * @summary Displays an interactive map with GeoJSON regions, markers and GPX tracks.
 * @tagname tp-map
 * @attr {number} lat = 48.8566 - Latitude of the configured location, between -90 and 90.
 * @attr {number} lon = 2.3522 - Longitude of the configured location, between -180 and 180.
 * @attr {number} zoom = 13 - Zoom level from 0 to 19. The world map allows levels down to -2 to fit narrow screens.
 * @attr {string} title = "" - Accessible map name and optional marker popup text.
 * @attr {boolean} marker = false - Shows a marker at the configured coordinates when no location list is supplied.
 * @attr {boolean} fit-markers = false - Fits the viewport to the markers when their locations change or fitting is enabled.
 * @attr {boolean} fit-content = false - Fits markers, GeoJSON regions and GPX geometry together; takes precedence over fit-markers.
 * @attr {string} src = "" - URL of a GPX file or polygon GeoJSON FeatureCollection.
 * @attr {"osm" | "silent" | "world" | "europe" | "africa" | "america" | "asia" | "oceania" | "middle-east"} basemap = "osm" - Use osm for tiles, silent for a blank canvas, world for a planisphere or a region for a local outline map.
 * @attr {string} toolbar = null - Omit for no controls, leave empty for all tools or list basemap, navigation, search, routing, markers, draw, measure, annotations and history. Every toolbar includes fullscreen. Use fullscreen alone for just that button.
 * @attr {string} geocoder = "https://photon.komoot.io/api/" - Photon search endpoint.
 * @attr {string} router = "https://routing.openstreetmap.de/routed-{profile}/route/v1/driving" - OSRM URL prefix before waypoint coordinates.
 * @attr {"driving" | "cycling" | "walking"} routing = "driving" - Travel mode for the next route.
 * @event tp-map-search-results Emitted after an address search completes.
 * @eventdetail tp-map-search-results { results: MapLocation[] }
 * @event tp-map-waypoints-change Emitted when route stops change.
 * @eventdetail tp-map-waypoints-change { waypoints: MapLocation[] }
 * @event tp-map-route Emitted after a route is calculated.
 * @eventdetail tp-map-route { route: MapRoute }
 * @cssprop [--tp-map-route-color=#2458cf] Stroke color of the computed route and fill of its numbered stops.
 * @event tp-map-markers-change Emitted after editing, undoing or redoing interactive pins.
 * @eventdetail tp-map-markers-change { markers: MapUserMarker[] }
 * @event tp-map-drawings-change Fired after creating, editing, removing, undoing or redoing drawings.
 * @eventdetail tp-map-drawings-change { drawings: MapDrawing[] }
 * @keyboard {Enter} Search from the address field or finish a line or polygon on the focused map.
 * @keyboard {Mod+Z / Mod+Shift+Z} Undo or redo a drawing on the focused map.
 * @attr {"pin" | "dot"} marker-style = "pin" - Render standard pins or small dots for closely spaced markers.
 * @attr {"flat" | "globe"} projection = "flat" - Show the world as a planisphere or a rotating orthographic globe.
 * @attr {"none" | "march" | "june" | "september" | "december"} season = "none" - Shade the night hemisphere at an equinox or solstice on the globe.
 * @attr {boolean} rotating = false - Rotate the globe automatically.
 * @attr {boolean} parallels = false - Show the equator, tropics, polar circles and the 0° and 180° meridians on the globe.
 * @attr {boolean} graticule = false - Show parallels and meridians on the globe.
 * @attr {boolean} region-info = false - Show selected region names and IDs on hover or focus.
 * @attr {boolean} selectable = false - Enable pointer and keyboard selection of GeoJSON regions.
 * @event tp-map-features-load Fired after all GeoJSON regions are drawn.
 * @event tp-map-feature-select Fired when a region changes selection.
 * @eventdetail tp-map-feature-select { id: string; selected: boolean }
 * @attr {boolean} elevation-profile = false - Shows GPX altitude in metres against cumulative distance in kilometres below the map.
 * @accessibility Uses named tp-icon-button controls and a keyboard-focusable map region; preserves visible OpenStreetMap attribution.
 * @accessibilityresponsibility Provide meaningful location text alongside the map; do not rely on geography or a marker alone.
 * @cssprop [--tp-map-drawing-color=#a02b70] Stroke and handle color of drawings.
 * @cssprop [--tp-map-button-size=1.75rem] Toolbar button size.
 * @cssprop [--tp-map-icon-size=1rem] Toolbar icon size.
 * @cssprop [--tp-map-greenwich=#7d42be] Stroke of the 0° and 180° meridians on the globe.
 * @cssprop [--tp-map-equator=#c52641] Equator stroke on the globe.
 * @cssprop [--tp-map-tropics=#be6300] Stroke of both tropics.
 * @cssprop [--tp-map-polar-circles=#1673bd] Stroke of both polar circles.
 * @cssprop [--tp-map-night=#081635a6] Night overlay on the globe.
 * @cssprop [--tp-map-water=#dceff6] Background of a silent map.
 * @cssprop [--tp-map-land=#fffdf6] Fill for GeoJSON regions.
 * @cssprop [--tp-map-border=#526f80] Boundary color for GeoJSON regions.
 * @cssprop [--tp-map-hover=#ffd78b] Fill for hovered and focused regions.
 * @cssprop [--tp-map-selected=#158572] Fill for selected regions.
 * @keyboard {Arrow keys} Pans the focused map or rotates the globe.
 * @keyboard {+ / -} Zooms the focused map in or out.
 * @keyboard {Enter / Space} Activates toolbar buttons or toggles a focused selectable region. Enter opens a focused marker popup.
 * @keyboard {Escape} Cancels a marker edit, closes the planner, cancels the current drawing tool or closes a popup.
 *  @cssprop [--tp-map-height=24rem] Height of the map viewport, with a minimum of 10rem.
 * @cssprop [--tp-map-width=100%] Preferred width of the map viewport and elevation profile, limited by the container width.
 * @example
 * <tp-map lat="48.3904" lon="-4.4861" zoom="13" title="Brest, Brittany, France" marker="" toolbar=""></tp-map>
 */
export class TpMap extends TpRenderable {
	protected static override readonly componentStyle: TpComponentStyle = [
		{ id: "tp-leaflet-styles", cssText: leafletStyle },
		{ id: "tp-map-styles", cssText: style },
	];

	/** Current Leaflet map instance, removed on disconnection. */
	private map: LeafletMap | null = null;
	private leaflet: typeof import("leaflet") | null = null;
	private drawingLayer: LayerGroup | null = null;
	private activeTool: MapTool = "pan";
	private vertices: MapPoint[] = [];
	private overlays: MapDrawing[] = [];
	private userMarkers: MapUserMarker[] = [];
	private userPins: Marker[] = [];
	private draftPin: Marker | null = null;
	private past: MapEdit[] = [];
	private future: MapEdit[] = [];
	private readonly planner = new MapPlanner(this);
	/** Photon search endpoint. */
	public get geocoder(): string {
		return this.getAttribute("geocoder")?.trim() || photonUrl;
	}
	public set geocoder(value: string) {
		this.setAttribute("geocoder", value);
	}
	/** OSRM route URL prefix. The optional profile token selects car, bike or foot. */
	public get router(): string {
		return this.getAttribute("router")?.trim() || osrmUrl;
	}
	public set router(value: string) {
		this.setAttribute("router", value);
	}
	/** Transport profile for subsequent route requests. */
	public get routing(): RoutingProfile {
		const value = this.getAttribute("routing");
		return value === "walking" || value === "cycling" ? value : "driving";
	}
	public set routing(value: RoutingProfile) {
		this.setAttribute("routing", value);
	}
	/** Ordered snapshot of the route stops. */
	public get waypoints(): MapLocation[] {
		return this.planner.waypoints;
	}
	/** Most recent valid route, or null until calculated. */
	public get route(): MapRoute | null {
		return this.planner.itinerary;
	}
	/** Open or close the address search panel. */
	public toggleSearch(): void {
		this.planner.toggle("search");
	}
	/** Open or close the route planner, retaining the current waypoints. */
	public toggleRouting(): void {
		this.planner.toggle("routing");
	}
	/** Close the search or route panel and return clicks to the map. */
	public closePlanner(): void {
		this.planner.close();
	}
	/** Search for up to five places on explicit request. */
	public searchAddress(query: string): Promise<MapLocation[]> {
		return this.planner.search(query);
	}
	/** Remove the search query, results and address pin without changing the route. */
	public clearSearch(): void {
		this.planner.clearSearch();
	}
	/** Use the authored list of named locations as ordered route stops. */
	public useMapWaypoints(): void {
		if (this.querySelector(":scope > dl"))
			this.setWaypoints(this.readLocations());
	}
	/** Whether the map has geometry to frame independently of the planner. @internal */
	public get hasMapContent(): boolean {
		return !!(
			this.regions.length ||
			this.overlays.length ||
			this.gpx ||
			this.pins.length ||
			this.userMarkers.length
		);
	}
	/** Center on a search result and append it as a stop when planning a route. */
	public selectAddress(index: number): void {
		this.planner.select(index);
	}
	/** Replace all stops using decimal degrees. */
	public setWaypoints(stops: MapLocation[]): void {
		this.planner.replace(stops);
	}
	/** Append a named stop or an unnamed location picked on the map. */
	public addWaypoint(lat: number, lon: number, title = ""): void {
		this.setWaypoints([...this.waypoints, { lat, lon, title }]);
	}
	/** Relocate a stop and discard its previous address. */
	public moveWaypoint(index: number, lat: number, lon: number): void {
		const stops = this.waypoints;
		if (!stops[index]) return;
		stops[index] = { lat, lon, title: "" };
		this.setWaypoints(stops);
	}
	/** Move a stop to another zero-based position in the route. */
	public reorderWaypoint(index: number, to: number): void {
		const stops = this.waypoints;
		if (!stops[index] || !stops[to] || index === to) return;
		const [stop] = stops.splice(index, 1);
		if (stop) stops.splice(to, 0, stop);
		this.setWaypoints(stops);
	}
	/** Remove a stop at a zero-based index. */
	public removeWaypoint(index: number): void {
		const stops = this.waypoints;
		if (!stops[index]) return;
		stops.splice(index, 1);
		this.setWaypoints(stops);
	}
	/** Reverse the starting point, destination and intermediate stops. */
	public reverseRoute(): void {
		if (this.waypoints.length > 1) this.setWaypoints(this.waypoints.reverse());
	}
	/** Clear route overlays without changing drawings or source files. */
	public clearRoute(): void {
		this.setWaypoints([]);
	}
	/** Request a route for the current stops. Returns null when cancelled or unavailable. */
	public calculateRoute(): Promise<MapRoute | null> {
		return this.planner.calculate();
	}
	/** Save the computed geometry as a GPX track. */
	public exportRoute(): Promise<void> {
		return this.planner.save();
	}
	private globe?: MapGlobe;
	private globeRotation = 0;
	private globeCenter: [number, number] = [20, 0];
	private globeToolbar = false;
	private featuresReady = false;
	/** Effective projection. Only the world basemap supports the globe. */
	public get projection(): "flat" | "globe" {
		return this.basemap === "world" &&
			this.getAttribute("projection") === "globe"
			? "globe"
			: "flat";
	}
	public set projection(value: "flat" | "globe") {
		this.setAttribute("projection", value);
	}
	/** Switch the world between flat and orthographic views. */
	public toggleProjection(): void {
		if (this.basemap === "world")
			this.projection = this.projection === "flat" ? "globe" : "flat";
	}
	/** Point the globe at a latitude and longitude in degrees. */
	public rotateTo(lat: number, lon: number): void {
		if (!validPoint(lat, lon)) throw new RangeError("Invalid globe center.");
		this.globeCenter = [lat, lon];
		this.globe?.turn(lat, lon);
	}
	/** Seasonal lighting on the globe. */
	public get season(): MapSeason {
		const value = this.getAttribute("season")?.trim().toLowerCase();
		return value && Object.hasOwn(seasons, value)
			? (value as MapSeason)
			: "none";
	}
	public set season(value: MapSeason) {
		this.setAttribute("season", value);
	}
	/** Choose a solstice or equinox by month or disable night shading with none. */
	public setSeason(value: MapSeason): void {
		this.season = value;
	}
	/** Automatic eastward rotation of the globe. */
	public get rotating(): boolean {
		return this.hasAttribute("rotating");
	}
	public set rotating(value: boolean) {
		this.toggleAttribute("rotating", value);
	}
	/** Start or stop automatic globe rotation. */
	public toggleRotation(): void {
		this.rotating = !this.rotating;
	}
	/** Visibility of the geographic grid on the globe. */
	public get graticule(): boolean {
		return this.hasAttribute("graticule");
	}
	public set graticule(value: boolean) {
		this.toggleAttribute("graticule", value);
	}
	/** Show or hide globe meridians and parallels. */
	public toggleGraticule(): void {
		this.graticule = !this.graticule;
	}
	/** Visibility of the five major parallels and the 0° and 180° meridians on the globe. */
	public get parallels(): boolean {
		return this.hasAttribute("parallels");
	}
	public set parallels(value: boolean) {
		this.toggleAttribute("parallels", value);
	}
	/** Show or hide the equator, tropics, polar circles and the 0° and 180° meridians independently of the grid. */
	public toggleParallels(): void {
		this.parallels = !this.parallels;
	}
	private toolbarValue: string | null = null;
	/** Visible groups, or null when the toolbar is omitted. */
	public get toolbar(): string | null {
		return this.getAttribute("toolbar");
	}
	public set toolbar(value: string | null) {
		if (value === null) this.removeAttribute("toolbar");
		else this.setAttribute("toolbar", value);
	}
	/** Snapshot of interactive pins in creation order. Source markers are excluded. */
	public get markers(): MapUserMarker[] {
		return structuredClone(this.userMarkers);
	}

	/** Start an unsaved pin at the given coordinates. */
	public startMarker(lat: number, lon: number): void {
		if (!validPoint(lat, lon) || !this.viewport || !this.leaflet || !this.map)
			return;
		this.selectTool("pan");
		this.draftPin = this.leaflet
			.marker([lat, regionalLongitude(this.basemap, lon)], {
				icon: this.pinIcon(this.leaflet),
				interactive: false,
				keyboard: false,
				opacity: 0.65,
			})
			.addTo(this.map);
		this.showMarkerEditor({ lat, lon, title: "", description: "" });
	}
	/** Open the title and description editor for a zero-based interactive pin. */
	public editMarker(index: number): void {
		const item = this.userMarkers[index];
		if (!item || !this.viewport) return;
		this.selectTool("pan");
		this.showMarkerEditor(item, index);
	}
	private showMarkerEditor(item: MapUserMarker, index?: number) {
		this.map?.closePopup();
		const panel = markerEditor(this, item, index);
		this.viewport?.before(panel);
		panel.querySelector("tp-textfield")?.focus();
	}
	/** Discard the marker draft without changing history. */
	public cancelMarker(): void {
		this.draftPin?.remove();
		this.draftPin = null;
		const panel = this.querySelector(":scope > .tp-map-marker-editor");
		if (panel?.contains(this.ownerDocument.activeElement))
			this.viewport?.focus({ preventScroll: true });
		panel?.remove();
	}
	/** Add a draggable pin. Coordinates use decimal degrees and text is plain. */
	public addMarker(
		lat: number,
		lon: number,
		title = "",
		description = "",
	): void {
		if (!validPoint(lat, lon)) return;
		this.commit(this.overlays, [
			...this.userMarkers,
			{ lat, lon, title: title.trim(), description: description.trim() },
		]);
	}
	/** Move an interactive pin by zero-based index. */
	public moveMarker(index: number, lat: number, lon: number): void {
		const item = this.userMarkers[index];
		if (
			!item ||
			!validPoint(lat, lon) ||
			(item.lat === lat && item.lon === lon)
		)
			return;
		this.replaceMarker(index, { ...item, lat, lon });
	}
	/** Rename a pin and optionally replace its description. */
	public updateMarker(
		index: number,
		title: string,
		description?: string,
	): void {
		const item = this.userMarkers[index];
		if (!item) return;
		const next = {
			...item,
			title: title.trim(),
			description: description?.trim() ?? item.description,
		};
		if (next.title === item.title && next.description === item.description) {
			this.cancelMarker();
			return;
		}
		this.replaceMarker(index, next);
	}
	private replaceMarker(index: number, item: MapUserMarker) {
		const markers = this.userMarkers.slice();
		markers[index] = item;
		this.commit(this.overlays, markers);
	}
	/** Delete a single interactive pin by zero-based index. */
	public removeMarker(index: number): void {
		if (this.userMarkers[index])
			this.commit(
				this.overlays,
				this.userMarkers.filter((_, i) => i !== index),
			);
	}
	/** Clear all interactive pins in one undoable operation. */
	public clearMarkers(): void {
		this.cancelMarker();
		if (this.userMarkers.length) this.commit(this.overlays, []);
	}
	/** Show a user pin's popup. Indices refer to markers, independently of openMarker(). */
	public openUserMarker(index: number): void {
		const pin = this.userPins[index];
		if (!pin || !this.map) return;
		if (!this.map.getBounds().contains(pin.getLatLng()))
			this.map.panTo(pin.getLatLng(), { animate: false });
		pin.openPopup();
	}
	/** Append an independent copy of the pin as a named route stop. */
	public addMarkerToRoute(index: number): void {
		const item = this.userMarkers[index];
		if (!item) return;
		this.map?.closePopup();
		if (!this.planner.routing) this.toggleRouting();
		this.addWaypoint(item.lat, item.lon, item.title);
	}
	private pinIcon(L: typeof import("leaflet"), className = "") {
		return L.icon({
			className,
			iconUrl: markerUrl,
			iconRetinaUrl: markerRetinaUrl,
			shadowUrl: markerShadowUrl,
			iconSize: [25, 41],
			iconAnchor: [12, 41],
			popupAnchor: [1, -34],
			shadowSize: [41, 41],
		});
	}
	private renderUserMarkers() {
		const L = this.leaflet,
			map = this.map;
		if (!L || !map) return;
		for (const pin of this.userPins) pin.remove();
		this.userPins = this.userMarkers.map((item, index) => {
			const title = item.title || "Marker";
			const pin = L.marker(
				[item.lat, regionalLongitude(this.basemap, item.lon)],
				{
					title,
					alt: title,
					draggable: true,
					icon: this.pinIcon(L, "tp-map-user-pin"),
				},
			).addTo(map);
			pin.bindPopup(() => markerCard(this, index, item));
			pin.on("dragend", () => {
				const { lat, lng } = pin.getLatLng().wrap();
				this.moveMarker(index, lat, lng);
			});
			return pin;
		});
	}

	/** Active map tool. */
	public get tool(): MapTool {
		return this.activeTool;
	}
	/** Snapshot of user drawings in creation order, with coordinates in latitude, longitude order. */
	public get drawings(): MapDrawing[] {
		return structuredClone(this.overlays);
	}
	/** Starts a tool and discards any unfinished vertices. */
	public selectTool(tool: MapTool): void {
		if (!Object.hasOwn(tools, tool)) throw new RangeError("Unknown map tool.");
		if (this.querySelector(".tp-map-planner")) this.closePlanner();
		this.cancelMarker();
		this.activeTool = tool;
		this.vertices = [];
		this.updateDrawings();
		if (tool === "text")
			this.querySelector(".tp-map-controls")
				?.querySelector("tp-textfield")
				?.focus();
	}
	/** Places a vertex. Pins open an editor. Single points and two-point measurements finish automatically. */
	public addDrawingPoint(lat: number, lon: number, text?: string): void {
		const kind = this.tool;
		if (
			kind === "pan" ||
			kind === "erase" ||
			kind === "edit" ||
			!validPoint(lat, lon)
		)
			return;
		if (kind === "marker") {
			this.startMarker(lat, lon);
			return;
		}
		if (kind === "text") {
			const label = (
				text ??
				this.querySelector(".tp-map-controls")?.querySelector("tp-textfield")
					?.value ??
				""
			).trim();
			if (!label) {
				this.querySelector(".tp-map-controls")
					?.querySelector("tp-textfield")
					?.focus();
				return;
			}
			this.commit([
				...this.overlays,
				{ kind, points: [[lat, lon]], text: label },
			]);
			return;
		}
		const previous = this.vertices.at(-1);
		if (previous && previous[0] === lat && previous[1] === lon) return;
		this.vertices.push([lat, lon]);
		if (!needsFinish(kind) && this.vertices.length >= minimumPoints(kind))
			this.finishDrawing();
		else this.updateDrawings();
	}
	/** Completes a line, path or polygon after its minimum vertex count is reached. */
	public finishDrawing(): void {
		const kind = this.tool;
		if (
			kind === "pan" ||
			kind === "edit" ||
			kind === "erase" ||
			kind === "marker" ||
			this.vertices.length < minimumPoints(kind)
		)
			return;
		this.commit([...this.overlays, { kind, points: this.vertices }]);
	}
	/** Drops the draft and returns to map navigation. */
	public cancelDrawing(): void {
		this.selectTool("pan");
	}
	/** Moves a vertex and recalculates the associated measurement. Indices are zero-based. */
	public moveDrawingPoint(
		index: number,
		vertex: number,
		lat: number,
		lon: number,
	): void {
		const item = this.overlays[index];
		if (!item?.points[vertex] || !validPoint(lat, lon)) return;
		const points = item.points.slice();
		points[vertex] = [lat, lon];
		const next = this.overlays.slice();
		next[index] = { ...item, points };
		this.commit(next);
	}
	/** Erases one user drawing by zero-based index. */
	public removeDrawing(index: number): void {
		if (this.overlays[index])
			this.commit(this.overlays.filter((_, i) => i !== index));
	}
	/** Clears only user overlays. Authored markers, GPX tracks and GeoJSON remain. */
	public clearDrawings(): void {
		if (this.overlays.length) this.commit([]);
		else this.cancelDrawing();
	}
	/** Removes the latest pending vertex, or reverses the last committed edit. */
	public undo(): void {
		if (this.vertices.length) {
			this.vertices.pop();
			this.updateDrawings();
			return;
		}
		const previous = this.past.pop();
		if (!previous) return;
		this.future.push(this.snapshot());
		this.applyEdit(previous);
	}
	/** Reapplies the last undone edit when there is no unfinished drawing. */
	public redo(): void {
		if (this.vertices.length) return;
		const next = this.future.pop();
		if (!next) return;
		this.past.push(this.snapshot());
		this.applyEdit(next);
	}
	private snapshot(): MapEdit {
		return { drawings: this.overlays, markers: this.userMarkers };
	}
	private commit(drawings: MapDrawing[], markers = this.userMarkers): void {
		this.past.push(this.snapshot());
		this.future = [];
		this.applyEdit({ drawings, markers });
	}
	private applyEdit(next: MapEdit): void {
		const changed = next.markers !== this.userMarkers;
		this.overlays = next.drawings;
		this.userMarkers = next.markers;
		this.vertices = [];
		if (changed) {
			this.cancelMarker();
			this.renderUserMarkers();
			if (this.globe || this.fitMarkers || this.fitContent) this.schedule();
		}
		this.updateDrawings();
		if (changed) {
			this.dispatchEvent(
				new CustomEvent("tp-map-markers-change", {
					bubbles: true,
					detail: { markers: this.markers },
				}),
			);
			return;
		}
		this.dispatchEvent(
			new CustomEvent("tp-map-drawings-change", {
				bubbles: true,
				detail: { drawings: this.drawings },
			}),
		);
	}
	private updateDrawings(): void {
		const tool = this.tool;
		const creating = tool !== "pan" && tool !== "edit" && tool !== "erase";
		const pending =
			creating && tool !== "marker" && this.vertices.length
				? { kind: tool, points: this.vertices }
				: null;
		const viewport = this.viewport;
		if (viewport) {
			viewport.dataset.tool = tool;
			if (tool === "pan") this.map?.doubleClickZoom?.enable();
			else this.map?.doubleClickZoom?.disable();
		}
		const controls = this.querySelector(".tp-map-controls");
		if (controls) {
			controls
				.querySelector('[data-action="fit"]')
				?.toggleAttribute(
					"hidden",
					this.projection !== "globe" &&
						!this.hasMapContent &&
						!this.planner.hasLocations,
				);
			for (const button of controls.querySelectorAll<HTMLElement>(
				"[data-tool]",
			)) {
				const active = button.dataset.tool === tool;
				button.setAttribute("aria-pressed", String(active));
				button.setAttribute("variant", active ? "brand" : "neutral");
			}
			const input = controls.querySelector("tp-textfield");
			if (input) input.hidden = tool !== "text";
			const status = controls.querySelector("output");
			if (status) {
				const value = pending ? drawingLabel(pending) : "";
				status.textContent = [tools[tool][3], value].filter(Boolean).join(" ");
				status.hidden = tool === "pan";
			}
			const disabled: Record<string, boolean> = {
				finish:
					!pending ||
					!needsFinish(pending.kind) ||
					pending.points.length < minimumPoints(pending.kind),
				cancel: tool === "pan",
				undo: !this.past.length && !pending,
				redo: !this.future.length || !!pending,
				"clear-drawings": !this.overlays.length,
			};
			for (const [name, off] of Object.entries(disabled))
				controls
					.querySelector(`[data-action="${name}"]`)
					?.toggleAttribute("disabled", off);
		}
		const L = this.leaflet;
		if (!this.map || !L) return;
		this.drawingLayer?.clearLayers();
		if (!this.overlays.length && !pending) return;
		this.drawingLayer ??= L.layerGroup().addTo(this.map);
		const layer = this.drawingLayer;
		for (const [index, drawing] of this.overlays.entries()) {
			renderDrawing(
				L,
				layer,
				this.basemap,
				drawing,
				tool,
				false,
				() => this.removeDrawing(index),
				(vertex, [lat, lon]) => this.moveDrawingPoint(index, vertex, lat, lon),
			);
		}
		if (pending)
			renderDrawing(
				L,
				layer,
				this.basemap,
				pending,
				tool,
				true,
				() => {},
				() => {},
			);
	}
	private onDrawingKey = (event: KeyboardEvent): void => {
		if (event.target !== this.viewport) return;
		const mod = event.ctrlKey || event.metaKey;
		if (event.key === "Escape" && this.querySelector(".tp-map-marker-editor"))
			this.cancelMarker();
		else if (event.key === "Escape" && this.querySelector(".tp-map-planner"))
			this.closePlanner();
		else if (event.key === "Escape" && this.tool !== "pan")
			this.cancelDrawing();
		else if (event.key === "Enter" && this.vertices.length)
			this.finishDrawing();
		else if (
			mod &&
			event.key.toLowerCase() === "z" &&
			(this.past.length || this.vertices.length || this.future.length)
		) {
			if (event.shiftKey) this.redo();
			else this.undo();
		} else return;
		event.preventDefault();
		event.stopPropagation();
	};
	/** Current geographic markers. */
	private pins: Marker[] = [];
	/** Rendered GPX lines, each representing a separate segment or route. */
	private paths: Polyline[] = [];
	/** Data currently represented by the elevation chart; prevents rebuilding it while panning. */
	private profileData: GpxData | null = null;
	/** Common library URL resolution and text-file loading. Also reads inline GPX or GeoJSON. */
	private readonly source = new TpDeclarativeTextSource(this, {
		scriptTypes: ["tp/geojson", "tp/gpx"],
	});
	/** Geometry from the current source, never from an obsolete response. */
	private gpx: GpxData | null = null;
	private regions: MapRegion[] = [];
	private readonly polygons = new Map<string, Polygon>();
	private readonly selection = new Set<string>();
	/** Background used for the map. Silent maps request no tiles. */
	public get basemap(): MapBasemap {
		return resolveBasemap(this.getAttribute("basemap"));
	}
	public set basemap(value:
		| MapBasemap
		| "monde"
		| "afrique"
		| "amérique"
		| "amerique"
		| "asie"
		| "océanie"
		| "oceanie"
		| "moyen-orient") {
		this.setAttribute("basemap", value);
	}
	private get regionalMap() {
		const name = this.basemap;
		return name === "osm" || name === "silent" ? null : name;
	}
	private get frameRegions(): boolean {
		return this.fitContent || (this.regionalMap !== null && !this.fitMarkers);
	}
	/** Enables interactive selection of individual regions. */
	public get selectable(): boolean {
		return this.hasAttribute("selectable");
	}
	public set selectable(value: boolean) {
		this.toggleAttribute("selectable", value);
	}
	/** Toggle region selection without clearing the selected regions. */
	public toggleSelectable(): void {
		this.selectable = !this.selectable;
	}
	/** Show information for selected regions on hover or focus. */
	public get regionInfo(): boolean {
		return this.hasAttribute("region-info");
	}
	public set regionInfo(value: boolean) {
		this.toggleAttribute("region-info", value);
	}
	/** Toggle information for selected regions. */
	public toggleRegionInfo(): void {
		this.regionInfo = !this.regionInfo;
	}
	private regionTooltip?: { id: string; tooltip: Tooltip };
	private hideRegionInfo(id?: string): void {
		if (id !== undefined && this.regionTooltip?.id !== id) return;
		this.regionTooltip?.tooltip.remove();
		this.regionTooltip = undefined;
	}
	/** Selected GeoJSON feature identifiers. */
	public get selectedFeatures(): string[] {
		return [...this.selection];
	}
	/** Selects or deselects a loaded region by its GeoJSON feature ID. */
	public selectFeature(id: string, selected = true): void {
		const polygon = this.polygons.get(id);
		if (
			this.selection.has(id) === selected ||
			(!polygon && !this.regions.some((region) => region.id === id))
		)
			return;
		if (selected) this.selection.add(id);
		else {
			this.selection.delete(id);
			this.hideRegionInfo(id);
		}
		if (this.selectable)
			polygon?.getElement()?.setAttribute("aria-pressed", String(selected));
		this.globe?.selection();
		this.dispatchEvent(
			new CustomEvent("tp-map-feature-select", {
				bubbles: true,
				detail: { id, selected },
			}),
		);
	}
	/** Deselects every region. */
	public clearSelection(): void {
		for (const id of this.selectedFeatures) this.selectFeature(id, false);
	}
	/** Fits all authored geometry again after zooming or panning. */
	public fitToContent(): void {
		if (this.globe) {
			this.globe.zoom(0);
			return;
		}
		this.fitContent = true;
		this.fittedKey = "";
		this.schedule();
	}
	private drawRegions(L: typeof import("leaflet"), map: LeafletMap): void {
		for (const { id, name, polygons } of this.regions) {
			let polygon = this.polygons.get(id);
			if (!polygon) {
				polygon = L.polygon(polygons, {
					className: "tp-map-region",
					weight: 1,
					smoothFactor: 0.3,
				}).addTo(map);
				this.polygons.set(id, polygon);
				const toggle = () => {
					if (this.tool === "pan" && !this.planner.routing && this.selectable)
						this.selectFeature(id, !this.selection.has(id));
				};
				polygon.on("click", toggle);
				const show = (point: import("leaflet").LatLng) => {
					if (!this.regionInfo || !this.selection.has(id)) return;
					if (this.regionTooltip?.id === id) {
						this.regionTooltip.tooltip.setLatLng(point);
						return;
					}
					this.hideRegionInfo();
					const label = document.createElement("span");
					label.textContent = name && name !== id ? `${name} (${id})` : id;
					const tooltip = L.tooltip()
						.setLatLng(point)
						.setContent(label)
						.addTo(map);
					this.regionTooltip = { id, tooltip };
				};
				const layer = polygon;
				layer.on("mouseover", (event) => show(event.latlng));
				layer.on("mousemove", (event) => show(event.latlng));
				layer.on("mouseout", () => this.hideRegionInfo(id));
				const element = layer.getElement();
				element?.addEventListener("focus", () => show(layer.getCenter()));
				element?.addEventListener("blur", () => this.hideRegionInfo(id));
				element?.addEventListener("keydown", (event) => {
					if (
						this.selectable &&
						event instanceof KeyboardEvent &&
						(event.key === "Enter" || event.key === " ")
					) {
						event.preventDefault();
						event.stopPropagation();
						if (!event.repeat) toggle();
					}
				});
			}
			const path = polygon.getElement();
			if (!path) continue;
			path.setAttribute("data-feature-id", id);
			path.setAttribute("role", this.selectable ? "button" : "img");
			if (!path.hasAttribute("aria-label")) path.setAttribute("aria-label", id);
			if (this.selectable) {
				path.setAttribute("tabindex", "0");
				path.setAttribute("aria-pressed", String(this.selection.has(id)));
			} else {
				path.removeAttribute("tabindex");
				path.removeAttribute("aria-pressed");
			}
		}
	}

	/** Last source attempted; presentation updates do not fetch again. */
	private loadedSrc: string | null = null;
	/** Current source failure, kept visible across unrelated map updates. */
	private sourceError = "";
	/** Cancels network work when the source changes or the component disconnects. */
	private request: AbortController | null = null;
	/** Invalidates stale source successes and failures independently of map rendering. */
	private sourceRevision = 0;
	/** Watches only authored definition-list changes, never Leaflet's generated content. */
	private contentObserver: MutationObserver | null = null;
	/** Last fitted locations, so subsequent zooming and panning remain possible. */
	private fittedKey = "";
	/** Tile layer, retained to release its listeners. */
	private tiles: TileLayer | null = null;
	/** Resize observer for tabs, splitters and responsive documentation. */
	private resize: ResizeObserver | null = null;
	/** Current map viewport element. */
	private viewport: HTMLDivElement | null = null;
	/** Coalesces consecutive attribute updates. */
	private timer: ReturnType<typeof setTimeout> | null = null;
	/** Invalidates pending module loads and location requests. */
	private revision = 0;
	/** Distinguishes successive location requests without cancelling map initialization. */
	private locationRevision = 0;
	/** Prevents reflected zoom changes from triggering another render. */
	private reflecting = false;
	/** Last configured coordinates; dragging does not change the marked location. */
	private centerKey = "";
	/** Attributes that update the map or marker. */
	public static override get observedAttributes(): string[] {
		return [
			...TpRenderable.observedAttributes,
			"lat",
			"lon",
			"zoom",
			"title",
			"marker",
			"toolbar",
			"geocoder",
			"router",
			"routing",
			"marker-style",
			"fit-markers",
			"fit-content",
			"src",
			"basemap",
			"selectable",
			"region-info",
			"projection",
			"rotating",
			"season",
			"graticule",
			"parallels",
			"elevation-profile",
		];
	}
	/** Reads a bounded numeric setting, retaining explicit zero. */
	private number(
		name: string,
		fallback: number,
		min: number,
		max: number,
	): number {
		const raw = this.getAttribute(name);
		const value = Number(raw);
		return raw?.trim() && Number.isFinite(value)
			? Math.min(max, Math.max(min, value))
			: fallback;
	}
	/** Configured latitude. */
	public get lat(): number {
		return this.number("lat", 48.8566, -90, 90);
	}
	/** Changes latitude. */
	public set lat(value: number) {
		this.setAttribute("lat", String(value));
	}
	/** Configured longitude. */
	public get lon(): number {
		return this.number("lon", 2.3522, -180, 180);
	}
	/** Changes longitude. */
	public set lon(value: number) {
		this.setAttribute("lon", String(value));
	}
	private get minimumZoom(): number {
		return this.basemap === "world" ? -2 : 0;
	}
	/** Current zoom level, allowing fractional levels on silent maps. */
	public get zoom(): number {
		const zoom = this.number("zoom", 13, this.minimumZoom, 19);
		return this.basemap !== "osm" ? zoom : Math.floor(zoom);
	}
	/** Changes zoom without resetting a dragged map center. */
	public set zoom(value: number) {
		this.setAttribute("zoom", String(value));
	}
	/** Presentation of markers and GPX waypoints. */
	public get markerStyle(): "pin" | "dot" {
		return this.getAttribute("marker-style") === "dot" ? "dot" : "pin";
	}
	public set markerStyle(value: "pin" | "dot") {
		this.setAttribute("marker-style", value);
	}
	/** Opens the popup for the zero-based marker index in source order. */
	public openMarker(index: number): void {
		const pin = this.pins[index];
		if (!pin || !this.map) return;
		if (!this.map.getBounds().contains(pin.getLatLng()))
			this.map.panTo(pin.getLatLng(), { animate: false });
		pin.openPopup();
	}
	/** Whether the configured point has a marker. */
	public get marker(): boolean {
		return this.hasAttribute("marker");
	}
	/** Shows or hides the location marker. */
	public set marker(value: boolean) {
		this.toggleAttribute("marker", value);
	}
	/** Whether new or changed markers should be framed together. */
	public get fitMarkers(): boolean {
		return this.hasAttribute("fit-markers");
	}
	/** Enables or disables automatic framing of marker locations. */
	public set fitMarkers(value: boolean) {
		this.toggleAttribute("fit-markers", value);
	}
	/** Whether all loaded geometry is framed together. */
	public get fitContent(): boolean {
		return this.hasAttribute("fit-content");
	}
	/** Enables or disables framing of all geographic content. */
	public set fitContent(value: boolean) {
		this.toggleAttribute("fit-content", value);
	}
	/** URL of the GPX or GeoJSON source. */
	public get src(): string {
		return this.getAttribute("src") ?? "";
	}
	/** Replaces the map source, cancelling obsolete work. */
	public set src(value: string) {
		this.setAttribute("src", value);
	}
	/** Whether the GPX altitude profile is displayed below the map. */
	public get elevationProfile(): boolean {
		return this.hasAttribute("elevation-profile");
	}
	/** Shows or hides the altitude profile without reloading the GPX file. */
	public set elevationProfile(value: boolean) {
		this.toggleAttribute("elevation-profile", value);
	}
	/** Installs shared library and Leaflet styles, then initializes lazily. */
	protected override connectedCallback(): void {
		super.connectedCallback();
		this.addEventListener("fullscreenchange", this.onFullscreenChange);
		this.contentObserver = new MutationObserver((records) => {
			if (
				records.some((record) => {
					const element =
						record.target.nodeType === Node.ELEMENT_NODE
							? (record.target as Element)
							: record.target.parentElement;
					return (
						element?.closest("dl")?.parentElement === this ||
						(record.target === this &&
							[...record.addedNodes, ...record.removedNodes].some(
								(node) => node.nodeName === "DL",
							))
					);
				})
			)
				this.schedule();
		});
		this.source.observe(() => {
			this.resetSource();
			this.schedule();
		});
		this.contentObserver.observe(this, {
			childList: true,
			subtree: true,
			characterData: true,
		});
		this.schedule();
	}
	/** Releases maps, observers and callbacks when removed. */
	public disconnectedCallback(): void {
		this.removeEventListener("fullscreenchange", this.onFullscreenChange);
		this.revision++;
		this.resetSource();
		this.source.disconnect();
		this.contentObserver?.disconnect();
		this.contentObserver = null;
		if (this.timer !== null) clearTimeout(this.timer);
		this.timer = null;
		this.resize?.disconnect();
		this.resize = null;
		this.removeTiles();
		this.cancelMarker();
		this.userPins = [];
		this.planner.detach();
		this.leaflet = null;
		this.drawingLayer = null;
		this.toolbarValue = null;
		this.globe?.dispose();
		this.globe = undefined;
		this.vertices = [];
		this.activeTool = "pan";
		this.map?.off();
		this.map?.remove();
		this.map = null;
		this.pins = [];
		this.paths = [];
		this.profileData = null;
		for (const node of this.querySelectorAll(":scope > [data-map-output]")) {
			node.remove();
		}
		this.viewport = null;
		this.centerKey = "";
		this.fittedKey = "";
	}
	/** Updates authored settings while avoiding reflected zoom feedback loops. */
	protected override attributeChangedCallback(name: string): void {
		if (name === "region-info" && !this.regionInfo) this.hideRegionInfo();
		if (name === "src" || name === "basemap") this.resetSource();
		if (name === "basemap") syncBasemapChoice(this);
		if (name === "season") syncSeasonChoice(this);
		if (name === "basemap" && this.map && this.leaflet) {
			this.cancelMarker();
			this.renderUserMarkers();
			this.planner.attach(this.leaflet, this.map);
		}
		if (name === "routing" || name === "router") this.planner.invalidate();
		if (name === "geocoder") this.closePlanner();
		if (
			this.isConnected &&
			!this.reflecting &&
			[
				"lat",
				"lon",
				"zoom",
				"title",
				"marker",
				"toolbar",
				"marker-style",
				"fit-markers",
				"fit-content",
				"src",
				"basemap",
				"selectable",
				"region-info",
				"projection",
				"rotating",
				"season",
				"graticule",
				"parallels",
				"elevation-profile",
			].includes(name)
		)
			this.schedule();
	}
	/** Reuses tp-xy-plot for altitude data and a callout when no samples are available. */
	private updateProfile(): void {
		const existing = this.querySelector(":scope > [data-map-profile]");
		if (!this.elevationProfile || !this.gpx) {
			existing?.remove();
			this.profileData = null;
			return;
		}
		if (existing && this.profileData === this.gpx) return;
		existing?.remove();
		const section = this.ownerDocument.createElement("section");
		section.setAttribute("data-map-output", "");
		section.setAttribute("data-map-profile", "");
		section.setAttribute("aria-label", "Elevation profile");
		if (this.gpx.elevationSegments.length) {
			const plot = this.ownerDocument.createElement("tp-xy-plot");
			const samples = this.gpx.elevationSegments.flat();
			const statistics = elevationStatistics(this.gpx.elevationSegments);
			const referenceLines = statistics
				? [
						{
							label: `Mean: ${Number(statistics.mean.toFixed(2))} m`,
							elevation: statistics.mean,
						},
						{
							label: `Median: ${Number(statistics.median.toFixed(2))} m`,
							elevation: statistics.median,
						},
					].map(({ label, elevation }) => ({
						label,
						dashed: true,
						points: [
							{ x: samples[0]?.x ?? 0, y: elevation },
							{ x: samples.at(-1)?.x ?? 0, y: elevation },
						],
					}))
				: [];
			const minimum = samples.reduce((a, b) => (b.y < a.y ? b : a));
			const maximum = samples.reduce((a, b) => (b.y > a.y ? b : a));
			// Keep the first occurrence of tied extrema; a flat profile has one combined marker.
			const points =
				minimum.y === maximum.y
					? [{ ...minimum, label: `Min / Max: ${minimum.y} m`, dy: -12 }]
					: [
							{ ...minimum, label: `Min: ${minimum.y} m`, dy: 18 },
							{ ...maximum, label: `Max: ${maximum.y} m`, dy: -12 },
						];
			plot.setData({
				title: "Elevation profile",
				xLabel: "Distance (km)",
				yLabel: "Elevation (m)",
				points,
				series: [
					...this.gpx.elevationSegments.map((points, index) => ({
						label: `Section ${index + 1}`,
						points,
					})),
					...referenceLines,
				],
			});
			if (statistics) {
				const summary = this.ownerDocument.createElement("tp-callout");
				summary.setAttribute("variant", "neutral");
				summary.textContent = `Cumulative ascent (D+): ${Number(statistics.ascent.toFixed(2))} m · Cumulative descent (D−): ${Number(statistics.descent.toFixed(2))} m · Minimum elevation: ${minimum.y} m · Maximum elevation: ${maximum.y} m`;
				section.append(summary);
			}
			section.append(plot);
		} else {
			const notice = this.ownerDocument.createElement("tp-callout");
			notice.setAttribute("variant", "info");
			notice.textContent =
				"No elevation samples are available in this GPX track or route.";
			section.append(notice);
		}
		this.append(section);
		this.profileData = this.gpx;
	}
	/** Invalidates source data immediately without affecting the retained author list. */
	private resetSource(): void {
		this.hideRegionInfo();
		this.sourceRevision++;
		this.request?.abort();
		this.request = null;
		this.loadedSrc = null;
		this.gpx = null;
		for (const polygon of this.polygons.values()) polygon.remove();
		this.polygons.clear();
		this.regions = [];
		this.featuresReady = false;
		this.selection.clear();
		this.fittedKey = "";
		this.sourceError = "";
		this.removeAttribute("aria-busy");
	}
	/** Fetches only when the source changes; aborted or stale responses cannot change the map. */
	private async loadSource(): Promise<void> {
		const src = this.src.trim();
		if (this.loadedSrc === src) return;
		this.loadedSrc = src;
		const preset = this.regionalMap;
		const supplied = !!src || !!this.source.inlineSource;
		if (!supplied && !preset) return;
		const revision = this.sourceRevision;
		this.request = new AbortController();
		this.setAttribute("aria-busy", "true");
		try {
			const text = supplied
				? await this.source.read({ signal: this.request.signal })
				: "";
			if (revision !== this.sourceRevision || !this.isConnected) return;
			if (text.trimStart().startsWith("{")) this.regions = parseRegions(text);
			else {
				const regions = preset
					? await loadBasemap(
							preset,
							this.closest("[lang]")?.getAttribute("lang") || undefined,
						)
					: [];
				if (revision !== this.sourceRevision || !this.isConnected) return;
				this.regions = regions;
				if (supplied) this.gpx = parseGpx(text);
			}
		} catch (error) {
			if (revision !== this.sourceRevision || !this.isConnected) return;
			this.sourceError =
				error instanceof Error
					? error.message
					: "Unable to load GPX or GeoJSON.";
		} finally {
			if (revision === this.sourceRevision && this.isConnected) {
				this.request = null;
				this.removeAttribute("aria-busy");
				this.schedule();
			}
		}
	}
	/** Batches updates and invalidates obsolete asynchronous work. */
	private schedule(): void {
		this.revision++;
		if (this.timer !== null) clearTimeout(this.timer);
		this.timer = setTimeout(() => {
			this.timer = null;
			void this.render();
		}, 0);
	}
	private removeTiles(): void {
		if (!this.tiles) return;
		// Leaflet uses the layer's remove event to unsubscribe from map zoom and move events.
		this.tiles.off("tileerror", this.onTileError);
		this.tiles.remove();
		this.tiles = null;
	}
	private onTileError = (): void => {
		this.message(
			"Some map tiles could not be loaded. Check your connection or try again later.",
		);
	};

	/** Displays operational messages without injecting HTML supplied by the author. */
	private message(text: string): void {
		const status = this.querySelector<HTMLElement>(":scope > tp-callout");
		if (status) {
			status.textContent = text;
			status.hidden = !text;
		}
	}
	/** Updates toolbar availability and reflects direct map zoom into its attribute. */
	private syncZoom = (): void => {
		if (!this.map) return;
		const zoom = this.map.getZoom();
		this.reflecting = true;
		this.zoom = zoom;
		this.reflecting = false;
		this.querySelector('[data-action="in"]')?.toggleAttribute(
			"disabled",
			zoom >= 19,
		);
		this.querySelector('[data-action="out"]')?.toggleAttribute(
			"disabled",
			zoom <= this.minimumZoom,
		);
	};
	/** Reads direct dt/dd pairs; a supplied list replaces the single-marker configuration. */
	private readLocations(): MapLocation[] {
		const list = this.querySelector(":scope > dl");
		this.message("");
		if (!list)
			return this.marker
				? [{ lat: this.lat, lon: this.lon, title: this.title }]
				: [];
		const locations: MapLocation[] = [];
		let invalid = false;
		for (const child of Array.from(list.children)) {
			if (child.localName !== "dt") {
				if (
					child.localName !== "dd" ||
					child.previousElementSibling?.localName !== "dt"
				)
					invalid = true;
				continue;
			}
			const definition = child.nextElementSibling;
			const parts =
				definition?.localName === "dd"
					? definition.textContent.trim().split(",")
					: [];
			const lat = Number(parts[0]);
			const lon = Number(parts[1]);
			if (
				parts.length !== 2 ||
				!parts.every((part) =>
					/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(part.trim()),
				) ||
				!Number.isFinite(lat) ||
				!Number.isFinite(lon) ||
				Math.abs(lat) > 90 ||
				Math.abs(lon) > 180
			) {
				invalid = true;
				continue;
			}
			locations.push({ lat, lon, title: child.textContent.trim() });
		}
		this.message(
			invalid
				? "Some locations were ignored. Each title needs a latitude, longitude pair in the supported ranges."
				: "",
		);
		return locations;
	}
	private syncRegionControls(): void {
		for (const [action, active] of [
			["projection", this.projection === "globe"],
			["rotation", this.rotating],
			["graticule", this.graticule],
			["parallels", this.parallels],
			["selectable", this.selectable],
			["region-info", this.regionInfo],
		] as const) {
			const button = this.querySelector<HTMLElement>(
				`[data-action="${action}"]`,
			);
			if (!button) continue;
			button.hidden =
				action === "projection"
					? this.basemap !== "world"
					: !this.regions.length;
			button.setAttribute("aria-pressed", String(active));
			button.setAttribute("variant", active ? "brand" : "neutral");
		}
		this.querySelector('[data-action="clear"]')?.toggleAttribute(
			"hidden",
			!this.regions.length || !this.selectable,
		);
		if (this.regions.length && !this.featuresReady) {
			this.featuresReady = true;
			this.dispatchEvent(
				new CustomEvent("tp-map-features-load", { bubbles: true }),
			);
		}
	}
	/** Applies author settings and loads the renderer for the current projection. */
	protected override async render(): Promise<void> {
		const revision = this.revision;
		if (!this.viewport) {
			const template = this.ownerDocument.createElement("template");
			// An empty title stops the host tooltip from appearing over unrelated regions.
			template.innerHTML =
				'<div class="tp-map-viewport" title="" role="region" tabindex="0"></div><tp-callout variant="warning" role="status" hidden></tp-callout>';
			for (const node of Array.from(template.content.children)) {
				node.setAttribute("data-map-output", "");
			}
			this.append(template.content);
			this.viewport = this.querySelector<HTMLDivElement>(".tp-map-viewport");
			// Leaflet's default mouse focus scrolls ancestor frames before restoring
			// only its own window, which can move the marker between down and up.
			this.viewport?.addEventListener(
				"mousedown",
				() => {
					this.viewport?.focus({ preventScroll: true });
				},
				{ capture: true },
			);
			this.viewport?.addEventListener("keydown", this.onDrawingKey, true);
		}
		const spherical = this.projection === "globe";
		if (this.toolbarValue !== this.toolbar || this.globeToolbar !== spherical) {
			this.globeToolbar = spherical;
			this.toolbarValue = this.toolbar;
			this.closePlanner();
			this.querySelector(":scope > .tp-map-controls")?.remove();
			const controls = createMapToolbar(this);
			if (controls) this.viewport?.before(controls);
			this.cancelDrawing();
		}
		try {
			if (!this.viewport) return;
			this.viewport.hidden = spherical;
			if (spherical) {
				this.hideRegionInfo();
				for (const polygon of this.polygons.values()) polygon.remove();
				this.polygons.clear();
				this.removeTiles();
				const { MapGlobe } = await import("./globe.js");
				if (revision !== this.revision || !this.isConnected) return;
				if (!this.globe) {
					this.globe = new MapGlobe(
						this,
						...this.globeCenter,
						this.globeRotation,
					);
					this.viewport.before(this.globe.root);
				}
				void this.loadSource();
				this.globe.update(this.regions, [
					...this.readLocations(),
					...(this.gpx?.locations ?? []),
					...this.userMarkers,
				]);
				if (this.sourceError) this.message(this.sourceError);
				this.syncRegionControls();
				this.updateProfile();
				return;
			}
			if (this.globe) {
				this.globeCenter = this.globe.center;
				this.globeRotation = this.globe.rotationAngle;
				this.globe.dispose();
				this.globe = undefined;
				this.map?.invalidateSize({ animate: false, pan: true });
			}
			const L = await import("leaflet");
			reportToolLoaded("leaflet", "Leaflet", L.version);
			if (revision !== this.revision || !this.isConnected || !this.viewport)
				return;
			this.viewport.setAttribute(
				"aria-label",
				this.getAttribute("aria-label") ||
					(this.regionalMap
						? basemapLabels[this.regionalMap]
						: this.title.trim()) ||
					"Interactive map",
			);
			if (!this.map) {
				this.message("");
				this.map = L.map(this.viewport, {
					center: [this.lat, this.lon],
					zoom: this.zoom,
					minZoom: this.minimumZoom,
					maxZoom: 19,
					zoomControl: false,
					scrollWheelZoom: false,
					zoomAnimation: false,
					fadeAnimation: false,
					markerZoomAnimation: false,
				});
				this.map.on("zoomend", this.syncZoom);
				this.leaflet = L;
				this.planner.attach(L, this.map);
				this.renderUserMarkers();
				this.map.on("click", (event) => {
					const { lat, lng } = event.latlng.wrap();
					if (this.planner.routing) this.addWaypoint(lat, lng);
					else this.addDrawingPoint(lat, lng);
				});
				if (typeof ResizeObserver !== "undefined") {
					this.resize = new ResizeObserver(() => {
						if (this.projection === "globe") return;
						this.map?.invalidateSize({ animate: false, pan: true });
						if (
							this.regions.length &&
							this.frameRegions &&
							!this.fittedKey &&
							this.viewport?.clientWidth
						)
							this.schedule();
					});
					this.resize.observe(this.viewport);
				}
			}
			this.viewport.toggleAttribute("data-silent", this.basemap !== "osm");
			if (this.basemap !== "osm") this.removeTiles();
			this.map.options.zoomSnap = this.basemap !== "osm" ? 0.1 : 1;
			this.map.options.minZoom = this.minimumZoom;
			// A plate carrée projection shows both poles. Reset the pixel origin before
			// adding tiles or drawing new layers when crossing the projection boundary.
			if (this.map.options.crs) {
				const crs = this.basemap === "world" ? L.CRS.EPSG4326 : L.CRS.EPSG3857;
				if (this.map.options.crs !== crs) {
					const center = this.map.getCenter();
					this.map.options.crs = crs;
					const viewOptions = { animate: false, reset: true };
					this.map.setView(center, this.zoom, viewOptions);
				}
			}
			if (this.basemap === "osm" && !this.tiles) {
				this.tiles = L.tileLayer(
					"https://tile.openstreetmap.org/{z}/{x}/{y}.png",
					{
						maxZoom: 19,
						attribution:
							'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
					},
				).addTo(this.map);
				this.tiles.on("tileerror", this.onTileError);
			}
			const centerKey = `${this.lat},${this.lon}`;
			if (centerKey !== this.centerKey)
				this.map.setView(
					[this.lat, regionalLongitude(this.basemap, this.lon)],
					this.zoom,
					{ animate: false },
				);
			else if (this.map.getZoom() !== this.zoom)
				this.map.setZoom(this.zoom, { animate: false });
			this.centerKey = centerKey;
			void this.loadSource();
			this.drawRegions(L, this.map);
			this.syncRegionControls();
			for (const path of this.paths) {
				path.remove();
			}
			this.paths = [];
			const basemap = this.basemap;
			const display = ([lat, lon]: MapPoint): MapPoint => [
				lat,
				regionalLongitude(basemap, lon),
			];
			const segments =
				this.gpx?.segments.map((segment) => segment.map(display)) ?? [];
			for (const segment of segments) {
				const path = L.polyline(segment, {
					color: "var(--tp-brand-text-colorful)",
					weight: 3,
					interactive: false,
				});
				if (this.map) path.addTo(this.map);
				this.paths.push(path);
			}
			for (const pin of this.pins) {
				pin.remove();
			}
			this.pins = [];
			const locations = [
				...this.readLocations(),
				...(this.gpx?.locations ?? []),
			];
			if (this.sourceError) this.message(this.sourceError);
			for (const location of locations) {
				const pin = L.marker(
					[location.lat, regionalLongitude(this.basemap, location.lon)],
					{
						title: location.title || "Location",
						alt: location.title || "Location",
						icon:
							this.markerStyle === "dot"
								? L.divIcon({
										className: "tp-map-dot",
										iconSize: [10, 10],
										popupAnchor: [0, -5],
									})
								: this.pinIcon(L),
					},
				);
				if (this.map) pin.addTo(this.map);
				if (this.markerStyle === "dot")
					pin
						.getElement()
						?.setAttribute("aria-label", location.title || "Location");
				this.pins.push(pin);
				if (location.title.trim()) {
					const label = this.ownerDocument.createElement("span");
					label.textContent = location.title;
					pin.bindPopup(label);
				}
			}
			const points: MapPoint[] = [];
			if (this.fitContent || this.fitMarkers) {
				for (const { lat, lon } of [...locations, ...this.userMarkers])
					points.push(display([lat, lon]));
			}
			if (this.fitContent) {
				points.push(...segments.flat(), ...this.planner.fitPoints());
				for (const drawing of this.overlays) {
					points.push(...drawing.points.map(display));
					const [center, edge] = drawing.points;
					if (drawing.kind === "circle" && center && edge) {
						const bounds = L.latLng(display(center)).toBounds(
							2 * L.latLng(center).distanceTo(edge),
						);
						for (const corner of [bounds.getNorthEast(), bounds.getSouthWest()])
							points.push([corner.lat, corner.lng]);
					}
				}
			}
			const fitRegions = this.frameRegions && this.polygons.size > 0;
			const fit = this.fitContent || this.fitMarkers || fitRegions;
			if (
				fitRegions &&
				(!this.viewport.clientWidth || !this.viewport.clientHeight)
			) {
				this.fittedKey = "";
				this.updateProfile();
				return;
			}
			if (fitRegions)
				for (const polygon of this.polygons.values()) {
					const bounds = polygon.getBounds();
					for (const corner of [bounds.getSouthWest(), bounds.getNorthEast()])
						points.push([corner.lat, corner.lng]);
				}
			const fittedKey = fit
				? `${this.fitContent}:${JSON.stringify(points)}`
				: "";
			if (fittedKey !== this.fittedKey && fit && points.length) {
				this.map.fitBounds(points, {
					padding: [24, 24],
					maxZoom: 16,
					animate: false,
				});
			}
			this.fittedKey = fittedKey;
			this.syncZoom();
			this.updateDrawings();
			this.updateProfile();
		} catch (error) {
			if (revision === this.revision && this.isConnected)
				this.message(
					error instanceof Error ? error.message : "Unable to load the map.",
				);
		}
	}
	/** Requests geolocation only following an explicit user action; stale replies are ignored. */
	public locate(): void {
		const geolocation = this.ownerDocument.defaultView?.navigator.geolocation;
		if (!geolocation) {
			this.message("Geolocation is unavailable in this browser.");
			return;
		}
		const revision = this.revision;
		const locationRevision = ++this.locationRevision;
		this.message("Waiting for location permission…");
		geolocation.getCurrentPosition(
			(position) => {
				if (
					revision !== this.revision ||
					locationRevision !== this.locationRevision ||
					!this.isConnected
				)
					return;
				this.message("");
				this.lat = position.coords.latitude;
				this.lon = position.coords.longitude;
			},
			(error) => {
				if (
					revision !== this.revision ||
					locationRevision !== this.locationRevision ||
					!this.isConnected
				)
					return;
				this.message(`Location unavailable: ${error.message}`);
			},
			{ enableHighAccuracy: false, timeout: 10000, maximumAge: 60000 },
		);
	}

	/** Toggle the map and its tools together when the toolbar is enabled. */
	async toggleFullscreen(): Promise<void> {
		await this.querySelector<HTMLElementTagNameMap["tp-fullscreen"]>(
			":scope > .tp-map-controls tp-fullscreen",
		)?.toggleFullscreen();
	}

	private onFullscreenChange = (event: Event): void => {
		if (event.target !== this || this.globe) return;
		this.map?.invalidateSize({ animate: false, pan: true });
		if (this.frameRegions || this.fitMarkers) {
			this.fittedKey = "";
			this.schedule();
		}
	};

	/** Increases the map zoom by one step. */
	zoomIn(): void {
		if (this.globe) this.globe.zoom(1);
		else this.map?.zoomIn();
	}

	/** Decreases the map zoom by one step. */
	zoomOut(): void {
		if (this.globe) this.globe.zoom(-1);
		else this.map?.zoomOut();
	}
}
if (!customElements.get("tp-map")) customElements.define("tp-map", TpMap);
declare global {
	interface HTMLElementTagNameMap {
		"tp-map": TpMap;
	}
}
