/** @module components/graph-geometric-optics/optics-constructions */
import type {
	TpGraphDocument,
	TpGraphPoint,
} from "../graph-editor/graph-editor.js";
import {
	angleMarkPath,
	measureAngleArms,
} from "../graph-geometry/angle-measure.js";
import {
	evaluateGeometry,
	type GeometryObject,
	type GeometryValue,
} from "../graph-geometry/geometry.js";

export type OpticsMeasure = "length" | "angle" | "area";
export type OpticsConstruction =
	| {
			kind: "impact";
			id: string;
			label?: string;
			source: string;
			impact: string;
	  }
	| { kind: "intersection"; id: string; label?: string; rays: string[] }
	| { kind: OpticsMeasure; id: string; points: string[] };

/** Reads the optional construction list, including scenes saved before construction tools existed. */
export function opticsConstructions(
	graph: TpGraphDocument,
): OpticsConstruction[] {
	const items = graph.data?.constructions;
	if (!Array.isArray(items)) return [];
	return items.filter((item): item is OpticsConstruction => {
		if (!item || typeof item.id !== "string") return false;
		if (item.kind === "intersection")
			return (
				Array.isArray(item.rays) &&
				item.rays.length === 2 &&
				item.rays.every((r: unknown) => typeof r === "string")
			);
		if (item.kind === "impact")
			return typeof item.source === "string" && typeof item.impact === "string";
		return (
			(item.kind === "angle" ||
				item.kind === "length" ||
				item.kind === "area") &&
			Array.isArray(item.points) &&
			item.points.every((p: unknown) => typeof p === "string") &&
			(item.kind === "area"
				? item.points.length >= 3
				: item.kind === "angle"
					? [2, 3].includes(item.points.length)
					: [1, 2].includes(item.points.length))
		);
	});
}

export function nextConstructionId(
	graph: TpGraphDocument,
	prefix: string,
): string {
	const ids = new Set(
		[...graph.nodes, ...opticsConstructions(graph)].map((object) => object.id),
	);
	let number = 1;
	while (ids.has(prefix + number)) number++;
	return prefix + number;
}

/** Evaluates the same measurement definitions as the geometry editor against the current trace. */
export function evaluateOpticsMeasure(
	kind: OpticsMeasure,
	ids: string[],
	supports: Map<string, GeometryValue>,
) {
	const objects: GeometryObject[] = [];
	const points: TpGraphPoint[] = [];
	for (const [i, id] of ids.entries()) {
		const support = supports.get(id);
		if (support?.kind === "point") {
			points.push(support.point);
			objects.push({
				id: `P${i}`,
				hidden: false,
				definition: { kind: "point", ...support.point },
			});
		} else if (support?.kind === "segment") {
			objects.push(
				{
					id: `A${i}`,
					hidden: false,
					definition: { kind: "point", ...support.first },
				},
				{
					id: `B${i}`,
					hidden: false,
					definition: { kind: "point", ...support.second },
				},
				{
					id: `P${i}`,
					hidden: false,
					definition: { kind: "segment", first: `A${i}`, second: `B${i}` },
				},
			);
			points.push(support.first, support.second);
		} else return;
	}
	const inputs = ids.map((_, i) => `P${i}`);
	if (kind === "area")
		objects.push({
			id: "polygon",
			hidden: false,
			definition: { kind: "polygon", vertices: inputs },
		});
	objects.push({
		id: "measure",
		hidden: false,
		definition: {
			kind: "measure",
			operation: kind,
			inputs: kind === "area" ? ["polygon"] : inputs,
		},
	});
	const value = evaluateGeometry(objects).values.get("measure");
	if (value?.kind !== "comment") return;
	let arc = "";
	let text = value.text.split(" = ").at(-1) ?? "";
	if (value.angleMark) {
		const m = value.angleMark;
		arc = angleMarkPath(m.vertex, m.start, m.sweep, m.right, m.right ? 12 : 20);
		if (m.right) text = "90°";
	} else if (kind === "angle") {
		const [a, v, b] = points;
		if (!a || !v || !b) return;
		const mark = measureAngleArms(
			{ x: a.x - v.x, y: a.y - v.y },
			{ x: b.x - v.x, y: b.y - v.y },
		);
		arc = angleMarkPath(
			v,
			mark.start,
			mark.sweep,
			mark.right,
			mark.right ? 12 : 20,
		);
	}
	return { points, arc, anchor: value.point, value: text };
}
