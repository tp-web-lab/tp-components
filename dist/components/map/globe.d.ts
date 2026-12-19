/** @module components/map/globe */
import { type GeoCircleGenerator } from "d3-geo";
import type { MapLocation } from "./gpx.js";
import type { TpMap } from "./map.js";
import type { MapSeason } from "./map-toolbar.js";
import type { MapRegion } from "./regions.js";
/** Approximate geometric night without twilight or atmospheric refraction. */
export declare function nightHemisphere(season: Exclude<MapSeason, "none">, rotation: number): ReturnType<GeoCircleGenerator>;
/** Orthographic SVG view. The host owns the geographic data and selection. */
export declare class MapGlobe {
    private host;
    private lat;
    private lon;
    private rotation;
    readonly root: HTMLDivElement;
    private readonly surface;
    private readonly ocean;
    private readonly lines;
    private readonly references;
    private readonly night;
    private readonly land;
    private readonly pins;
    private readonly projection;
    private readonly path;
    private readonly observer?;
    private regions?;
    private countries;
    private markers;
    private scale;
    private frame;
    private time;
    private dragging;
    private moved;
    private pointer?;
    private readonly degrees;
    private readonly west;
    private readonly tip;
    private drag?;
    constructor(host: TpMap, lat: number, lon: number, rotation: number);
    private showTip;
    private coordinate;
    private showPoint;
    private referenceAt;
    private addRegion;
    update(regions: MapRegion[], locations: MapLocation[]): void;
    selection(): void;
    get rotationAngle(): number;
    get center(): [number, number];
    turn(lat: number, lon: number): void;
    zoom(step: number): void;
    private requestDraw;
    private draw;
    dispose(): void;
}
