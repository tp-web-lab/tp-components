import type { MapTool } from "./drawings.js";
import type { TpMap } from "./map.js";
import "../graph-geometry/geometry-actions.js";
import "../toolbar/toolbar.js";
import "../divider/divider.js";
import "../fullscreen/fullscreen.js";
import "../textfield/textfield.js";
import "../radio-list/radio-list.js";
import "../icon-button/icon-button.js";
type Group = "basemap" | "markers" | "search" | "routing" | "navigation" | "draw" | "measure" | "annotations" | "history";
type ToolSpec = [group: Group, icon: string, label: string, hint: string];
/** Tool descriptions shared by the toolbar and contextual instructions. */
export declare const tools: Record<MapTool, ToolSpec>;
/** Display names for the basemap menu and the accessible map region. */
export declare const basemapLabels: {
    osm: string;
    silent: string;
    europe: string;
    africa: string;
    america: string;
    asia: string;
    oceania: string;
    "middle-east": string;
    world: string;
};
/** Keep the one-based choice index aligned with the normalized basemap name. */
export declare function syncBasemapChoice(host: TpMap): void;
/** Seasonal lighting presets, named by month for both hemispheres. */
export declare const seasons: {
    none: string;
    march: string;
    june: string;
    september: string;
    december: string;
};
export type MapSeason = keyof typeof seasons;
/** Reflect the authored lighting preset without changing the map selector. */
export declare function syncSeasonChoice(host: TpMap): void;
/** Creates only the requested tool groups. The host owns all actions. */
export declare function createMapToolbar(host: TpMap): HTMLElement | null;
export {};
