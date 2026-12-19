/** @module components/map/regions */
import type { LatLngTuple } from "leaflet";
/** A polygon or group of polygons sharing one selection state. */
export interface MapRegion {
    id: string;
    name?: string;
    polygons: LatLngTuple[][][];
}
/** Reads geographic GeoJSON coordinates, preserving holes and disjoint islands. */
export declare function parseRegions(text: string): MapRegion[];
