/** @module components/map/map-services */
import { type MapPoint } from "./drawings.js";
import type { MapLocation } from "./gpx.js";
/** Transport profiles and the corresponding OSRM backend names. */
export declare const profiles: {
    readonly driving: "car";
    readonly cycling: "bike";
    readonly walking: "foot";
};
export type RoutingProfile = keyof typeof profiles;
export declare const photonUrl = "https://photon.komoot.io/api/";
export declare const osrmUrl = "https://routing.openstreetmap.de/routed-{profile}/route/v1/driving";
/** OSRM route in Leaflet coordinate order. */
export interface MapRoute {
    /** Total routed distance in metres. */
    distance: number;
    /** Estimated travel time in seconds. */
    duration: number;
    /** Complete route geometry, in latitude and longitude order. */
    points: MapPoint[];
}
/** Resolve an explicit query with a Photon-compatible endpoint. */
export declare function findAddresses(endpoint: string, query: string, signal: AbortSignal): Promise<MapLocation[]>;
/** Calculate the requested itinerary with an OSRM Route service. */
export declare function fetchRoute(endpoint: string, profile: RoutingProfile, stops: MapLocation[], signal: AbortSignal): Promise<MapRoute>;
/** Export the computed line without serializing user-supplied addresses. */
export declare function routeGpx(route: MapRoute): string;
