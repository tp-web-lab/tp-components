/** @module components/map */
import { type TpComponentStyle, TpRenderable } from "../base/base.js";
import { type MapDrawing, type MapTool } from "./drawings.js";
import { type MapLocation } from "./gpx.js";
import { type MapUserMarker } from "./map-markers.js";
import { type MapRoute, type RoutingProfile } from "./map-services.js";
import { type MapSeason } from "./map-toolbar.js";
import "../icon-button/icon-button.js";
import "../callout/callout.js";
import "../xy-plot/xy-plot.js";
import { type MapBasemap } from "./basemaps.js";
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
export declare class TpMap extends TpRenderable {
    protected static readonly componentStyle: TpComponentStyle;
    /** Current Leaflet map instance, removed on disconnection. */
    private map;
    private leaflet;
    private drawingLayer;
    private activeTool;
    private vertices;
    private overlays;
    private userMarkers;
    private userPins;
    private draftPin;
    private past;
    private future;
    private readonly planner;
    /** Photon search endpoint. */
    get geocoder(): string;
    set geocoder(value: string);
    /** OSRM route URL prefix. The optional profile token selects car, bike or foot. */
    get router(): string;
    set router(value: string);
    /** Transport profile for subsequent route requests. */
    get routing(): RoutingProfile;
    set routing(value: RoutingProfile);
    /** Ordered snapshot of the route stops. */
    get waypoints(): MapLocation[];
    /** Most recent valid route, or null until calculated. */
    get route(): MapRoute | null;
    /** Open or close the address search panel. */
    toggleSearch(): void;
    /** Open or close the route planner, retaining the current waypoints. */
    toggleRouting(): void;
    /** Close the search or route panel and return clicks to the map. */
    closePlanner(): void;
    /** Search for up to five places on explicit request. */
    searchAddress(query: string): Promise<MapLocation[]>;
    /** Remove the search query, results and address pin without changing the route. */
    clearSearch(): void;
    /** Use the authored list of named locations as ordered route stops. */
    useMapWaypoints(): void;
    /** Whether the map has geometry to frame independently of the planner. @internal */
    get hasMapContent(): boolean;
    /** Center on a search result and append it as a stop when planning a route. */
    selectAddress(index: number): void;
    /** Replace all stops using decimal degrees. */
    setWaypoints(stops: MapLocation[]): void;
    /** Append a named stop or an unnamed location picked on the map. */
    addWaypoint(lat: number, lon: number, title?: string): void;
    /** Relocate a stop and discard its previous address. */
    moveWaypoint(index: number, lat: number, lon: number): void;
    /** Move a stop to another zero-based position in the route. */
    reorderWaypoint(index: number, to: number): void;
    /** Remove a stop at a zero-based index. */
    removeWaypoint(index: number): void;
    /** Reverse the starting point, destination and intermediate stops. */
    reverseRoute(): void;
    /** Clear route overlays without changing drawings or source files. */
    clearRoute(): void;
    /** Request a route for the current stops. Returns null when cancelled or unavailable. */
    calculateRoute(): Promise<MapRoute | null>;
    /** Save the computed geometry as a GPX track. */
    exportRoute(): Promise<void>;
    private globe?;
    private globeRotation;
    private globeCenter;
    private globeToolbar;
    private featuresReady;
    /** Effective projection. Only the world basemap supports the globe. */
    get projection(): "flat" | "globe";
    set projection(value: "flat" | "globe");
    /** Switch the world between flat and orthographic views. */
    toggleProjection(): void;
    /** Point the globe at a latitude and longitude in degrees. */
    rotateTo(lat: number, lon: number): void;
    /** Seasonal lighting on the globe. */
    get season(): MapSeason;
    set season(value: MapSeason);
    /** Choose a solstice or equinox by month or disable night shading with none. */
    setSeason(value: MapSeason): void;
    /** Automatic eastward rotation of the globe. */
    get rotating(): boolean;
    set rotating(value: boolean);
    /** Start or stop automatic globe rotation. */
    toggleRotation(): void;
    /** Visibility of the geographic grid on the globe. */
    get graticule(): boolean;
    set graticule(value: boolean);
    /** Show or hide globe meridians and parallels. */
    toggleGraticule(): void;
    /** Visibility of the five major parallels and the 0° and 180° meridians on the globe. */
    get parallels(): boolean;
    set parallels(value: boolean);
    /** Show or hide the equator, tropics, polar circles and the 0° and 180° meridians independently of the grid. */
    toggleParallels(): void;
    private toolbarValue;
    /** Visible groups, or null when the toolbar is omitted. */
    get toolbar(): string | null;
    set toolbar(value: string | null);
    /** Snapshot of interactive pins in creation order. Source markers are excluded. */
    get markers(): MapUserMarker[];
    /** Start an unsaved pin at the given coordinates. */
    startMarker(lat: number, lon: number): void;
    /** Open the title and description editor for a zero-based interactive pin. */
    editMarker(index: number): void;
    private showMarkerEditor;
    /** Discard the marker draft without changing history. */
    cancelMarker(): void;
    /** Add a draggable pin. Coordinates use decimal degrees and text is plain. */
    addMarker(lat: number, lon: number, title?: string, description?: string): void;
    /** Move an interactive pin by zero-based index. */
    moveMarker(index: number, lat: number, lon: number): void;
    /** Rename a pin and optionally replace its description. */
    updateMarker(index: number, title: string, description?: string): void;
    private replaceMarker;
    /** Delete a single interactive pin by zero-based index. */
    removeMarker(index: number): void;
    /** Clear all interactive pins in one undoable operation. */
    clearMarkers(): void;
    /** Show a user pin's popup. Indices refer to markers, independently of openMarker(). */
    openUserMarker(index: number): void;
    /** Append an independent copy of the pin as a named route stop. */
    addMarkerToRoute(index: number): void;
    private pinIcon;
    private renderUserMarkers;
    /** Active map tool. */
    get tool(): MapTool;
    /** Snapshot of user drawings in creation order, with coordinates in latitude, longitude order. */
    get drawings(): MapDrawing[];
    /** Starts a tool and discards any unfinished vertices. */
    selectTool(tool: MapTool): void;
    /** Places a vertex. Pins open an editor. Single points and two-point measurements finish automatically. */
    addDrawingPoint(lat: number, lon: number, text?: string): void;
    /** Completes a line, path or polygon after its minimum vertex count is reached. */
    finishDrawing(): void;
    /** Drops the draft and returns to map navigation. */
    cancelDrawing(): void;
    /** Moves a vertex and recalculates the associated measurement. Indices are zero-based. */
    moveDrawingPoint(index: number, vertex: number, lat: number, lon: number): void;
    /** Erases one user drawing by zero-based index. */
    removeDrawing(index: number): void;
    /** Clears only user overlays. Authored markers, GPX tracks and GeoJSON remain. */
    clearDrawings(): void;
    /** Removes the latest pending vertex, or reverses the last committed edit. */
    undo(): void;
    /** Reapplies the last undone edit when there is no unfinished drawing. */
    redo(): void;
    private snapshot;
    private commit;
    private applyEdit;
    private updateDrawings;
    private onDrawingKey;
    /** Current geographic markers. */
    private pins;
    /** Rendered GPX lines, each representing a separate segment or route. */
    private paths;
    /** Data currently represented by the elevation chart; prevents rebuilding it while panning. */
    private profileData;
    /** Common library URL resolution and text-file loading. Also reads inline GPX or GeoJSON. */
    private readonly source;
    /** Geometry from the current source, never from an obsolete response. */
    private gpx;
    private regions;
    private readonly polygons;
    private readonly selection;
    /** Background used for the map. Silent maps request no tiles. */
    get basemap(): MapBasemap;
    set basemap(value: MapBasemap | "monde" | "afrique" | "amérique" | "amerique" | "asie" | "océanie" | "oceanie" | "moyen-orient");
    private get regionalMap();
    private get frameRegions();
    /** Enables interactive selection of individual regions. */
    get selectable(): boolean;
    set selectable(value: boolean);
    /** Toggle region selection without clearing the selected regions. */
    toggleSelectable(): void;
    /** Show information for selected regions on hover or focus. */
    get regionInfo(): boolean;
    set regionInfo(value: boolean);
    /** Toggle information for selected regions. */
    toggleRegionInfo(): void;
    private regionTooltip?;
    private hideRegionInfo;
    /** Selected GeoJSON feature identifiers. */
    get selectedFeatures(): string[];
    /** Selects or deselects a loaded region by its GeoJSON feature ID. */
    selectFeature(id: string, selected?: boolean): void;
    /** Deselects every region. */
    clearSelection(): void;
    /** Fits all authored geometry again after zooming or panning. */
    fitToContent(): void;
    private drawRegions;
    /** Last source attempted; presentation updates do not fetch again. */
    private loadedSrc;
    /** Current source failure, kept visible across unrelated map updates. */
    private sourceError;
    /** Cancels network work when the source changes or the component disconnects. */
    private request;
    /** Invalidates stale source successes and failures independently of map rendering. */
    private sourceRevision;
    /** Watches only authored definition-list changes, never Leaflet's generated content. */
    private contentObserver;
    /** Last fitted locations, so subsequent zooming and panning remain possible. */
    private fittedKey;
    /** Tile layer, retained to release its listeners. */
    private tiles;
    /** Resize observer for tabs, splitters and responsive documentation. */
    private resize;
    /** Current map viewport element. */
    private viewport;
    /** Coalesces consecutive attribute updates. */
    private timer;
    /** Invalidates pending module loads and location requests. */
    private revision;
    /** Distinguishes successive location requests without cancelling map initialization. */
    private locationRevision;
    /** Prevents reflected zoom changes from triggering another render. */
    private reflecting;
    /** Last configured coordinates; dragging does not change the marked location. */
    private centerKey;
    /** Attributes that update the map or marker. */
    static get observedAttributes(): string[];
    /** Reads a bounded numeric setting, retaining explicit zero. */
    private number;
    /** Configured latitude. */
    get lat(): number;
    /** Changes latitude. */
    set lat(value: number);
    /** Configured longitude. */
    get lon(): number;
    /** Changes longitude. */
    set lon(value: number);
    private get minimumZoom();
    /** Current zoom level, allowing fractional levels on silent maps. */
    get zoom(): number;
    /** Changes zoom without resetting a dragged map center. */
    set zoom(value: number);
    /** Presentation of markers and GPX waypoints. */
    get markerStyle(): "pin" | "dot";
    set markerStyle(value: "pin" | "dot");
    /** Opens the popup for the zero-based marker index in source order. */
    openMarker(index: number): void;
    /** Whether the configured point has a marker. */
    get marker(): boolean;
    /** Shows or hides the location marker. */
    set marker(value: boolean);
    /** Whether new or changed markers should be framed together. */
    get fitMarkers(): boolean;
    /** Enables or disables automatic framing of marker locations. */
    set fitMarkers(value: boolean);
    /** Whether all loaded geometry is framed together. */
    get fitContent(): boolean;
    /** Enables or disables framing of all geographic content. */
    set fitContent(value: boolean);
    /** URL of the GPX or GeoJSON source. */
    get src(): string;
    /** Replaces the map source, cancelling obsolete work. */
    set src(value: string);
    /** Whether the GPX altitude profile is displayed below the map. */
    get elevationProfile(): boolean;
    /** Shows or hides the altitude profile without reloading the GPX file. */
    set elevationProfile(value: boolean);
    /** Installs shared library and Leaflet styles, then initializes lazily. */
    protected connectedCallback(): void;
    /** Releases maps, observers and callbacks when removed. */
    disconnectedCallback(): void;
    /** Updates authored settings while avoiding reflected zoom feedback loops. */
    protected attributeChangedCallback(name: string): void;
    /** Reuses tp-xy-plot for altitude data and a callout when no samples are available. */
    private updateProfile;
    /** Invalidates source data immediately without affecting the retained author list. */
    private resetSource;
    /** Fetches only when the source changes; aborted or stale responses cannot change the map. */
    private loadSource;
    /** Batches updates and invalidates obsolete asynchronous work. */
    private schedule;
    private removeTiles;
    private onTileError;
    /** Displays operational messages without injecting HTML supplied by the author. */
    private message;
    /** Updates toolbar availability and reflects direct map zoom into its attribute. */
    private syncZoom;
    /** Reads direct dt/dd pairs; a supplied list replaces the single-marker configuration. */
    private readLocations;
    private syncRegionControls;
    /** Applies author settings and loads the renderer for the current projection. */
    protected render(): Promise<void>;
    /** Requests geolocation only following an explicit user action; stale replies are ignored. */
    locate(): void;
    /** Toggle the map and its tools together when the toolbar is enabled. */
    toggleFullscreen(): Promise<void>;
    private onFullscreenChange;
    /** Increases the map zoom by one step. */
    zoomIn(): void;
    /** Decreases the map zoom by one step. */
    zoomOut(): void;
}
declare global {
    interface HTMLElementTagNameMap {
        "tp-map": TpMap;
    }
}
