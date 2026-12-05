/**
 * @module components/logiku/scene
 */

import {
	contains,
	type Point,
	rowLabel,
} from "../../utilities/grid-outline.js";

const furniture = [
	["🪑", true, "chair", "chaise"],
	["🛋️", true, "armchair", "fauteuil"],
	["▧", true, "rug", "tapis"],
	["🛏️", true, "bed", "lit"],
	["🚗", true, "car", "voiture"],
	["💧", true, "oil slick", "tache d'huile"],
	["🟤", true, "mud", "tache de boue"],
	["🪴", false, "plant", "plante"],
	["▤", false, "table"],
	["📚", false, "shelf", "shelves", "étagère", "étagères"],
	["📺", false, "television", "téléviseur"],
	["📦", false, "box", "carton"],
	["🧾", false, "cash register", "caisse enregistreuse"],
	["🪨", false, "rock", "rocher"],
	["🧱", false, "rubble", "gravats"],
	["🗿", false, "statue"],
	["🗄️", false, "locker", "casier"],
	["🥊", false, "punching bag", "sac de frappe"],
	["⛽", false, "gas pump", "pompe à essence"],
	["🌳", false, "tree", "arbre"],
	["📦", false, "crate", "caisse"],
	["🗑️", false, "bin", "poubelle"],
] as const;
const normalize = (text: string) =>
	text
		.toLowerCase()
		.normalize("NFD")
		.replace(/\p{M}/gu, "")
		.replaceAll("’", "'")
		.trim();
const catalog = new Map<string, { icon: string; passable: boolean }>();
for (const [icon, passable, ...names] of furniture)
	for (const name of names) catalog.set(normalize(name), { icon, passable });
