/** @module components/map/map-markers */
import type { MapLocation } from "./gpx.js";
import type { TpMap } from "./map.js";
import "../button/button.js";
import "../textfield/textfield.js";
/** A draggable user pin, independent of source locations and route stops. */
export interface MapUserMarker extends MapLocation {
    description: string;
}
/** Leaflet popup. Keep all user-supplied content as plain text. */
export declare function markerCard(host: TpMap, index: number, item: MapUserMarker): HTMLDivElement;
/** Edit above the viewport so the fields remain usable on short maps. */
export declare function markerEditor(host: TpMap, item: MapUserMarker, index?: number): HTMLElement;
