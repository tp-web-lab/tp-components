/** @module components/map/map-toolbar */
import type { MapBasemap } from "./basemaps.js";
import type { MapTool } from "./drawings.js";
import type { TpMap } from "./map.js";
import "../graph-geometry/geometry-actions.js";
import "../toolbar/toolbar.js";
import "../divider/divider.js";
import "../fullscreen/fullscreen.js";
import "../textfield/textfield.js";
import "../radio-list/radio-list.js";
import "../icon-button/icon-button.js";

type Group =
	| "basemap"
	| "markers"
	| "search"
	| "routing"
	| "navigation"
	| "draw"
	| "measure"
	| "annotations"
	| "history";
type ToolSpec = [group: Group, icon: string, label: string, hint: string];
/** Tool descriptions shared by the toolbar and contextual instructions. */
export const tools: Record<MapTool, ToolSpec> = {
	marker: [
		"markers",
		"tp:map-add-marker",
		"Add marker",
		"Click the map to place a pin.",
	],
	pan: ["navigation", "pan", "Explore map", ""],
	point: ["draw", "point", "Draw point", "Click to place a point."],
	line: [
		"draw",
		"segment",
		"Draw line",
		"Click successive vertices, then finish the line.",
	],
	polygon: [
		"draw",
		"polygon",
		"Draw polygon",
		"Click at least three vertices, then finish the polygon.",
	],
	circle: [
		"draw",
		"circle",
		"Draw circle",
		"Click the center, then a point on the circumference.",
	],
	distance: [
		"measure",
		"fixedSegment",
		"Measure distance",
		"Click the start and end points.",
	],
	length: [
		"measure",
		"length",
		"Measure path length",
		"Click successive points, then finish the path.",
	],
	area: [
		"measure",
		"area",
		"Measure area",
		"Click the boundary in order, then finish the area.",
	],
	bearing: [
		"measure",
		"vector",
		"Measure bearing",
		"Click the origin, then the destination. North is 0°.",
	],
	coordinates: [
		"measure",
		"intersection",
		"Read coordinates",
		"Click to display latitude and longitude.",
	],
	text: [
		"annotations",
		"comment",
		"Add annotation",
		"Enter text, then click the map.",
	],
	edit: [
		"history",
		"move",
		"Move vertices",
		"Drag a handle to move a point or label.",
	],
	erase: [
		"history",
		"tp:pencil-off",
		"Erase drawing",
		"Click a drawing or its label to remove it.",
	],
};

/** Display names for the basemap menu and the accessible map region. */
export const basemapLabels = {
	osm: "OpenStreetMap",
	silent: "Blank",
	europe: "Europe",
	africa: "Africa",
	america: "Americas",
	asia: "Asia",
	oceania: "Oceania",
	"middle-east": "Middle East",
	world: "World",
} satisfies Record<MapBasemap, string>;
const basemaps = Object.keys(basemapLabels) as MapBasemap[];

/** Keep the one-based choice index aligned with the normalized basemap name. */
export function syncBasemapChoice(host: TpMap): void {
	const choice = host
		.querySelector(":scope > .tp-map-controls")
		?.querySelector<HTMLElementTagNameMap["tp-radio-list"]>(
			'tp-radio-list[data-action="basemap"]',
		);
	const value = String(basemaps.indexOf(host.basemap) + 1);
	if (choice && choice.value !== value) choice.value = value;
}

/** Seasonal lighting presets, named by month for both hemispheres. */
export const seasons = {
	none: "Off",
	march: "March equinox",
	june: "June solstice",
	september: "September equinox",
	december: "December solstice",
};
export type MapSeason = keyof typeof seasons;
const seasonKeys = Object.keys(seasons) as MapSeason[];

function mapChoice<T extends string>(
	action: string,
	label: string,
	keys: T[],
	labels: Record<T, string>,
	current: T,
	select: (key: T) => void,
	separators: T[] = [],
) {
	const choice = document.createElement("tp-radio-list");
	choice.select = true;
	choice.label = label;
	choice.labelPosition = "start";
	choice.dataset.action = action;
	const list = document.createElement("ul");
	for (const name of keys) {
		if (separators.includes(name)) {
			const separator = document.createElement("li");
			separator.append(document.createElement("tp-divider"));
			list.append(separator);
		}
		const item = document.createElement("li");
		item.textContent = labels[name];
		list.append(item);
	}
	choice.append(list);
	choice.setAttribute("value", String(keys.indexOf(current) + 1));
	choice.addEventListener("tp-radio-list-change", () => {
		const selected = keys[Number(choice.value) - 1];
		if (selected) select(selected);
	});
	return choice;
}

/** Reflect the authored lighting preset without changing the map selector. */
export function syncSeasonChoice(host: TpMap): void {
	const choice = host.querySelector<HTMLElementTagNameMap["tp-radio-list"]>(
		':scope > .tp-map-controls tp-radio-list[data-action="season"]',
	);
	const value = String(seasonKeys.indexOf(host.season) + 1);
	if (choice && choice.value !== value) choice.value = value;
}

