/** @module components/map/basemaps */
import { type MapRegion } from "./regions.js";
declare const maps: {
    world: () => Promise<typeof import("*?raw")>;
    europe: () => Promise<typeof import("*?raw")>;
    africa: () => Promise<typeof import("*?raw")>;
    america: () => Promise<typeof import("*?raw")>;
    asia: () => Promise<typeof import("*?raw")>;
    oceania: () => Promise<typeof import("*?raw")>;
    "middle-east": () => Promise<typeof import("*?raw")>;
};
type Region = keyof typeof maps;
/** Tile provider, plain canvas or embedded regional outline map. */
export type MapBasemap = "osm" | "silent" | Region;
/** Resolve English names and their French equivalents. */
export declare function resolveBasemap(value: string | null): MapBasemap;
/** Place islands across the date line in the same Leaflet world as the mainland. */
export declare function regionalLongitude(map: MapBasemap, lon: number): number;
/** Parse a fresh copy for each map so that shifting islands never mutates shared data. */
export declare function loadBasemap(name: Region, locale?: string): Promise<MapRegion[]>;
export {};
