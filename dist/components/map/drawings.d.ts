/** @module components/map/drawings */
import type { LayerGroup } from "leaflet";
import { type MapBasemap } from "./basemaps.js";
/** Latitude and longitude in decimal degrees, in Leaflet order. */
export type MapPoint = [number, number];
/** Geometry, measurement or plain-text annotation placed on the map. */
export type MapDrawingKind = "point" | "line" | "polygon" | "circle" | "distance" | "length" | "area" | "bearing" | "coordinates" | "text";
/** Interaction modes available on the map. */
export type MapTool = MapDrawingKind | "marker" | "pan" | "edit" | "erase";
/** A user-created overlay, independent of authored map data. */
export interface MapDrawing {
    kind: MapDrawingKind;
    points: MapPoint[];
    text?: string;
}
/** Spherical area in square kilometres for a simple ring, using the smaller enclosed region. */
export declare function geographicArea(points: MapPoint[]): number;
/** Initial great-circle bearing, clockwise from geographic north. */
export declare function geographicBearing(a: MapPoint, b: MapPoint): number;
/** Number of points needed before a drawing can be committed. */
export declare function minimumPoints(kind: MapDrawingKind): number;
/** Whether the user chooses the last vertex explicitly. */
export declare function needsFinish(kind: MapDrawingKind): boolean;
/** Returns the label displayed beside a drawing, or an empty string for unlabelled shapes. */
export declare function drawingLabel({ kind, points, text }: MapDrawing): string;
/** Draws an overlay into the dedicated group, keeping the base map and GPX layers intact. */
export declare function renderDrawing(L: typeof import("leaflet"), group: LayerGroup, basemap: MapBasemap, drawing: MapDrawing, mode: MapTool, draft: boolean, remove: () => void, move: (index: number, point: MapPoint) => void): void;
/** Whether the supplied location falls within geographic bounds. */
export declare function validPoint(lat: number, lon: number): boolean;