/** Creates only the requested tool groups. The host owns all actions. */
export function createMapToolbar(host: TpMap): HTMLElement | null {
	if (host.toolbar === null) return null;
	const groups = host.toolbar
		.trim()
		.toLowerCase()
		.split(/[\s,]+/)
		.filter(Boolean);
	const globe = host.projection === "globe";
	const has = (group: Group) =>
		(!globe || group === "basemap" || group === "navigation") &&
		(!groups.length || groups.includes(group));
	const markers = has("markers") || has("draw");
	const editor = markers || has("measure") || has("annotations");
	const root = document.createElement("div");
	root.setAttribute("data-map-output", "");
	root.className = "tp-map-controls";
	root.title = "";
	const bar = document.createElement("tp-toolbar");
	bar.className = "tp-toolbar-embedded";
	bar.setAttribute("role", "toolbar");
	bar.setAttribute("aria-label", "Map controls");
	root.append(bar);
	const button = (
		action: string,
		icon: string,
		title: string,
		run: () => void,
		tool = false,
	) => {
		const b = document.createElement("tp-icon-button");
		b.setAttribute("size", "xs");
		b.setAttribute("name", icon.replace(/^tp:/, ""));
		if (!icon.startsWith("tp:")) b.setAttribute("library", "geometry");
		b.setAttribute("label", title);
		b.title = title;
		b.dataset.action = action;
		if (tool) b.dataset.tool = action;
		b.addEventListener("click", run);
		bar.append(b);
		return b;
	};
	const divider = () => {
		if (!bar.childElementCount) return;
		const d = document.createElement("tp-divider");
		d.setAttribute("orientation", "vertical");
		d.setAttribute("inline", "");
		bar.append(d);
	};
	const addTool = (tool: MapTool) => {
		const [, icon, label] = tools[tool];
		button(tool, icon, label, () => host.selectTool(tool), true);
	};
	if (has("basemap"))
		bar.append(
			mapChoice(
				"basemap",
				"Basemap",
				basemaps,
				basemapLabels,
				host.basemap,
				(name) => {
					if (name !== host.basemap) host.basemap = name;
				},
				["europe", "world"],
			),
		);
	if (has("basemap") || has("navigation")) {
		button("projection", "tp:map-globe", "Globe view", () =>
			host.toggleProjection(),
		).hidden = host.basemap !== "world";
		if (globe) {
			button("rotation", "tp:map-spin", "Automatic rotation", () =>
				host.toggleRotation(),
			);
			button("graticule", "tp:map-grid", "Meridians and parallels", () =>
				host.toggleGraticule(),
			);
			button(
				"parallels",
				"tp:map-parallels",
				"Major parallels and 0°/180° meridians",
				() => host.toggleParallels(),
			);
			bar.append(
				mapChoice(
					"season",
					"Season",
					seasonKeys,
					seasons,
					host.season,
					(name) => {
						if (name !== host.season) host.setSeason(name);
					},
				),
			);
		}
		button("selectable", "tp:map-selectable", "Select regions", () =>
			host.toggleSelectable(),
		).hidden = true;
		button(
			"region-info",
			"tp:map-region-info",
			"Show selected region info",
			() => host.toggleRegionInfo(),
		).hidden = true;
	}
	if (has("navigation")) {
		if (has("basemap")) divider();
		button("in", "tp:plus", "Zoom in", () => host.zoomIn());
		button("out", "tp:minus", "Zoom out", () => host.zoomOut());
		button("fit", "tp:center", "Fit map", () => host.fitToContent());
		button("clear", "tp:refresh", "Clear selection", () =>
			host.clearSelection(),
		);
		if (!globe)
			button("locate", "tp:crosshairs-unknown", "Use my location", () =>
				host.locate(),
			);
	}
	if (has("search") || has("routing")) {
		divider();
		if (has("search"))
			button("search", "tp:search", "Search for an address", () =>
				host.toggleSearch(),
			);
		if (has("routing"))
			button("routing", "tp:map-route", "Plan a route", () =>
				host.toggleRouting(),
			);
	}
	if (editor || has("history")) {
		addTool("pan");
		if (markers) addTool("marker");
		for (const group of ["draw", "measure", "annotations"] as const) {
			if (!has(group)) continue;
			divider();
			for (const tool of Object.keys(tools) as MapTool[])
				if (tools[tool][0] === group) addTool(tool);
		}
		if (has("history")) {
			divider();
			addTool("edit");
			addTool("erase");
			divider();
			button("undo", "undo", "Undo", () => host.undo());
			button("redo", "redo", "Redo", () => host.redo());
			button("clear-drawings", "tp:delete-outline", "Clear all drawings", () =>
				host.clearDrawings(),
			);
		}
		divider();
		if (has("draw") || has("measure"))
			button("finish", "tp:check", "Finish drawing", () =>
				host.finishDrawing(),
			);
		button("cancel", "close", "Cancel drawing", () => host.cancelDrawing());
		if (has("annotations")) {
			const input = document.createElement("tp-textfield");
			input.setAttribute("aria-label", "Annotation");
			input.setAttribute("placeholder", "Annotation");
			input.setAttribute("size", "s");
			input.hidden = true;
			root.append(input);
		}
		const status = document.createElement("output");
		status.className = "tp-map-instruction";
		root.append(status);
	}
	if (!bar.childElementCount && !groups.includes("fullscreen")) return null;
	const fullscreen = document.createElement("tp-fullscreen");
	fullscreen.setAttribute("size", "xs");
	bar.append(fullscreen);
	return root;
}