interface Tile {
	coord: string;
	row: number;
	col: number;
	room: string;
	object: string;
	icon: string;
	blocked: boolean;
	walls: Map<string, string>;
}
function points(text: string): Point[] {
	const compact = text.toLowerCase().replace(/[\s,]+/g, "");
	if (!/^(?:[a-z]+[1-9]\d*)+$/.test(compact))
		throw Error(`Invalid coordinates: ${text}`);
	return Array.from(compact.matchAll(/([a-z]+)(\d+)/g), (m) => {
		let row = 0;
		for (const ch of m[1] ?? "") row = row * 26 + ch.charCodeAt(0) - 96;
		return { row: row - 1, col: Number(m[2]) - 1 };
	});
}
function definitions(list?: Element) {
	const entries = new Map<string, Element>();
	if (!list) return entries;
	const children = Array.from(list.children);
	for (let i = 0; i < children.length; i += 2) {
		const dt = children[i],
			dd = children[i + 1];
		if (dt?.localName !== "dt" || dd?.localName !== "dd")
			throw Error("Each term needs one definition.");
		const name = dt.textContent.trim();
		if (!name || entries.has(name))
			throw Error("Use a distinct name for each definition.");
		entries.set(name, dd);
	}
	return entries;
}
function pairs(list?: Element) {
	return new Map(
		Array.from(definitions(list), ([name, dd]) => [
			name,
			dd.textContent.trim(),
		]),
	);
}
function nestedList(section: Element | undefined, tag: string) {
	if (!section || (!section.children.length && !section.textContent.trim()))
		return;
	const list = section.firstElementChild;
	if (list?.localName !== tag || section.children.length !== 1)
		throw Error(`Expected one nested <${tag}> list.`);
	return list;
}
function sectionItems(section: Element | undefined) {
	const list = nestedList(section, "ul");
	if (!list) return [];
	if (!list.children.length)
		return list.textContent
			.trim()
			.split(/\r?\n/)
			.map((line) => line.trim().replace(/^-\s+/, ""))
			.filter(Boolean);
	return Array.from(list.children, (li) => {
		if (li.localName !== "li") throw Error("Use one list item per entry.");
		return li.textContent.trim();
	});
}
const sides: Record<string, readonly [number, number, string]> = {
	N: [-1, 0, "S"],
	E: [0, 1, "W"],
	S: [1, 0, "N"],
	W: [0, -1, "E"],
};
/** Reads the authored scene lists into rooms, characters, objects and clues. */
export function readScene(host: HTMLElement) {
	const lists = Array.from(host.querySelectorAll(":scope > dl"));
	const sections = lists.length === 1 ? definitions(lists[0]) : undefined;
	const rooms = pairs(
		sections ? nestedList(sections.get("Zones"), "dl") : lists[0],
	);
	const people = pairs(
		sections ? nestedList(sections.get("Clues"), "dl") : lists[2],
	);
	const walls = pairs(
		sections ? nestedList(sections.get("Openings"), "dl") : lists[3],
	);
	if (!rooms.size || !people.size || lists.length > 4)
		throw Error("Define Zones and Clues in the investigation.");
	const objectGroups = sections
		? [
				{
					objects: pairs(nestedList(sections.get("Permitted"), "dl")),
					blocked: false,
				},
				{
					objects: pairs(nestedList(sections.get("Blocked"), "dl")),
					blocked: true,
				},
			]
		: [{ objects: pairs(lists[1]), blocked: undefined }];
	const clues = new Map(people);
	for (const label of clues.keys())
		if (!/^[A-LV]$/.test(label))
			throw Error("Use A–L for suspects and V for the victim.");
	if (![...clues.keys()].some((k) => k !== "V"))
		throw Error("Supply at least one suspect.");
	clues.delete("V");
	clues.set(
		"V",
		host.lang.toLowerCase().startsWith("fr")
			? "Elle était seule avec le meurtrier."
			: "The victim was alone with the murderer.",
	);
	const polygons = Array.from(rooms, ([name, text]) => ({
		name,
		vertices: points(text),
	}));
	const coords = polygons.flatMap((p) => p.vertices);
	const height = Math.max(...coords.map((v) => v.row)) + 1,
		width = Math.max(...coords.map((v) => v.col)) + 1;
	if (height !== clues.size || width !== clues.size)
		throw Error("Use one row and one column per person, including V.");
	const tiles: Tile[] = [];
	for (let row = 0; row < height; row++)
		for (let col = 0; col < width; col++) {
			const coord = rowLabel(row) + (col + 1);
			const matches = polygons.filter((p) => contains(p.vertices, row, col));
			const room = matches[0]?.name;
			if (!room || matches.length > 1)
				throw Error(
					`Check room outlines at ${coord}: ${matches.map((p) => p.name).join(", ") || "no room"}.`,
				);
			tiles.push({
				row,
				col,
				coord,
				room,
				object: "",
				icon: "",
				blocked: false,
				walls: new Map(),
			});
		}
	for (const { name } of polygons)
		if (!tiles.some((t) => t.room === name))
			throw Error(`Empty room outline: ${name}`);
	function at(p: Point) {
		const tile = tiles[p.row * width + p.col];
		if (!tile || tile.row !== p.row || tile.col !== p.col)
			throw Error("Object outside the board.");
		return tile;
	}
	for (const group of objectGroups)
		for (const [term, text] of group.objects) {
			const colon = term.indexOf(":");
			const name = (colon < 0 ? term : term.slice(0, colon)).trim();
			const explicitIcon = colon < 0 ? undefined : term.slice(colon + 1).trim();
			if (!name || explicitIcon === "")
				throw Error(`Use Name:emoji for a custom object: ${term}.`);
			const item = catalog.get(normalize(name));
			const icon = explicitIcon ?? item?.icon;
			if (!icon) throw Error(`Unknown object: ${name}. Supply Name:emoji.`);
			for (const p of points(text)) {
				const t = at(p);
				if (t.object) throw Error(`Two objects at ${t.coord}.`);
				Object.assign(t, {
					object: name,
					icon,
					blocked: group.blocked ?? !item?.passable,
				});
			}
		}
	for (const [name, text] of walls ?? []) {
		const kind = normalize(name);
		if (!["door", "porte", "window", "fenetre"].includes(kind))
			throw Error("Use Door or Window for wall openings.");
		for (const token of text.split(/[\s,]+/)) {
			const match = /^([a-z]+\d+):([NESW])$/i.exec(token);
			const point = match?.[1] && points(match[1])[0],
				side = match?.[2]?.toUpperCase();
			const direction = side && sides[side];
			if (!direction || !point || !side)
				throw Error(`Invalid wall edge: ${token}`);
			const t = at(point),
				[dr, dc, opposite] = direction;
			const neighbour = tiles.find(
				(n) => n.row === t.row + dr && n.col === t.col + dc,
			);
			if (neighbour?.room === t.room || t.walls.has(side))
				throw Error(`No available wall at ${token}.`);
			const opening = kind === "door" || kind === "porte" ? "door" : "window";
			t.walls.set(side, opening);
			neighbour?.walls.set(opposite, opening);
		}
	}
	const extras = sections
		? sectionItems(sections.get("Assertions"))
		: Array.from(host.querySelectorAll(":scope > ul > li"), (e) =>
				e.textContent.trim(),
			);
	const legacyAllRooms = !sections && host.hasAttribute("all-rooms");
	if (legacyAllRooms)
		extras.push(
			host.lang.toLowerCase().startsWith("fr")
				? "Il n’y avait pas de pièce vide."
				: "No room was empty.",
		);
	const requireAllRooms =
		legacyAllRooms ||
		extras.some((assertion) =>
			["no room was empty", "il n'y avait pas de piece vide"].includes(
				normalize(assertion).replace(/\.$/, ""),
			),
		);
	const answer = Array.from(host.querySelectorAll(":scope > ol > li"), (li) =>
		li.textContent.trim().toUpperCase(),
	);
	const key = new Map<string, string>();
	if (sections?.has("Solution")) {
		const coordinates = sectionItems(sections.get("Solution"));
		const ids = [...clues.keys()];
		if (coordinates.length !== ids.length)
			throw Error("Supply one solution coordinate per suspect, followed by V.");
		for (const [index, id] of ids.entries()) {
			const coord = coordinates[index]?.toLowerCase();
			const tile = tiles.find((t) => t.coord === coord);
			if (!tile || tile.blocked)
				throw Error(`Invalid solution coordinate for ${id}: ${coord}.`);
			key.set(id, tile.coord);
		}
	} else if (answer.length) {
		if (answer.length !== height) throw Error("Wrong number of solution rows.");
		for (const [row, line] of answer.entries()) {
			if (
				line.length !== width ||
				!/^[.A-LV]+$/.test(line) ||
				line.replaceAll(".", "").length !== 1
			)
				throw Error(
					"Use one letter per solution row and dots for empty cells.",
				);
			for (const [col, id] of [...line].entries())
				if (id !== ".") {
					const tile = at({ row, col });
					if (!clues.has(id) || key.has(id) || tile.blocked)
						throw Error(`Invalid solution at ${tile.coord}.`);
					key.set(id, tile.coord);
				}
		}
	}
	if (key.size) {
		const occupied = tiles.filter((t) => [...key.values()].includes(t.coord));
		if (
			requireAllRooms &&
			new Set(occupied.map((tile) => tile.room)).size !== rooms.size
		)
			throw Error("The solution must occupy every room.");
		const victimRoom = occupied.find((t) => t.coord === key.get("V"))?.room;
		if (
			new Set(occupied.map((t) => t.row)).size !== height ||
			new Set(occupied.map((t) => t.col)).size !== width ||
			occupied.filter((t) => t.room === victimRoom).length !== 2
		)
			throw Error(
				"The solution must use distinct rows and columns and leave the victim with exactly one suspect.",
			);
	}
	return {
		tiles,
		width,
		requireAllRooms,
		rooms: [...rooms.keys()],
		clues,
		extras,
		key,
	};
}
