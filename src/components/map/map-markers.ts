/** @module components/map/map-markers */
import type { MapLocation } from "./gpx.js";
import type { TpMap } from "./map.js";
import "../button/button.js";
import "../textfield/textfield.js";

/** A draggable user pin, independent of source locations and route stops. */
export interface MapUserMarker extends MapLocation {
	description: string;
}

function action(name: string, label: string, run: () => void, primary = false) {
	const button = document.createElement("tp-button");
	button.dataset.action = name;
	button.textContent = label;
	button.setAttribute("size", "s");
	if (primary) button.setAttribute("variant", "brand");
	else button.setAttribute("outlined", "");
	button.addEventListener("click", run);
	return button;
}

/** Leaflet popup. Keep all user-supplied content as plain text. */
export function markerCard(host: TpMap, index: number, item: MapUserMarker) {
	const card = document.createElement("div");
	card.className = "tp-map-marker-card";
	const title = document.createElement("strong");
	title.textContent = item.title || "Marker";
	const description = document.createElement("div");
	description.textContent = item.description;
	card.append(
		title,
		description,
		action("edit-marker", "Edit", () => host.editMarker(index)),
		action("delete-marker", "Delete", () => host.removeMarker(index)),
		action(
			"route-marker",
			"Add to route",
			() => host.addMarkerToRoute(index),
			true,
		),
	);
	return card;
}

/** Edit above the viewport so the fields remain usable on short maps. */
export function markerEditor(host: TpMap, item: MapUserMarker, index?: number) {
	const panel = document.createElement("section");
	panel.className = "tp-map-marker-editor";
	panel.setAttribute("data-map-output", "");
	panel.setAttribute(
		"aria-label",
		index === undefined ? "Add marker" : "Edit marker",
	);
	const field = (label: string, value: string) => {
		const input = document.createElement("tp-textfield");
		input.setAttribute("label", label);
		input.setAttribute("aria-label", label);
		input.setAttribute("size", "s");
		input.value = value;
		return input;
	};
	const title = field("Title", item.title);
	const description = field("Description", item.description);
	description.setAttribute("multiline", "");
	description.setAttribute("rows", "2");
	const save = () => {
		if (index === undefined)
			host.addMarker(item.lat, item.lon, title.value, description.value);
		else host.updateMarker(index, title.value, description.value);
	};
	panel.append(
		title,
		description,
		action("save-marker", "Save marker", save, true),
		action("cancel-marker", "Cancel", () => host.cancelMarker()),
	);
	panel.addEventListener("keydown", (event) => {
		if (event.isComposing) return;
		if (event.key === "Escape") host.cancelMarker();
		else if (event.key === "Enter" && title.contains(event.target as Node))
			save();
		else return;
		event.preventDefault();
		event.stopPropagation();
	});
	return panel;
}
