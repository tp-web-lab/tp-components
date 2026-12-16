/** @module components/graph-geometric-optics @summary Paraxial geometric-optics bench and ABCD simulator. */
// tp-docgen:dependencies:start
/**
 * @tp-dependency tp-graph-editor
 * @summary Extensible interactive graph editor.
 */
/**
 * @tp-dependency tp-markdown
 * @summary Markdown rendering component.
 */
/**
 * @tp-dependency tp-numberfield
 * @summary Numeric field with an optional native range slider.
 */
/**
 * @tp-dependency tp-textfield
 * @summary Single-line and automatically growing multiline text field.
 */
// tp-docgen:dependencies:end

import {
	angleMarkPath,
	measureAngleArms,
} from "../graph-geometry/angle-measure.js";
import "../graph-geometry/geometry-actions.js";
import type { TpComponentStyle } from "../base/base.js";
import {
	TP_GRAPH_COMMENT,
	type TpGraphDocument,
	type TpGraphEdge,
	TpGraphEditor,
	type TpGraphNode,
	type TpGraphPoint,
} from "../graph-editor/graph-editor.js";
import {
	type GeometryValue,
	intersections,
} from "../graph-geometry/geometry.js";
import {
	evaluateOpticsMeasure,
	nextConstructionId,
	type OpticsConstruction,
	type OpticsMeasure,
	opticsConstructions,
} from "./optics-constructions.js";
import "../markdown/markdown.js";
import "../numberfield/numberfield.js";
import "../textfield/textfield.js";
import type { TpNumberfield } from "../numberfield/numberfield.js";
import type { TpTextfield } from "../textfield/textfield.js";
import style from "./graph-geometric-optics.css?inline";

export const TP_OPTICS_SOURCE = "optics-source";
export const TP_OPTICS_POINT_SOURCE = "optics-point-source";
export const TP_OPTICS_CONVERGING_LENS = "optics-converging-lens";
export const TP_OPTICS_DIVERGING_LENS = "optics-diverging-lens";
export const TP_OPTICS_BICONVEX_LENS = "optics-biconvex-lens";
export const TP_OPTICS_BICONCAVE_LENS = "optics-biconcave-lens";
export const TP_OPTICS_SCREEN = "optics-screen";
export const TP_OPTICS_WATER_DROP = "optics-water-drop";
export const TP_OPTICS_MEDIUM = "optics-medium";
export const TP_OPTICS_GRIN_MEDIUM = "optics-grin-medium";
export const TP_OPTICS_PLANE_INTERFACE = "optics-plane-interface";
export const TP_OPTICS_CURVED_INTERFACE = "optics-curved-interface";
export const TP_OPTICS_CONCAVE_INTERFACE = "optics-concave-interface";
export const TP_OPTICS_MIRROR = "optics-mirror";
export const TP_OPTICS_CONVEX_MIRROR = "optics-convex-mirror";
export const TP_OPTICS_CONCAVE_MIRROR = "optics-concave-mirror";
export type TpOpticsMatrix = readonly [number, number, number, number];
export interface TpOpticsMatrixStage {
	label: string;
	matrix: TpOpticsMatrix;
	cumulative: TpOpticsMatrix;
}
export interface TpOpticsAnalysis {
	axisY: number;
	sourceId: string;
	screenId: string | null;
	matrix: TpOpticsMatrix;
	stages: TpOpticsMatrixStage[];
	imageX: number | null;
	magnification: number | null;
	imageKind: "real" | "virtual" | "afocal";
	orientation: "upright" | "inverted" | "undefined";
}

const OPTICAL_TYPES = [
	TP_OPTICS_SOURCE,
	TP_OPTICS_POINT_SOURCE,
	TP_OPTICS_CONVERGING_LENS,
	TP_OPTICS_DIVERGING_LENS,
	TP_OPTICS_BICONVEX_LENS,
	TP_OPTICS_BICONCAVE_LENS,
	TP_OPTICS_SCREEN,
	TP_OPTICS_WATER_DROP,
	TP_OPTICS_MEDIUM,
	TP_OPTICS_GRIN_MEDIUM,
	TP_OPTICS_PLANE_INTERFACE,
	TP_OPTICS_CURVED_INTERFACE,
	TP_OPTICS_CONCAVE_INTERFACE,
	TP_OPTICS_MIRROR,
	TP_OPTICS_CONVEX_MIRROR,
	TP_OPTICS_CONCAVE_MIRROR,
] as const;
function isOpticsSource(node: Readonly<TpGraphNode>): boolean {
	return node.type === TP_OPTICS_SOURCE || node.type === TP_OPTICS_POINT_SOURCE;
}
function isCurvedInterface(node: Readonly<TpGraphNode>): boolean {
	return (
		node.type === TP_OPTICS_CURVED_INTERFACE ||
		node.type === TP_OPTICS_CONCAVE_INTERFACE
	);
}
function isSphericalLens(node: Readonly<TpGraphNode>): boolean {
	return (
		node.type === TP_OPTICS_BICONVEX_LENS ||
		node.type === TP_OPTICS_BICONCAVE_LENS
	);
}
function isOpticsMirror(node: Readonly<TpGraphNode>): boolean {
	return (
		node.type === TP_OPTICS_MIRROR ||
		node.type === TP_OPTICS_CONVEX_MIRROR ||
		node.type === TP_OPTICS_CONCAVE_MIRROR
	);
}
function objectDirection(node: Readonly<TpGraphNode>): "up" | "down" {
	return node.data?.direction === "down" ? "down" : "up";
}
interface OpticalImpact {
	surface: string;
	point: TpGraphPoint;
	normal: number;
	incoming: number;
	reflected?: number;
	transmitted?: number;
}
type RecordImpact = (impact: OpticalImpact) => void;

function angleMeasurementMarkup(hit: OpticalImpact, impactKey: string): string {
	const unit = (a: number) => ({ x: Math.cos(a), y: Math.sin(a) });
	const incidentArm = hit.incoming + Math.PI;
	const normal =
		hit.normal + (Math.cos(hit.normal - incidentArm) < 0 ? Math.PI : 0);
	const n = unit(normal);
	const { x, y } = hit.point;
	const arc = (label: string, start: number, end: number, radius: number) => {
		const mark = measureAngleArms(unit(start), unit(end));
		const middle = unit(start + mark.sweep / 2);
		const path = angleMarkPath(
			hit.point,
			mark.start,
			mark.sweep,
			mark.right,
			radius,
		);
		const text = mark.degrees.toLocaleString(undefined, {
			maximumFractionDigits: 1,
		});
		return `<path d="${path}"/><text data-measure-label="${escapeXml(JSON.stringify([impactKey, label]))}" x="${x + middle.x * (radius + 12)}" y="${y + middle.y * (radius + 12)}" text-anchor="middle">${label} = ${text}°</text>`;
	};
	return `<g class="tp-optics-angle-reading"><line class="tp-optics-normal" x1="${x - 70 * n.x}" y1="${y - 70 * n.y}" x2="${x + 70 * n.x}" y2="${y + 70 * n.y}"/>${arc("i", normal, incidentArm, 20)}${hit.reflected === undefined ? "" : arc("i′", normal, hit.reflected, 52)}${hit.transmitted === undefined ? "" : arc("r", normal + Math.PI, hit.transmitted, 32)}</g>`;
}
interface TpOpticsInterface {
	id: string;
	x: number;
	y: number;
	halfHeight: number;
	n1: number;
	n2: number;
	label: string;
}
type GrinProfile = "linear" | "radial" | "parabolic" | "custom";
type GrinExpression = (
	variables: Readonly<{ x: number; y: number; n0: number }>,
) => number;
const grinExpressionCache = new Map<string, GrinExpression>();
function escapeXml(value: string): string {
	return value
		.replaceAll("&", "&amp;")
		.replaceAll("<", "&lt;")
		.replaceAll(">", "&gt;")
		.replaceAll('"', "&quot;")
		.replaceAll("'", "&#39;");
}
function dataNumber(
	node: Readonly<TpGraphNode>,
	key: string,
	fallback: number,
): number {
	const value = node.data?.[key];
	return typeof value === "number" && Number.isFinite(value) ? value : fallback;
}
function grinProfile(node: Readonly<TpGraphNode>): GrinProfile {
	const profile = node.data?.profile;
	return profile === "linear" || profile === "radial" || profile === "custom"
		? profile
		: "parabolic";
}
function compileGrinExpression(source: string): GrinExpression {
	const cached = grinExpressionCache.get(source);
	if (cached) return cached;
	const tokens = [
		...source.matchAll(/\s*(?:(\d*\.?\d+(?:e[+-]?\d+)?)|([A-Za-z_]\w*)|(.))/g),
	].map((match) => match[1] ?? match[2] ?? match[3] ?? "");
	let position = 0;
	const peek = (): string | undefined => tokens[position];
	const take = (): string => tokens[position++] ?? "";
	const expression = (): GrinExpression => {
		let left = term();
		while (peek() === "+" || peek() === "-") {
			const operator = take();
			const right = term();
			const previous = left;
			left =
				operator === "+"
					? (variables) => previous(variables) + right(variables)
					: (variables) => previous(variables) - right(variables);
		}
		return left;
	};
	const term = (): GrinExpression => {
		let left = power();
		while (peek() === "*" || peek() === "/") {
			const operator = take();
			const right = power();
			const previous = left;
			left =
				operator === "*"
					? (variables) => previous(variables) * right(variables)
					: (variables) => previous(variables) / right(variables);
		}
		return left;
	};
	const power = (): GrinExpression => {
		const left = unary();
		if (peek() !== "^") return left;
		take();
		const right = power();
		return (variables) => left(variables) ** right(variables);
	};
	const unary = (): GrinExpression => {
		if (peek() === "+") {
			take();
			return unary();
		}
		if (peek() === "-") {
			take();
			const value = unary();
			return (variables) => -value(variables);
		}
		return primary();
	};
	const primary = (): GrinExpression => {
		const token = take();
		const numeric = Number(token);
		if (token !== "" && Number.isFinite(numeric)) return () => numeric;
		if (token === "(") {
			const value = expression();
			if (take() !== ")")
				throw new TypeError(
					"Missing closing parenthesis in the GRIN expression.",
				);
			return value;
		}
		if (token === "x" || token === "y" || token === "n0")
			return (variables) => variables[token];
		if (token === "pi") return () => Math.PI;
		if (token === "e") return () => Math.E;
		const functions: Record<string, (value: number) => number> = {
			abs: Math.abs,
			cos: Math.cos,
			exp: Math.exp,
			log: Math.log,
			sin: Math.sin,
			sqrt: Math.sqrt,
			tan: Math.tan,
		};
		const fn = functions[token];
		if (!fn || take() !== "(")
			throw new TypeError(
				`Unsupported token "${token}" in the GRIN expression.`,
			);
		const value = expression();
		if (take() !== ")")
			throw new TypeError(
				"Missing closing parenthesis in the GRIN expression.",
			);
		return (variables) => fn(value(variables));
	};
	const compiled = expression();
	if (position !== tokens.length)
		throw new TypeError(`Unexpected token "${peek()}" in the GRIN expression.`);
	grinExpressionCache.set(source, compiled);
	return compiled;
}
function grinIndex(
	node: Readonly<TpGraphNode>,
	worldX: number,
	worldY: number,
): number {
	const x = worldX - node.x;
	const y = worldY - node.y;
	const n0 = dataNumber(node, "baseIndex", 1.5);
	const profile = grinProfile(node);
	const gradient = dataNumber(node, "gradient", -0.001);
	const coefficient = dataNumber(node, "coefficient", 0.00002);
	if (profile === "linear") return n0 + gradient * y;
	if (profile === "radial") return n0 + gradient * Math.hypot(x, y);
	if (profile === "custom")
		return compileGrinExpression(
			typeof node.data?.expression === "string"
				? node.data.expression
				: "n0 - 0.00002*y^2",
		)({ x, y, n0 });
	return n0 - coefficient * y * y;
}
function curvedInterfaceRadius(node: Readonly<TpGraphNode>): number {
	const stored = dataNumber(node, "radius", 160);
	const curvature = node.data?.curvature;
	if (curvature === "concave") return -Math.abs(stored);
	if (curvature === "convex") return Math.abs(stored);
	return stored;
}
const mirrorShapes = {
	plane: { type: TP_OPTICS_MIRROR, label: "Plane mirror" },
	convex: { type: TP_OPTICS_CONVEX_MIRROR, label: "Convex mirror" },
	concave: { type: TP_OPTICS_CONCAVE_MIRROR, label: "Concave mirror" },
} as const;

function mirrorWidth(node: Readonly<TpGraphNode>): number {
	if ((node.data?.shape ?? "plane") === "plane") return 45;
	const radius = Math.abs(mirrorRadius(node));
	const halfHeight = opticalHeight(node) / 2;
	const sag = radius - Math.sqrt(Math.max(0, radius ** 2 - halfHeight ** 2));
	return Math.max(90, 2 * (sag + 3));
}
function mirrorRadius(node: Readonly<TpGraphNode>): number {
	const radius = Math.abs(dataNumber(node, "radius", 160));
	return node.data?.shape === "concave" ? -radius : radius;
}
const DEFAULT_OPTICAL_HEIGHT = 400;

function hasAdjustableAperture(node: Readonly<TpGraphNode>): boolean {
	return (
		node.type === TP_OPTICS_CONVERGING_LENS ||
		node.type === TP_OPTICS_DIVERGING_LENS ||
		node.type === TP_OPTICS_SCREEN ||
		node.type === TP_OPTICS_PLANE_INTERFACE ||
		isSphericalLens(node) ||
		isCurvedInterface(node) ||
		isOpticsMirror(node)
	);
}
function opticalHeight(node: Readonly<TpGraphNode>): number {
	// Older curved elements may only specify radii sized for the original aperture.
	if (isSphericalLens(node)) return dataNumber(node, "height", 160);
	if (
		isCurvedInterface(node) ||
		(isOpticsMirror(node) &&
			(node.data?.shape === "concave" || node.data?.shape === "convex"))
	)
		return dataNumber(node, "height", 240);
	return dataNumber(node, "height", DEFAULT_OPTICAL_HEIGHT);
}
function opticalInterfaces(
	graph: Readonly<TpGraphDocument>,
): TpOpticsInterface[] {
	const interfaces: TpOpticsInterface[] = [];
	for (const node of graph.nodes) {
		if (node.type === TP_OPTICS_PLANE_INTERFACE)
			interfaces.push({
				id: node.id,
				x: node.x,
				y: node.y,
				halfHeight: opticalHeight(node) / 2,
				n1: dataNumber(node, "leftIndex", 1),
				n2: dataNumber(node, "rightIndex", 1.5),
				label: node.label ?? node.id,
			});
		if (node.type === TP_OPTICS_MEDIUM) {
			const width = dataNumber(node, "width", 160);
			const index = dataNumber(node, "refractiveIndex", 1.5);
			const ambient = surroundingIndex(graph, node);
			const common = {
				y: node.y,
				halfHeight: dataNumber(node, "height", 240) / 2,
			};
			interfaces.push({
				...common,
				id: `${node.id}-left`,
				x: node.x - width / 2,
				n1: ambient,
				n2: index,
				label: `${node.label ?? node.id} entry`,
			});
			interfaces.push({
				...common,
				id: `${node.id}-right`,
				x: node.x + width / 2,
				n1: index,
				n2: ambient,
				label: `${node.label ?? node.id} exit`,
			});
		}
	}
	return interfaces.sort((a, b) => a.x - b.x);
}
function sphericalLensSurfaces(
	node: Readonly<TpGraphNode>,
): [TpGraphNode, TpGraphNode] {
	const thickness = dataNumber(node, "thickness", 100);
	const radius1 = dataNumber(
		node,
		"radius1",
		node.type === TP_OPTICS_BICONVEX_LENS ? 100 : -100,
	);
	const radius2 = dataNumber(
		node,
		"radius2",
		node.type === TP_OPTICS_BICONVEX_LENS ? -100 : 100,
	);
	const index = dataNumber(node, "refractiveIndex", 1.5);
	const height = dataNumber(node, "height", 160);
	return [
		{
			id: `${node.id}-front`,
			type: TP_OPTICS_CURVED_INTERFACE,
			x: node.x - thickness / 2,
			y: node.y,
			data: { radius: radius1, leftIndex: 1, rightIndex: index, height },
		},
		{
			id: `${node.id}-back`,
			type: TP_OPTICS_CURVED_INTERFACE,
			x: node.x + thickness / 2,
			y: node.y,
			data: { radius: radius2, leftIndex: index, rightIndex: 1, height },
		},
	];
}
function minimumSphericalLensThickness(node: Readonly<TpGraphNode>): number {
	const halfHeight = dataNumber(node, "height", 160) / 2;
	const radius1 = dataNumber(
		node,
		"radius1",
		node.type === TP_OPTICS_BICONVEX_LENS ? 100 : -100,
	);
	const radius2 = dataNumber(
		node,
		"radius2",
		node.type === TP_OPTICS_BICONVEX_LENS ? -100 : 100,
	);
	const sag = (radius: number): number =>
		radius -
		Math.sign(radius) *
			Math.sqrt(Math.max(0, radius * radius - halfHeight * halfHeight));
	return Math.max(1, Math.ceil(sag(radius1) - sag(radius2) + 5));
}
function multiply(left: TpOpticsMatrix, right: TpOpticsMatrix): TpOpticsMatrix {
	const [a, b, c, d] = left;
	const [e, f, g, h] = right;
	return [a * e + b * g, a * f + b * h, c * e + d * g, c * f + d * h];
}
function translation(distance: number): TpOpticsMatrix {
	return [1, distance, 0, 1];
}
function lensMatrix(focalLength: number): TpOpticsMatrix {
	return [1, 0, -1 / focalLength, 1];
}
function sphericalRefractionMatrix(
	n1: number,
	n2: number,
	radius: number,
): TpOpticsMatrix {
	return [1, 0, (n1 - n2) / (radius * n2), n1 / n2];
}
function sphericalLensFocalLength(node: Readonly<TpGraphNode>): number {
	const index = dataNumber(node, "refractiveIndex", 1.5);
	const thickness = dataNumber(node, "thickness", 100);
	const radius1 = dataNumber(node, "radius1", 100);
	const radius2 = dataNumber(node, "radius2", -100);
	const power =
		(index - 1) *
		(1 / radius1 -
			1 / radius2 +
			((index - 1) * thickness) / (index * radius1 * radius2));
	return Math.abs(power) < 1e-12 ? Number.POSITIVE_INFINITY : 1 / power;
}
function opticalFocalLength(node: Readonly<TpGraphNode>): number {
	return isSphericalLens(node)
		? sphericalLensFocalLength(node)
		: dataNumber(node, "focalLength", 100);
}

export function validateGeometricOpticsGraph(
	graph: Readonly<TpGraphDocument>,
): void {
	const sources = graph.nodes.filter(isOpticsSource);
	const screens = graph.nodes.filter((node) => node.type === TP_OPTICS_SCREEN);
	if (
		sources.length !== 1 &&
		graph.nodes.some((node) => node.type !== TP_GRAPH_COMMENT)
	)
		throw new TypeError("An optical bench requires exactly one source.");
	if (screens.length > 1)
		throw new TypeError("An optical bench accepts at most one screen.");
	for (const node of graph.nodes) {
		if (
			node.type !== TP_GRAPH_COMMENT &&
			!(OPTICAL_TYPES as readonly string[]).includes(node.type)
		)
			throw new TypeError(
				`Unsupported geometric-optics node type: ${node.type}`,
			);
		if (
			node.type === TP_OPTICS_CONVERGING_LENS ||
			node.type === TP_OPTICS_DIVERGING_LENS
		) {
			const focal = dataNumber(
				node,
				"focalLength",
				node.type === TP_OPTICS_CONVERGING_LENS ? 100 : -100,
			);
			if (
				focal === 0 ||
				(node.type === TP_OPTICS_CONVERGING_LENS && focal < 0) ||
				(node.type === TP_OPTICS_DIVERGING_LENS && focal > 0)
			)
				throw new TypeError(`Lens "${node.id}" has an invalid focal length.`);
		}
		if (
			node.type === TP_OPTICS_SOURCE &&
			node.data?.direction !== undefined &&
			node.data.direction !== "up" &&
			node.data.direction !== "down"
		)
			throw new TypeError(`Object "${node.id}" has an invalid direction.`);
		if (node.type === TP_OPTICS_WATER_DROP) {
			if (dataNumber(node, "radius", 100) <= 0)
				throw new TypeError("Water drop radius must be positive.");
			if (
				sources[0]?.type !== TP_OPTICS_POINT_SOURCE ||
				graph.nodes.some(
					(other) =>
						other !== node &&
						other !== sources[0] &&
						other.type !== TP_OPTICS_PLANE_INTERFACE &&
						!isCurvedInterface(other) &&
						other.type !== TP_GRAPH_COMMENT,
				)
			)
				throw new TypeError(
					"Use one point source, one water drop and optional refracting interfaces.",
				);
			if (
				Math.hypot(sources[0].x - node.x, sources[0].y - node.y) <
				dataNumber(node, "radius", 100)
			)
				throw new TypeError("Place the light source outside the water drop.");
		}
		if (isSphericalLens(node)) {
			const thickness = dataNumber(node, "thickness", 100);
			const index = dataNumber(node, "refractiveIndex", 1.5);
			const height = dataNumber(node, "height", 160);
			const radius1 = Math.abs(dataNumber(node, "radius1", 100));
			const radius2 = Math.abs(dataNumber(node, "radius2", 100));
			if (
				thickness < minimumSphericalLensThickness(node) ||
				index <= 0 ||
				height <= 0 ||
				height > radius1 * 2 ||
				height > radius2 * 2
			)
				throw new TypeError(
					`Spherical lens "${node.id}" has invalid optical properties.`,
				);
		}
		if (node.type === TP_OPTICS_MEDIUM) {
			if (
				dataNumber(node, "refractiveIndex", 1.5) <= 0 ||
				dataNumber(node, "width", 160) <= 0 ||
				dataNumber(node, "height", 240) <= 0
			)
				throw new TypeError(
					`Medium "${node.id}" has invalid optical properties.`,
				);
		}
		if (node.type === TP_OPTICS_GRIN_MEDIUM) {
			const width = dataNumber(node, "width", 180);
			const height = dataNumber(node, "height", 200);
			const step = dataNumber(node, "integrationStep", 2);
			if (width <= 0 || height <= 0 || step < 0.1 || step > 20)
				throw new TypeError(
					`GRIN medium "${node.id}" has invalid dimensions or integration step.`,
				);
			for (const x of [node.x - width / 2, node.x, node.x + width / 2])
				for (const y of [node.y - height / 2, node.y, node.y + height / 2]) {
					const index = grinIndex(node, x, y);
					if (!Number.isFinite(index) || index <= 0)
						throw new TypeError(
							`GRIN medium "${node.id}" produces an invalid refractive index.`,
						);
				}
		}
		if (
			node.type === TP_OPTICS_PLANE_INTERFACE &&
			(dataNumber(node, "leftIndex", 1) <= 0 ||
				dataNumber(node, "rightIndex", 1.5) <= 0 ||
				opticalHeight(node) <= 0)
		)
			throw new TypeError(
				`Interface "${node.id}" has invalid optical properties.`,
			);
		if (isCurvedInterface(node)) {
			const radius = curvedInterfaceRadius(node);
			const height = opticalHeight(node);
			if (
				dataNumber(node, "leftIndex", 1) <= 0 ||
				dataNumber(node, "rightIndex", 1.5) <= 0 ||
				radius === 0 ||
				height <= 0 ||
				height > Math.abs(radius) * 2
			)
				throw new TypeError(
					`Curved interface "${node.id}" has invalid optical properties.`,
				);
		}
		if (node.type === TP_OPTICS_POINT_SOURCE) {
			const rayCount = dataNumber(node, "rayCount", 3);
			const openingAngle = dataNumber(node, "openingAngle", 60);
			const orientationAngle = dataNumber(node, "orientationAngle", 0);
			if (
				!Number.isInteger(rayCount) ||
				rayCount < 1 ||
				rayCount > 10 ||
				openingAngle < 0 ||
				openingAngle > 360 ||
				orientationAngle < -180 ||
				orientationAngle > 180
			)
				throw new TypeError(
					`Point source "${node.id}" has invalid emission properties.`,
				);
		}
		if (isOpticsMirror(node)) {
			const shape = node.data?.shape ?? "plane";
			const height = opticalHeight(node);
			const radius = Math.abs(dataNumber(node, "radius", 160));
			if (
				(shape !== "plane" && shape !== "convex" && shape !== "concave") ||
				height <= 0 ||
				(shape !== "plane" && (radius === 0 || height > radius * 2))
			)
				throw new TypeError(
					`Mirror "${node.id}" has invalid optical properties.`,
				);
		}
	}
	if (graph.edges.length > 0)
		throw new TypeError(
			"Optical rays are computed automatically; graph edges are not used.",
		);
	if (screens[0] && (screens[0]?.x ?? 0) <= (sources[0]?.x ?? 0))
		throw new TypeError(
			"The screen must be placed to the right of the source.",
		);
}

export function analyzeGeometricOptics(
	graph: Readonly<TpGraphDocument>,
): TpOpticsAnalysis {
	validateGeometricOpticsGraph(graph);
	const source = graph.nodes.find(isOpticsSource);
	if (!source)
		throw new TypeError("An optical bench requires exactly one source.");
	const screen = graph.nodes.find((node) => node.type === TP_OPTICS_SCREEN);
	const axisY = opticalAxisY(graph);
	const lenses = graph.nodes
		.filter(
			(node) =>
				node.type === TP_OPTICS_CONVERGING_LENS ||
				node.type === TP_OPTICS_DIVERGING_LENS ||
				isSphericalLens(node),
		)
		.filter(
			(node) =>
				Math.abs(node.y - axisY) < 0.5 &&
				node.x > source.x &&
				(!screen || node.x < screen.x),
		)
		.sort((a, b) => a.x - b.x);
	const stages: TpOpticsMatrixStage[] = [];
	let cumulative: TpOpticsMatrix = [1, 0, 0, 1];
	let x = source.x;
	for (const lens of lenses) {
		const thickness = isSphericalLens(lens)
			? dataNumber(lens, "thickness", 100)
			: 0;
		const entryX = lens.x - thickness / 2;
		const free = translation(entryX - x);
		cumulative = multiply(free, cumulative);
		stages.push({
			label: `Free space ${entryX - x}`,
			matrix: free,
			cumulative,
		});
		if (isSphericalLens(lens)) {
			const index = dataNumber(lens, "refractiveIndex", 1.5);
			const radius1 = dataNumber(lens, "radius1", 100);
			const radius2 = dataNumber(lens, "radius2", -100);
			const front = sphericalRefractionMatrix(1, index, radius1);
			cumulative = multiply(front, cumulative);
			stages.push({
				label: `${lens.label ?? lens.id} front (R = ${radius1})`,
				matrix: front,
				cumulative,
			});
			const inside = translation(thickness);
			cumulative = multiply(inside, cumulative);
			stages.push({
				label: `${lens.label ?? lens.id} glass (${thickness})`,
				matrix: inside,
				cumulative,
			});
			const back = sphericalRefractionMatrix(index, 1, radius2);
			cumulative = multiply(back, cumulative);
			stages.push({
				label: `${lens.label ?? lens.id} back (R = ${radius2})`,
				matrix: back,
				cumulative,
			});
			x = lens.x + thickness / 2;
		} else {
			const focal = dataNumber(lens, "focalLength", 100);
			const refraction = lensMatrix(focal);
			cumulative = multiply(refraction, cumulative);
			stages.push({
				label: `${lens.label ?? lens.id} (f = ${focal})`,
				matrix: refraction,
				cumulative,
			});
			x = lens.x;
		}
	}
	const afterLastLens = cumulative;
	const [, b, c, d] = afterLastLens;
	const imageDistance =
		lenses.length === 0 || Math.abs(d) < 1e-12 ? null : -b / d;
	const imageX = imageDistance === null ? null : x + imageDistance;
	const magnification =
		imageDistance === null ? null : afterLastLens[0] + imageDistance * c;
	const observationX = screen?.x ?? imageX ?? x + 200;
	const free = translation(observationX - x);
	cumulative = multiply(free, cumulative);
	stages.push({
		label: `${screen ? "Free space" : "Image plane"} ${observationX - x}`,
		matrix: free,
		cumulative,
	});
	return {
		axisY,
		sourceId: source.id,
		screenId: screen?.id ?? null,
		matrix: cumulative,
		stages,
		imageX,
		magnification,
		imageKind:
			imageDistance === null
				? "afocal"
				: imageDistance >= 0
					? "real"
					: "virtual",
		orientation:
			magnification === null
				? "undefined"
				: magnification < 0
					? "inverted"
					: "upright",
	};
}

function objectMarkup(node: Readonly<TpGraphNode>, selected: boolean): string {
	const height = Math.max(10, Math.abs(dataNumber(node, "height", 60)));
	const direction = objectDirection(node) === "up" ? -1 : 1;
	const tip = direction * height;
	const arrowBase = tip - direction * 10;
	const content = `<path class="tp-graph-shape tp-optics-object${selected ? " is-selected" : ""}" d="M0 0V${tip}M-7 ${arrowBase}L0 ${tip}L7 ${arrowBase}"/><text class="tp-graph-label" y="${direction < 0 ? 20 : -12}" text-anchor="middle">${escapeXml(node.label ?? "Object")}</text>`;
	return node.id === "preview"
		? `<g class="tp-optics-object-preview" transform="translate(0 ${(-direction * height) / 2})">${content}</g>`
		: content;
}
function pointSourceMarkup(
	node: Readonly<TpGraphNode>,
	selected: boolean,
): string {
	return `<circle class="tp-graph-shape tp-optics-point-source${selected ? " is-selected" : ""}" r="7"/><circle class="tp-optics-point-source-halo" r="12"/><text class="tp-graph-label" y="27" text-anchor="middle">${escapeXml(node.label ?? "Point source")}</text>`;
}
function lensMarkup(
	node: Readonly<TpGraphNode>,
	selected: boolean,
	converging: boolean,
	halfHeight: number,
	colorIndex: number,
): string {
	const arrowInset = 10;
	const path = converging
		? `M0 ${-halfHeight}V${halfHeight}M-8 ${-halfHeight + arrowInset}L0 ${-halfHeight}L8 ${-halfHeight + arrowInset}M-8 ${halfHeight - arrowInset}L0 ${halfHeight}L8 ${halfHeight - arrowInset}`
		: `M0 ${-halfHeight}V${halfHeight}M-8 ${-halfHeight - arrowInset}L0 ${-halfHeight}L8 ${-halfHeight - arrowInset}M-8 ${halfHeight + arrowInset}L0 ${halfHeight}L8 ${halfHeight + arrowInset}`;
	return `<path class="tp-graph-shape tp-optics-lens tp-optics-color-${colorIndex} ${converging ? "is-converging" : "is-diverging"}${selected ? " is-selected" : ""}" d="${path}"/><text class="tp-graph-label" y="${halfHeight + 18}" text-anchor="middle">${escapeXml(node.label ?? "Lens")}</text>`;
}
function screenMarkup(
	node: Readonly<TpGraphNode>,
	selected: boolean,
	halfHeight: number,
	colorIndex: number,
): string {
	const width = node.id === "preview" ? 22 : 10;
	return `<rect class="tp-graph-shape tp-optics-screen tp-optics-color-${colorIndex}${selected ? " is-selected" : ""}" x="${-width / 2}" y="${-halfHeight}" width="${width}" height="${halfHeight * 2}"/><text class="tp-graph-label" y="${halfHeight + 16}" text-anchor="middle">${escapeXml(node.label ?? "Screen")}</text>`;
}
/** Determine the surrounding index when a source starts on either side of an interface. */
function surroundingIndex(
	graph: Readonly<TpGraphDocument>,
	point: TpGraphPoint,
): number {
	let index = 1;
	let nearest = Infinity;
	for (const node of graph.nodes) {
		if (node.type !== TP_OPTICS_PLANE_INTERFACE && !isCurvedInterface(node))
			continue;
		const y = point.y - node.y;
		if (Math.abs(y) > opticalHeight(node) / 2) continue;
		let x = node.x;
		if (isCurvedInterface(node)) {
			const radius = curvedInterfaceRadius(node);
			x += radius - Math.sign(radius) * Math.sqrt(radius ** 2 - y ** 2);
		}
		const distance = Math.abs(x - point.x);
		if (distance < nearest) {
			nearest = distance;
			index =
				point.x < x
					? dataNumber(node, "leftIndex", 1)
					: dataNumber(node, "rightIndex", 1.5);
		}
	}
	return index;
}

/** March between finite refracting surfaces until the ray reaches the drop or the bench edge. */
function traceDropExterior(
	start: TpGraphPoint,
	angle: number,
	graph: TpGraphDocument,
	axisY: number,
	drop?: TpGraphNode,
	record?: RecordImpact,
) {
	const points = [start];
	let ambient = drop ? surroundingIndex(graph, start) : 1;
	// Bound paths trapped by repeated total internal reflections.
	for (let bounce = 0; bounce < 128; bounce++) {
		const pos = points[points.length - 1] as TpGraphPoint;
		const dir = { x: Math.cos(angle), y: Math.sin(angle) };
		const advance = (t: number) => ({
			x: pos.x + t * dir.x,
			y: pos.y + t * dir.y,
		});
		const edgeX =
			dir.x === 0 ? Infinity : ((dir.x > 0 ? 1000 : 0) - pos.x) / dir.x;
		const edgeY =
			dir.y === 0 ? Infinity : (axisY + Math.sign(dir.y) * 250 - pos.y) / dir.y;
		let distance = Math.max(0, Math.min(edgeX, edgeY));
		let nextAngle = angle;
		let nextIndex = ambient;
		let impactRecord: OpticalImpact | undefined;
		let crosses = false;
		for (const node of graph.nodes) {
			if (node.type !== TP_OPTICS_PLANE_INTERFACE && !isCurvedInterface(node))
				continue;
			const t = (node.x - pos.x) / dir.x;
			const hit = isCurvedInterface(node)
				? curvedInterfaceHit(node, pos, dir)
				: t > 1e-6 &&
						Number.isFinite(t) &&
						Math.abs(advance(t).y - node.y) <= opticalHeight(node) / 2
					? { distance: t, normal: { x: 1, y: 0 } }
					: null;
			if (!hit || hit.distance >= distance) continue;
			const forward = dir.x * hit.normal.x + dir.y * hit.normal.y > 0;
			const left = dataNumber(node, "leftIndex", 1),
				right = dataNumber(node, "rightIndex", 1.5);
			const from = forward ? left : right,
				to = forward ? right : left;
			const normal =
				Math.atan2(hit.normal.y, hit.normal.x) + (forward ? 0 : Math.PI);
			const sin = (from / to) * Math.sin(angle - normal);
			distance = hit.distance;
			crosses = true;
			ambient = from;
			nextIndex = Math.abs(sin) > 1 ? from : to;
			nextAngle =
				Math.abs(sin) > 1
					? 2 * normal + Math.PI - angle
					: normal + Math.asin(sin);
			impactRecord = {
				surface: node.id,
				point: advance(distance),
				normal,
				incoming: angle,
				...(Math.abs(sin) > 1
					? { reflected: nextAngle }
					: { transmitted: nextAngle }),
			};
		}
		if (drop) {
			const radius = dataNumber(drop, "radius", 100);
			const dx = drop.x - pos.x,
				dy = drop.y - pos.y;
			const impact = (dx * dir.y - dy * dir.x) / radius;
			if (Math.abs(impact) < 1) {
				const i = Math.asin(impact);
				const t = dx * dir.x + dy * dir.y - radius * Math.cos(i);
				if (t >= 0 && t < distance) {
					const entry = advance(t);
					points.push(entry);
					return { points, hit: { entry, angle, i, impact, ambient } };
				}
			}
		}
		if (impactRecord) record?.(impactRecord);
		points.push(advance(distance));
		if (!crosses) break;
		angle = nextAngle;
		ambient = nextIndex;
	}
	return { points, hit: null };
}

const SPECTRUM: readonly (readonly [number, string])[] = [
	[420, "#7947d5"],
	[470, "#3479ea"],
	[530, "#249d55"],
	[585, "#dab800"],
	[650, "#e94836"],
];

function supportsDispersion(node: Readonly<TpGraphNode>): boolean {
	return (
		node.type === TP_OPTICS_WATER_DROP ||
		node.type === TP_OPTICS_MEDIUM ||
		node.type === TP_OPTICS_GRIN_MEDIUM ||
		node.type === TP_OPTICS_PLANE_INTERFACE ||
		isCurvedInterface(node) ||
		isSphericalLens(node)
	);
}

function isDispersive(node: Readonly<TpGraphNode>): boolean {
	return (
		supportsDispersion(node) &&
		(node.data?.dispersive === true ||
			(node.type === TP_OPTICS_WATER_DROP && node.data?.dispersive !== false))
	);
}

/** Illustrative Cauchy law, preserving the authored index at 585 nm and vacuum at 1. */
function spectralGraph(graph: TpGraphDocument, nm: number): TpGraphDocument {
	const index = (n: number) =>
		n === 1 ? 1 : Math.max(0.01, n + 10000 * (1 / nm ** 2 - 1 / 585 ** 2));
	return {
		...graph,
		nodes: graph.nodes.map((node) => {
			if (!isDispersive(node)) return node;
			const data = { ...node.data };
			if (node.type === TP_OPTICS_PLANE_INTERFACE || isCurvedInterface(node)) {
				data.leftIndex = index(dataNumber(node, "leftIndex", 1));
				data.rightIndex = index(dataNumber(node, "rightIndex", 1.5));
			} else if (node.type === TP_OPTICS_GRIN_MEDIUM) {
				data.baseIndex = index(dataNumber(node, "baseIndex", 1.5));
			} else if (node.type !== TP_OPTICS_WATER_DROP) {
				data.refractiveIndex = index(dataNumber(node, "refractiveIndex", 1.5));
			}
			return { ...node, data };
		}),
	};
}

/** Trace the direct and internally reflected branches in a dispersive water drop. */
function waterDropRay(
	source: TpGraphPoint,
	drop: TpGraphNode,
	angle: number,
	axisY: number,
	graph: TpGraphDocument,
	ray: number,
	record?: RecordImpact,
): string {
	const radius = dataNumber(drop, "radius", 100);
	const advance = (p: TpGraphPoint, direction: number, distance: number) => ({
		x: p.x + distance * Math.cos(direction),
		y: p.y + distance * Math.sin(direction),
	});
	const line = (points: TpGraphPoint[], color: string, branch: string) =>
		`<polyline data-ray-path="${ray + 1} ${branch}" class="tp-optics-ray" stroke="${color}" points="${points.map((p) => `${p.x},${p.y}`).join(" ")}"/>`;
	let rays = "";
	const incidentAngle = angle;
	const exteriorDispersive = graph.nodes.some(
		(node) => node !== drop && isDispersive(node),
	);
	for (const [nm, color] of graph.nodes.some(isDispersive)
		? SPECTRUM
		: ([[585, "currentColor"]] as const)) {
		const wavelengthGraph = spectralGraph(graph, nm);
		const incoming = traceDropExterior(
			source,
			incidentAngle,
			wavelengthGraph,
			axisY,
			drop,
			exteriorDispersive
				? (hit) => record?.({ ...hit, surface: `${hit.surface} ${nm} nm` })
				: !rays
					? record
					: undefined,
		);
		if (!rays || exteriorDispersive)
			rays += line(
				incoming.points,
				exteriorDispersive ? color : "currentColor",
				exteriorDispersive ? `${nm} incident` : "incident",
			);
		if (!incoming.hit) continue;
		const { entry, i, impact, ambient } = incoming.hit;
		angle = incoming.hit.angle;
		const branch = (part: string, hit: OpticalImpact) =>
			record?.({
				...hit,
				surface: `${drop.id} ${nm} nm ${part} · ${hit.surface}`,
			});
		const exterior = (point: TpGraphPoint, direction: number, label: string) =>
			traceDropExterior(
				point,
				direction,
				wavelengthGraph,
				axisY,
				undefined,
				(hit) => branch(label, hit),
			).points;
		const index = 1.32 + 10000 / (isDispersive(drop) ? nm : 585) ** 2;
		const sine = (impact * ambient) / index;
		if (Math.abs(sine) > 1) {
			const reflected = angle + Math.PI - 2 * i;
			branch("entry", {
				surface: drop.id,
				point: entry,
				normal: angle - i,
				incoming: angle,
				reflected,
			});
			rays += line(
				exterior(entry, reflected, "entry reflection"),
				color,
				`${nm} reflected`,
			);
			continue;
		}
		const r = Math.asin(sine);
		const inside = angle - i + r;
		const chord = 2 * radius * Math.cos(r);
		const back = advance(entry, inside, chord);
		const normal = inside + r;
		const transmitted = normal - i;
		const reflected = normal + Math.PI + r;
		const exit = advance(back, reflected, chord);
		branch("entry", {
			surface: drop.id,
			point: entry,
			normal: angle - i,
			incoming: angle,
			transmitted: inside,
		});
		branch("back", {
			surface: drop.id,
			point: back,
			normal,
			incoming: inside,
			reflected,
			transmitted,
		});
		branch("exit", {
			surface: drop.id,
			point: exit,
			normal: reflected + r,
			incoming: reflected,
			transmitted: reflected + r - i,
		});
		rays += line(
			[entry, ...exterior(back, transmitted, "direct")],
			color,
			`${nm} direct`,
		);
		rays += line(
			[back, ...exterior(exit, reflected + r - i, "secondary")],
			color,
			`${nm} secondary`,
		);
	}
	return rays;
}

function mediumMarkup(
	node: Readonly<TpGraphNode>,
	selected: boolean,
	colorIndex: number,
): string {
	const width = dataNumber(node, "width", 160);
	const height = dataNumber(node, "height", 240);
	const index = dataNumber(node, "refractiveIndex", 1.5);
	return `<rect class="tp-graph-shape tp-optics-medium tp-optics-color-${colorIndex}${selected ? " is-selected" : ""}" x="${-width / 2}" y="${-height / 2}" width="${width}" height="${height}"/><text class="tp-graph-label" y="${-height / 2 + 18}" text-anchor="middle">${escapeXml(node.label ?? "Medium")} · n=${index}</text>`;
}
function grinMediumMarkup(
	node: Readonly<TpGraphNode>,
	selected: boolean,
	colorIndex: number,
): string {
	const width = dataNumber(node, "width", 180);
	const height = dataNumber(node, "height", 200);
	const columns = node.id === "preview" ? 6 : 18;
	const rows = node.id === "preview" ? 6 : 12;
	const samples: Array<{ x: number; y: number; value: number }> = [];
	for (let row = 0; row < rows; row += 1)
		for (let column = 0; column < columns; column += 1) {
			const x = -width / 2 + ((column + 0.5) * width) / columns;
			const y = -height / 2 + ((row + 0.5) * height) / rows;
			samples.push({ x, y, value: grinIndex(node, node.x + x, node.y + y) });
		}
	const values = samples.map((sample) => sample.value);
	const minimum = Math.min(...values);
	const maximum = Math.max(...values);
	const range = Math.max(1e-9, maximum - minimum);
	const cells = samples
		.map(
			(sample) =>
				`<rect class="tp-optics-grin-cell" x="${sample.x - width / columns / 2}" y="${sample.y - height / rows / 2}" width="${width / columns + 0.2}" height="${height / rows + 0.2}" fill-opacity="${(0.1 + (0.4 * (sample.value - minimum)) / range).toFixed(3)}"/>`,
		)
		.join("");
	const legend =
		node.id === "preview"
			? ""
			: `<g class="tp-optics-grin-legend" transform="translate(${-width / 2} ${height / 2 + 16})"><rect width="${width}" height="7"/><text y="20">n min ${minimum.toFixed(3)}</text><text x="${width}" y="20" text-anchor="end">n max ${maximum.toFixed(3)}</text></g>`;
	return `<g class="tp-optics-grin-field tp-optics-color-${colorIndex}">${cells}</g><rect class="tp-graph-shape tp-optics-grin-medium tp-optics-color-${colorIndex}${selected ? " is-selected" : ""}" x="${-width / 2}" y="${-height / 2}" width="${width}" height="${height}"/><text class="tp-graph-label" y="${-height / 2 + 18}" text-anchor="middle">${escapeXml(node.label ?? "GRIN medium")} · ${grinProfile(node)}</text>${legend}`;
}
function planeInterfaceMarkup(
	node: Readonly<TpGraphNode>,
	selected: boolean,
	colorIndex: number,
): string {
	const halfHeight = opticalHeight(node) / 2;
	return `<path class="tp-graph-shape tp-optics-plane-interface tp-optics-color-${colorIndex}${selected ? " is-selected" : ""}" d="M0 ${-halfHeight}V${halfHeight}"/><line class="tp-optics-normal" x1="-30" y1="0" x2="30" y2="0"/><text class="tp-graph-label" y="${halfHeight + 18}" text-anchor="middle">${escapeXml(node.label ?? "Plane interface")}</text>`;
}
/** Local vertices shared by the interface stroke and the medium background. */
function interfaceProfile(node: Readonly<TpGraphNode>): TpGraphPoint[] {
	const half = opticalHeight(node) / 2;
	if (!isCurvedInterface(node))
		return [
			{ x: 0, y: -half },
			{ x: 0, y: half },
		];
	const radius = curvedInterfaceRadius(node);
	return Array.from({ length: 25 }, (_, i) => {
		const y = -half + (i * 2 * half) / 24;
		return {
			x:
				radius -
				Math.sign(radius) * Math.sqrt(Math.max(0, radius * radius - y * y)),
			y,
		};
	});
}

function interfaceBackground(
	graph: TpGraphDocument,
	top: number,
	bottom: number,
): string {
	const faces = graph.nodes
		.filter(
			(node) =>
				node.type === TP_OPTICS_PLANE_INTERFACE || isCurvedInterface(node),
		)
		.sort((a, b) => a.x - b.x);
	if (!faces.length) return "";
	const boundaries = faces.map((node) => {
		const profile = interfaceProfile(node).map((p) => ({
			x: p.x + node.x,
			y: p.y + node.y,
		}));
		const first = profile[0] as TpGraphPoint,
			last = profile[profile.length - 1] as TpGraphPoint;
		return [
			{ x: first.x, y: Math.min(top, first.y) },
			...profile,
			{ x: last.x, y: Math.max(bottom, last.y) },
		];
	});
	const leftEdge = [
		{ x: 0, y: top },
		{ x: 0, y: bottom },
	];
	const rightEdge = [
		{ x: 1000, y: top },
		{ x: 1000, y: bottom },
	];
	const patches: string[] = [];
	for (let i = 0; i <= faces.length; i++) {
		const left = faces[i - 1],
			right = faces[i];
		const lowerOnLeft =
			right &&
			dataNumber(right, "leftIndex", 1) < dataNumber(right, "rightIndex", 1.5);
		const lowerOnRight =
			left &&
			dataNumber(left, "rightIndex", 1.5) < dataNumber(left, "leftIndex", 1);
		if (!lowerOnLeft && !lowerOnRight) continue;
		const points = [
			...(boundaries[i - 1] ?? leftEdge),
			...[...(boundaries[i] ?? rightEdge)].reverse(),
		];
		patches.push(
			`<polygon points="${points.map((p) => `${p.x},${p.y - top}`).join(" ")}"/>`,
		);
	}
	return patches.length
		? `<svg class="tp-optics-interface-background" x="0" y="${top}" width="1000" height="${bottom - top}" overflow="hidden" pointer-events="none" aria-hidden="true">${patches.join("")}</svg>`
		: "";
}
function curvedInterfaceMarkup(
	node: Readonly<TpGraphNode>,
	selected: boolean,
	colorIndex: number,
): string {
	const halfHeight = opticalHeight(node) / 2;
	const points = interfaceProfile(node).map(({ x, y }) => `${x},${y}`);
	return `<polyline class="tp-graph-shape tp-optics-curved-interface tp-optics-color-${colorIndex}${selected ? " is-selected" : ""}" points="${points.join(" ")}"/><line class="tp-optics-normal" x1="-30" y1="0" x2="30" y2="0"/><text class="tp-graph-label" y="${halfHeight + 18}" text-anchor="middle">${escapeXml(node.label ?? "Curved interface")}</text>`;
}
function sphericalLensMarkup(
	node: Readonly<TpGraphNode>,
	selected: boolean,
	colorIndex: number,
): string {
	const halfHeight = dataNumber(node, "height", 160) / 2;
	const [front, back] = sphericalLensSurfaces(node);
	const surfacePoints = (surface: Readonly<TpGraphNode>): TpGraphPoint[] => {
		const radius = curvedInterfaceRadius(surface);
		const points: TpGraphPoint[] = [];
		for (let index = 0; index <= 32; index += 1) {
			const y = -halfHeight + (index * halfHeight * 2) / 32;
			points.push({
				x:
					surface.x -
					node.x +
					radius -
					Math.sign(radius) * Math.sqrt(Math.max(0, radius * radius - y * y)),
				y,
			});
		}
		return points;
	};
	const frontPoints = surfacePoints(front);
	const backPoints = surfacePoints(back);
	const outline = [...frontPoints, ...[...backPoints].reverse()];
	return `<polygon class="tp-graph-shape tp-optics-spherical-lens tp-optics-color-${colorIndex}${selected ? " is-selected" : ""}" points="${outline.map((point) => `${point.x},${point.y}`).join(" ")}"/><text class="tp-graph-label" y="${halfHeight + 18}" text-anchor="middle">${escapeXml(node.label ?? "Spherical lens")}</text>`;
}
function mirrorMarkup(
	node: Readonly<TpGraphNode>,
	selected: boolean,
	colorIndex: number,
): string {
	const halfHeight = opticalHeight(node) / 2;
	const shape = node.data?.shape ?? "plane";
	const points: string[] = [];
	if (shape === "plane") points.push(`0,${-halfHeight}`, `0,${halfHeight}`);
	else {
		const radius = mirrorRadius(node);
		for (let index = 0; index <= 24; index += 1) {
			const y = -halfHeight + (index * halfHeight * 2) / 24;
			const x =
				radius -
				Math.sign(radius) * Math.sqrt(Math.max(0, radius * radius - y * y));
			points.push(`${x},${y}`);
		}
	}
	// Palette previews are strongly downscaled: use a wider geometric offset so
	// the non-reflecting black back remains visible beside the coloured face.
	const backingOffset = node.id === "preview" ? 16 : 3;
	const backing = points
		.map((point) => {
			const [x, y] = point.split(",").map(Number);
			return `${(x ?? 0) + backingOffset},${y ?? 0}`;
		})
		.join(" ");
	const previewBacking =
		node.id === "preview" ? ' is-preview" style="stroke:#000' : "";
	return `<polyline fill-opacity="0" class="tp-optics-mirror-backing${previewBacking}" points="${backing}"/><polyline fill-opacity="0" class="tp-graph-shape tp-optics-mirror tp-optics-color-${colorIndex}${selected ? " is-selected" : ""}" points="${points.join(" ")}"/><text class="tp-graph-label" y="${halfHeight + 18}" text-anchor="middle">${escapeXml(node.label ?? "Mirror")}</text>`;
}
function curvedInterfaceHit(
	node: Readonly<TpGraphNode>,
	start: TpGraphPoint,
	incident: TpGraphPoint,
) {
	const radius = curvedInterfaceRadius(node);
	const center = { x: node.x + radius, y: node.y };
	const offset = { x: start.x - center.x, y: start.y - center.y };
	const b = 2 * (offset.x * incident.x + offset.y * incident.y);
	const c = offset.x * offset.x + offset.y * offset.y - radius * radius;
	const discriminant = b * b - 4 * c;
	if (discriminant < 0) return null;
	const roots = [
		(-b - Math.sqrt(discriminant)) / 2,
		(-b + Math.sqrt(discriminant)) / 2,
	]
		.filter((root) => root > 1e-6)
		.sort((a, bValue) => a - bValue);
	const halfHeight = opticalHeight(node) / 2;
	for (const distance of roots) {
		const point = {
			x: start.x + incident.x * distance,
			y: start.y + incident.y * distance,
		};
		const relativeY = point.y - node.y;
		if (Math.abs(relativeY) > halfHeight) continue;
		const branchX =
			center.x -
			Math.sign(radius) *
				Math.sqrt(Math.max(0, radius * radius - relativeY * relativeY));
		if (Math.abs(point.x - branchX) > 0.5) continue;
		return {
			point,
			distance,
			normal: {
				x: (center.x - point.x) / radius,
				y: (center.y - point.y) / radius,
			},
		};
	}
	return null;
}
function curvedRefraction(
	node: Readonly<TpGraphNode>,
	start: TpGraphPoint,
	slope: number,
	direction: number,
) {
	const norm = Math.hypot(1, slope);
	const incident = { x: direction / norm, y: (-slope * direction) / norm };
	const hit = curvedInterfaceHit(node, start, incident);
	if (!hit) return null;
	const { point } = hit;
	let normal = hit.normal;
	if (incident.x * normal.x + incident.y * normal.y > 0)
		normal = { x: -normal.x, y: -normal.y };
	const n1 =
		direction > 0
			? dataNumber(node, "leftIndex", 1)
			: dataNumber(node, "rightIndex", 1.5);
	const n2 =
		direction > 0
			? dataNumber(node, "rightIndex", 1.5)
			: dataNumber(node, "leftIndex", 1);
	const ratio = n1 / n2;
	const cosine = -(incident.x * normal.x + incident.y * normal.y);
	const k = 1 - ratio * ratio * (1 - cosine * cosine);
	const refracted =
		k < 0
			? {
					x: incident.x + 2 * cosine * normal.x,
					y: incident.y + 2 * cosine * normal.y,
				}
			: {
					x: ratio * incident.x + (ratio * cosine - Math.sqrt(k)) * normal.x,
					y: ratio * incident.y + (ratio * cosine - Math.sqrt(k)) * normal.y,
				};
	return {
		point,
		slope: -refracted.y / refracted.x,
		normal: Math.atan2(normal.y, normal.x),
		outgoing: Math.atan2(refracted.y, refracted.x),
		reflected: k < 0,
	};
}
function curvedReflection(
	node: Readonly<TpGraphNode>,
	start: TpGraphPoint,
	slope: number,
	direction: number,
): { point: TpGraphPoint; slope: number; direction: number } | null {
	const radius = mirrorRadius(node);
	const center = { x: node.x + radius, y: node.y };
	const norm = Math.hypot(1, slope);
	const incident = { x: direction / norm, y: (-slope * direction) / norm };
	const offset = { x: start.x - center.x, y: start.y - center.y };
	const b = 2 * (offset.x * incident.x + offset.y * incident.y);
	const c = offset.x * offset.x + offset.y * offset.y - radius * radius;
	const discriminant = b * b - 4 * c;
	if (discriminant < 0) return null;
	const roots = [
		(-b - Math.sqrt(discriminant)) / 2,
		(-b + Math.sqrt(discriminant)) / 2,
	]
		.filter((root) => root > 1e-6)
		.sort((a, bValue) => a - bValue);
	const halfHeight = opticalHeight(node) / 2;
	for (const distance of roots) {
		const point = {
			x: start.x + incident.x * distance,
			y: start.y + incident.y * distance,
		};
		const relativeY = point.y - node.y;
		if (Math.abs(relativeY) > halfHeight) continue;
		const branchX =
			center.x -
			Math.sign(radius) *
				Math.sqrt(Math.max(0, radius * radius - relativeY * relativeY));
		if (Math.abs(point.x - branchX) > 0.5) continue;
		const normal = {
			x: (point.x - center.x) / Math.abs(radius),
			y: (point.y - center.y) / Math.abs(radius),
		};
		const dot = incident.x * normal.x + incident.y * normal.y;
		const reflected = {
			x: incident.x - 2 * dot * normal.x,
			y: incident.y - 2 * dot * normal.y,
		};
		return {
			point,
			slope: -reflected.y / reflected.x,
			direction: Math.sign(reflected.x) || -direction,
		};
	}
	return null;
}
interface GrinTraceResult {
	points: TpGraphPoint[];
	slope: number;
	complete: boolean;
}
function integrateGrinRay(
	node: Readonly<TpGraphNode>,
	entry: TpGraphPoint,
	slope: number,
	direction: number,
): GrinTraceResult {
	const width = dataNumber(node, "width", 180);
	const height = dataNumber(node, "height", 200);
	const step = dataNumber(node, "integrationStep", 2);
	const exitX = node.x + (direction * width) / 2;
	const epsilon = Math.max(0.05, step * 0.1);
	const norm = Math.hypot(1, slope);
	const entryIndex = grinIndex(node, entry.x + direction * epsilon, entry.y);
	const incidentY = (-slope * direction) / norm;
	const transmittedY = incidentY / entryIndex;
	if (Math.abs(transmittedY) >= 1)
		return { points: [entry], slope, complete: false };
	let state = {
		x: entry.x,
		y: entry.y,
		ux: direction * Math.sqrt(1 - transmittedY * transmittedY),
		uy: transmittedY,
	};
	const points: TpGraphPoint[] = [entry];
	const derivative = (candidate: typeof state): typeof state => {
		const index = grinIndex(node, candidate.x, candidate.y);
		const gradientX =
			(grinIndex(node, candidate.x + epsilon, candidate.y) -
				grinIndex(node, candidate.x - epsilon, candidate.y)) /
			(2 * epsilon);
		const gradientY =
			(grinIndex(node, candidate.x, candidate.y + epsilon) -
				grinIndex(node, candidate.x, candidate.y - epsilon)) /
			(2 * epsilon);
		const projection = candidate.ux * gradientX + candidate.uy * gradientY;
		return {
			x: candidate.ux,
			y: candidate.uy,
			ux: (gradientX - candidate.ux * projection) / index,
			uy: (gradientY - candidate.uy * projection) / index,
		};
	};
	const advance = (
		candidate: typeof state,
		delta: typeof state,
		factor: number,
	): typeof state => ({
		x: candidate.x + delta.x * factor,
		y: candidate.y + delta.y * factor,
		ux: candidate.ux + delta.ux * factor,
		uy: candidate.uy + delta.uy * factor,
	});
	for (let iteration = 0; iteration < 10_000; iteration += 1) {
		const previous = state;
		const k1 = derivative(state);
		const k2 = derivative(advance(state, k1, step / 2));
		const k3 = derivative(advance(state, k2, step / 2));
		const k4 = derivative(advance(state, k3, step));
		state = {
			x: state.x + (step * (k1.x + 2 * k2.x + 2 * k3.x + k4.x)) / 6,
			y: state.y + (step * (k1.y + 2 * k2.y + 2 * k3.y + k4.y)) / 6,
			ux: state.ux + (step * (k1.ux + 2 * k2.ux + 2 * k3.ux + k4.ux)) / 6,
			uy: state.uy + (step * (k1.uy + 2 * k2.uy + 2 * k3.uy + k4.uy)) / 6,
		};
		const directionNorm = Math.hypot(state.ux, state.uy);
		state.ux /= directionNorm;
		state.uy /= directionNorm;
		if (Math.abs(state.y - node.y) > height / 2) {
			points.push({ x: state.x, y: state.y });
			return { points, slope: -state.uy / state.ux, complete: false };
		}
		if (
			(direction > 0 && state.x >= exitX) ||
			(direction < 0 && state.x <= exitX)
		) {
			const ratio = (exitX - previous.x) / (state.x - previous.x);
			const y = previous.y + ratio * (state.y - previous.y);
			const insideIndex = grinIndex(node, exitX - direction * epsilon, y);
			const exitY = insideIndex * state.uy;
			points.push({ x: exitX, y });
			if (Math.abs(exitY) >= 1)
				return { points, slope: -state.uy / state.ux, complete: false };
			const exitXDirection = direction * Math.sqrt(1 - exitY * exitY);
			return { points, slope: -exitY / exitXDirection, complete: true };
		}
		points.push({ x: state.x, y: state.y });
	}
	return { points, slope: -state.uy / state.ux, complete: false };
}

function opticalAxisY(graph: Readonly<TpGraphDocument>): number {
	return typeof graph.data?.axisY === "number"
		? graph.data.axisY
		: (graph.nodes.find(isOpticsSource)?.y ?? 240);
}
function graduatedAxes(axisY: number): string {
	const axis = (vertical: boolean) => {
		const start = vertical ? -250 : 0;
		const end = vertical ? 250 : 1000;
		const line = vertical
			? `x1="0" x2="0" y1="${axisY - start}" y2="${axisY - end}"`
			: `x1="${start}" x2="${end}" y1="${axisY}" y2="${axisY}"`;
		const marks: string[] = [];
		for (let value = start; value <= end; value += 25) {
			const major = value % 50 === 0;
			const size = major ? 6 : 3;
			const y = axisY - value;
			const tick = vertical
				? `x1="0" x2="${size}" y1="${y}" y2="${y}"`
				: `x1="${value}" x2="${value}" y1="${axisY - size}" y2="${axisY + size}"`;
			marks.push(
				`<line class="tp-optics-axis-tick${major ? " is-major" : ""}" ${tick}/>`,
			);
			if (major && (!vertical || value !== 0)) {
				const label = vertical
					? `x="9" y="${y + 3}"`
					: `x="${value === 0 ? 3 : value}" y="${axisY + 19}" text-anchor="${value === 0 ? "start" : "middle"}"`;
				marks.push(
					`<text class="tp-optics-axis-label" ${label}>${value}</text>`,
				);
			}
		}
		return `<g data-optics-axis="${vertical ? "y" : "x"}"><line class="tp-optics-axis" ${line}/>${marks.join("")}</g>`;
	};
	return `<g class="tp-optics-axis-graduation">${axis(false)}${axis(true)}</g>`;
}
function lineIntersection(
	first: readonly [TpGraphPoint, TpGraphPoint],
	second: readonly [TpGraphPoint, TpGraphPoint],
): TpGraphPoint | null {
	const [a, b] = first;
	const [c, d] = second;
	const denominator = (a.x - b.x) * (c.y - d.y) - (a.y - b.y) * (c.x - d.x);
	if (Math.abs(denominator) < 1e-9) return null;
	const firstCross = a.x * b.y - a.y * b.x;
	const secondCross = c.x * d.y - c.y * d.x;
	const x =
		(firstCross * (c.x - d.x) - (a.x - b.x) * secondCross) / denominator;
	const y =
		(firstCross * (c.y - d.y) - (a.y - b.y) * secondCross) / denominator;
	return Number.isFinite(x) && Number.isFinite(y) ? { x, y } : null;
}

const OPTICS_TOOL_GROUPS = {
	palette: '[data-action="toggle-palette"]',
	edit: '[data-action="undo"], [data-action="redo"], [data-action="select-area"], [data-action="copy"], [data-action="cut"], [data-action="paste"], [data-action="label"], [data-action="title"], .tp-graph-comment-color-label',
	view: '[data-action="zoom-out"], [data-action="zoom-in"], [data-action="center-graph"], [data-action="toggle-grid"]',
	measure:
		"[data-optics-tool], .tp-optics-parameter, .tp-optics-measure-controls",
	files: '[data-action="import"], [data-action="export"], tp-save-image',
	json: '[data-action="toggle-json"]',
	analysis: '[data-action="toggle-analysis"]',
	appearance: "tp-color, tp-theme",
	fullscreen: "tp-fullscreen",
} as const;

/**
 * The custom `<tp-graph-geometric-optics>` element edits and simulates a paraxial geometric-optics bench.
 *
 * @summary Edits and simulates a paraxial geometric-optics bench.
 * @tagname tp-graph-geometric-optics
 * @attr {string | null} toolbar = null - Omit to hide both toolbars, use an empty value for all tools, or list groups separated by spaces or commas.
 * @event tp-graph-geometric-optics-trace Emitted after trace recomputes the displayed ray paths; analysis contains the optical-system analysis and graph is the resulting snapshot.
 * @eventdetail tp-graph-geometric-optics-trace { analysis: TpOpticsAnalysis; graph: TpGraphDocument }
 * @example
 * <tp-graph-geometric-optics id="optics-example" toolbar="" grid="" grid-size="20" message="Move the lens or screen and inspect the paraxial analysis." src="/docs/components/graph-geometric-optics/examples/converging-lens.json"></tp-graph-geometric-optics>
 */
export class TpGraphGeometricOptics extends TpGraphEditor {
	protected static override readonly componentStyle: TpComponentStyle = {
		id: "tp-graph-geometric-optics-styles",
		cssText: style,
	};

	public static override get observedAttributes(): string[] {
		return [...TpGraphEditor.observedAttributes, "toolbar"];
	}

	/** Visible tool groups, an empty string for all, or null for a bare bench. */
	public get toolbar(): string | null {
		return this.getAttribute("toolbar");
	}

	public set toolbar(value: string | null) {
		if (value === null) this.removeAttribute("toolbar");
		else this.setAttribute("toolbar", value);
	}

	/** Filter the shared graph commands and the optical tools after both are mounted. */
	private configureToolbars(): void {
		const value = this.toolbar?.trim().toLowerCase();
		if (value === "") return;
		const groups = new Set(value?.split(/[\s,]+/));
		const parameters = this.querySelector<HTMLElement>(
			".tp-graph-specific-toolbar",
		);
		if (parameters) parameters.hidden = !groups.has("parameters");
		const bar = this.querySelector<HTMLElement>(".tp-graph-toolbar");
		if (!bar) return;
		const section = bar.querySelector("[data-toolbar-start]") ?? bar;
		let visible = false;
		let separator: Element | undefined;
		for (const item of Array.from(section.children)) {
			if (item.matches("tp-divider")) {
				item.setAttribute("hidden", "");
				separator = item;
				continue;
			}
			if (item.matches(".tp-graph-toolbar-spacer, .tp-graph-import-input"))
				continue;
			const enabled = Object.entries(OPTICS_TOOL_GROUPS).some(
				([group, selector]) => groups.has(group) && item.matches(selector),
			);
			if (!enabled) {
				item.setAttribute("data-optics-omitted", "");
				continue;
			}
			if (visible) separator?.removeAttribute("hidden");
			separator = undefined;
			visible = true;
		}
		bar.hidden = !visible;
	}

	private static instanceCounter = 0;
	private readonly opticsInstanceId = ++TpGraphGeometricOptics.instanceCounter;
	private constructionTool:
		| OpticsMeasure
		| "intersection"
		| "comment"
		| "select" = "select";
	private pendingOperands: string[] = [];
	private selectedRayKey = "";
	/** Key of the highlighted ray segment, or an empty string when none is selected. */
	public get selectedRay(): string {
		return this.selectedRayKey;
	}
	/** Available ray segment keys for use with selectRay or a geometry tool. */
	public get raySegments(): string[] {
		return [...this.supports.keys()].filter(
			(key) => this.supports.get(key)?.kind === "segment",
		);
	}
	/** Highlights a traced ray segment. An empty key clears the selection. */
	public selectRay(key: string): void {
		if (key !== "" && this.supports.get(key)?.kind !== "segment") return;
		this.selectedRayKey = key;
		this.selectedImpact = "";
		this.redrawConstruction();
	}

	private supports = new Map<string, GeometryValue>();
	private measuringAngles = false;
	private analysisVisible = false;
	private selectedImpact = "";
	private impacts = new Map<string, OpticalImpact>();
	private selectedOpticsId: string | null = null;
	/** Opens or closes the optical analysis panel beneath the bench. */
	public toggleAnalysis(): void {
		this.analysisVisible = !this.analysisVisible;
		this.syncAnalysisVisibility();
	}

	private syncAnalysisVisibility(): void {
		const panel = this.querySelector<HTMLElement>(":scope > .tp-graph-results");
		const toggle = this.querySelector<HTMLElement>(
			'[data-action="toggle-analysis"]',
		);
		if (!panel || !toggle) return;
		panel.hidden = !this.analysisVisible;
		panel.id = `tp-optics-analysis-${this.opticsInstanceId}`;
		const label = this.analysisVisible
			? "Hide optical analysis"
			: "Show optical analysis";
		toggle.setAttribute("label", label);
		toggle.setAttribute("title", label);
		const button = toggle.querySelector("button");
		button?.setAttribute("aria-controls", panel.id);
		button?.setAttribute("aria-expanded", String(this.analysisVisible));
	}

	public constructor() {
		super();
		super.setGraph({ ...this.value, data: { axisY: 240 } });
		this.unregisterPalette("generic");
		const opticalColor = (node: Readonly<TpGraphNode>): number =>
			this.opticalColorIndex(node);
		this.registerPalette({
			id: "optics-sources",
			label: "Sources",
			shapes: [
				{
					type: TP_OPTICS_SOURCE,
					label: "Object",
					description: "Luminous object",
					width: 40,
					height: (node) =>
						Math.max(100, Math.abs(dataNumber(node, "height", 60)) + 30),
					createData: () => ({ height: 60, rayCount: 3, direction: "up" }),
					render: objectMarkup,
				},
				{
					type: TP_OPTICS_POINT_SOURCE,
					label: "Point source",
					description: "Point emitting a divergent ray bundle",
					width: 40,
					height: 55,
					createData: () => ({
						rayCount: 3,
						openingAngle: 10,
						orientationAngle: 10,
					}),
					render: pointSourceMarkup,
				},
			],
		});
		this.registerPalette({
			id: "optics-lenses",
			label: "Lenses",
			shapes: [
				{
					type: TP_OPTICS_CONVERGING_LENS,
					label: "Converging lens",
					description: "Positive thin lens",
					width: 34,
					height: (node) => opticalHeight(node) + 30,
					createData: () => ({ focalLength: 100 }),
					render: (node, selected) =>
						lensMarkup(
							node,
							selected,
							true,
							opticalHeight(node) / 2,
							opticalColor(node),
						),
				},
				{
					type: TP_OPTICS_DIVERGING_LENS,
					label: "Diverging lens",
					description: "Negative thin lens",
					width: 34,
					height: (node) => opticalHeight(node) + 30,
					createData: () => ({ focalLength: -100 }),
					render: (node, selected) =>
						lensMarkup(
							node,
							selected,
							false,
							opticalHeight(node) / 2,
							opticalColor(node),
						),
				},
				{
					type: TP_OPTICS_BICONVEX_LENS,
					label: "Biconvex lens",
					description: "Thick converging lens with two spherical surfaces",
					width: 110,
					height: (node) => dataNumber(node, "height", 160) + 30,
					createData: () => ({
						refractiveIndex: 1.5,
						thickness: 100,
						radius1: 460,
						radius2: -460,
						height: DEFAULT_OPTICAL_HEIGHT,
					}),
					render: (node, selected) =>
						sphericalLensMarkup(node, selected, opticalColor(node)),
				},
				{
					type: TP_OPTICS_BICONCAVE_LENS,
					label: "Biconcave lens",
					description: "Thick diverging lens with two spherical surfaces",
					width: 110,
					height: (node) => dataNumber(node, "height", 160) + 30,
					createData: () => ({
						refractiveIndex: 1.5,
						thickness: 100,
						radius1: -460,
						radius2: 460,
						height: DEFAULT_OPTICAL_HEIGHT,
					}),
					render: (node, selected) =>
						sphericalLensMarkup(node, selected, opticalColor(node)),
				},
			],
		});
		this.registerPalette({
			id: "optics-interfaces",
			label: "Interfaces",
			shapes: [
				{
					type: TP_OPTICS_PLANE_INTERFACE,
					label: "Plane interface",
					description: "Plane boundary between two refractive indices",
					width: 50,
					height: (node) => opticalHeight(node) + 30,
					createData: () => ({
						leftIndex: 1,
						rightIndex: 1.5,
						height: DEFAULT_OPTICAL_HEIGHT,
					}),
					render: (node, selected) =>
						planeInterfaceMarkup(node, selected, opticalColor(node)),
				},
				{
					type: TP_OPTICS_CURVED_INTERFACE,
					label: "Convex interface",
					description:
						"Convex spherical boundary between two refractive indices",
					width: 90,
					height: (node) => opticalHeight(node) + 30,
					createData: () => ({
						leftIndex: 1,
						rightIndex: 1.5,
						radius: 260,
						curvature: "convex",
						height: DEFAULT_OPTICAL_HEIGHT,
					}),
					render: (node, selected) =>
						curvedInterfaceMarkup(node, selected, opticalColor(node)),
				},
				{
					type: TP_OPTICS_CONCAVE_INTERFACE,
					label: "Concave interface",
					description:
						"Concave spherical boundary between two refractive indices",
					width: 90,
					height: (node) => opticalHeight(node) + 30,
					createData: () => ({
						leftIndex: 1,
						rightIndex: 1.5,
						radius: 260,
						curvature: "concave",
						height: DEFAULT_OPTICAL_HEIGHT,
					}),
					render: (node, selected) =>
						curvedInterfaceMarkup(node, selected, opticalColor(node)),
				},
			],
		});
		this.registerPalette({
			id: "optics-media",
			label: "Media",
			shapes: [
				{
					type: TP_OPTICS_WATER_DROP,
					label: "Water drop",
					description:
						"Spectral dispersion and internal reflection of light from a point source",
					width: (node) => 2 * dataNumber(node, "radius", 100),
					height: (node) => 2 * dataNumber(node, "radius", 100),
					createData: () => ({ radius: 100 }),
					render: (node, selected) =>
						`<circle class="tp-graph-shape tp-optics-drop${selected ? " is-selected" : ""}" r="${dataNumber(node, "radius", 100)}"/>`,
				},
				{
					type: TP_OPTICS_MEDIUM,
					label: "Homogeneous medium",
					description: "Parallel slab with a constant refractive index",
					width: (node) => dataNumber(node, "width", 160),
					height: (node) => dataNumber(node, "height", 240),
					createData: () => ({ refractiveIndex: 1.5, width: 160, height: 240 }),
					render: (node, selected) =>
						mediumMarkup(node, selected, opticalColor(node)),
				},
				{
					type: TP_OPTICS_GRIN_MEDIUM,
					label: "GRIN medium",
					description: "Continuous gradient-index medium",
					width: (node) => dataNumber(node, "width", 180),
					height: (node) => dataNumber(node, "height", 200) + 32,
					createData: () => ({
						profile: "parabolic",
						baseIndex: 1.5,
						gradient: -0.001,
						coefficient: 0.00002,
						expression: "n0 - 0.00002*y^2",
						integrationStep: 2,
						width: 180,
						height: 200,
					}),
					render: (node, selected) =>
						grinMediumMarkup(node, selected, opticalColor(node)),
				},
			],
		});
		this.registerPalette({
			id: "optics-mirrors",
			label: "Mirrors",
			shapes: [
				{
					...mirrorShapes.plane,
					description: "Plane reflecting surface",
					width: mirrorWidth,
					height: (node) => opticalHeight(node) + 30,
					createData: () => ({
						shape: "plane",
						radius: 260,
						height: DEFAULT_OPTICAL_HEIGHT,
					}),
					render: (node, selected) =>
						mirrorMarkup(node, selected, opticalColor(node)),
				},
				{
					...mirrorShapes.concave,
					description: "Concave spherical reflecting surface",
					width: mirrorWidth,
					height: (node) => opticalHeight(node) + 30,
					createData: () => ({
						shape: "concave",
						radius: 260,
						height: DEFAULT_OPTICAL_HEIGHT,
					}),
					render: (node, selected) =>
						mirrorMarkup(node, selected, opticalColor(node)),
				},
				{
					...mirrorShapes.convex,
					description: "Convex spherical reflecting surface",
					width: mirrorWidth,
					height: (node) => opticalHeight(node) + 30,
					createData: () => ({
						shape: "convex",
						radius: 260,
						height: DEFAULT_OPTICAL_HEIGHT,
					}),
					render: (node, selected) =>
						mirrorMarkup(node, selected, opticalColor(node)),
				},
			],
		});
		this.registerPalette({
			id: "optics-screen",
			label: "Screen",
			shapes: [
				{
					type: TP_OPTICS_SCREEN,
					label: "Screen",
					description: "Image observation screen",
					width: 24,
					height: (node) => opticalHeight(node) + 28,
					render: (node, selected) =>
						screenMarkup(
							node,
							selected,
							opticalHeight(node) / 2,
							opticalColor(node),
						),
				},
			],
		});
		this.addEventListener("tp-graph-editor-selection-change", (event) => {
			this.selectedOpticsId = (
				event as CustomEvent<{ id: string | null }>
			).detail.id;
			this.updateControls();
		});
	}
	/**
	 * @summary Validates the specialized graph before replacing the editor graph; retains the base editor cloning and undo-history behavior. Invalid data throws without replacing the graph.
	 */
	public override setGraph(graph: TpGraphDocument): void {
		validateGeometricOpticsGraph(graph);
		super.setGraph(
			typeof graph.data?.axisY === "number"
				? graph
				: { ...graph, data: { ...graph.data, axisY: opticalAxisY(graph) } },
		);
	}
	/**
	 * @summary Adds a supported optical component at graph coordinates point with the optional label; returns a detached node record. Unsupported types throw TypeError.
	 */
	public override addNode(
		type: string,
		point: TpGraphPoint,
		label?: string,
	): TpGraphNode {
		if (
			type !== TP_GRAPH_COMMENT &&
			!(OPTICAL_TYPES as readonly string[]).includes(type)
		)
			throw new TypeError(`Unsupported geometric-optics node type: ${type}`);
		if (
			(type === TP_OPTICS_SOURCE || type === TP_OPTICS_POINT_SOURCE) &&
			this.value.nodes.some(isOpticsSource)
		)
			throw new TypeError("The optical bench already has a source.");
		if (
			type === TP_OPTICS_SCREEN &&
			this.value.nodes.some((node) => node.type === type)
		)
			throw new TypeError("The optical bench already has a screen.");
		return super.addNode(type, point, label);
	}
	/**
	 * @summary Always throws TypeError: optical rays are computed from the scene and cannot be added as graph edges.
	 */
	public override addEdge(): TpGraphEdge {
		throw new TypeError("Optical rays are computed automatically.");
	}
	protected override edgeDirections(): readonly [] {
		return [];
	}
	protected override graphWorldBounds(): Readonly<{
		minX: number;
		minY: number;
		maxX: number;
		maxY: number;
	}> {
		const axisY = opticalAxisY(this.value);
		return { minX: 0, minY: axisY - 250, maxX: 1000, maxY: axisY + 250 };
	}
	/**
	 * @summary Returns the ray-tracing analysis computed from the current optical scene without replacing the graph.
	 */
	public analyze(): TpOpticsAnalysis {
		return analyzeGeometricOptics(this.value);
	}
	/**
	 * @summary Revalidates and redraws the current scene, then emits tp-graph-geometric-optics-trace with its analysis and graph snapshot.
	 */
	public trace(): void {
		this.setGraph(this.value);
		this.dispatchEvent(
			new CustomEvent("tp-graph-geometric-optics-trace", {
				bubbles: true,
				detail: { analysis: this.analyze(), graph: this.value },
			}),
		);
	}
	protected override renderToolbarActions(): string {
		const parameter = (
			key: string,
			label: string,
			min: number,
			max: number,
			step: number,
		) =>
			`<span class="tp-optics-parameter" hidden><tp-numberfield label="${label}" label-position="start" range min="${min}" max="${max}" step="${step}" data-optics-parameter="${key}" disabled></tp-numberfield></span>`;
		return `<tp-textfield class="tp-optics-parameter" data-optics-label label="Label" label-position="start" hidden disabled></tp-textfield>${parameter("x", "X", 0, 1000, 1)}
${parameter("y", "Y", -250, 250, 1)}
${parameter("focalLength", "Focal length", -500, 500, 1)}
${parameter("height", "Height", 10, 400, 1)}<label class="tp-optics-parameter" hidden>Object direction <select data-optics-object-direction disabled><option value="up">Up</option><option value="down">Down</option></select></label>${parameter("rayCount", "Ray count", 1, 10, 1)}
${parameter("openingAngle", "Opening angle (°)", 0, 360, 1)}
${parameter("orientationAngle", "Orientation (°)", -180, 180, 1)}
${parameter("refractiveIndex", "Index", 0.01, 3, 0.01)}
<label class="tp-optics-parameter" hidden><input type="checkbox" data-optics-dispersive disabled> Dispersive</label>
${parameter("width", "Width", 10, 1000, 1)}<label class="tp-optics-parameter" hidden>GRIN profile <select data-optics-grin-profile disabled><option value="linear">Linear n(y)</option><option value="radial">Radial n(x,y)</option><option value="parabolic">Parabolic n(y)</option><option value="custom">Custom expression</option></select></label>${parameter("baseIndex", "Base index", 0.01, 3, 0.01)}
${parameter("gradient", "Gradient", -0.01, 0.01, 0.0001)}
${parameter("coefficient", "Coefficient", 0, 0.0001, 1e-6)}
${parameter("integrationStep", "Step", 0.1, 20, 0.1)}<tp-textfield class="tp-optics-parameter tp-optics-expression" label="n(x,y)" label-position="start" data-optics-grin-expression hidden disabled></tp-textfield>${parameter("thickness", "Thickness", 1, 500, 1)}
${parameter("radius1", "Front radius", -1000, 1000, 1)}
${parameter("radius2", "Back radius", -1000, 1000, 1)}
${parameter("leftIndex", "Left n", 0.01, 3, 0.01)}
${parameter("rightIndex", "Right n", 0.01, 3, 0.01)}<label class="tp-optics-parameter" hidden>Curvature <select data-optics-curvature disabled><option value="convex">Convex</option><option value="concave">Concave</option></select></label>
<label class="tp-optics-parameter" hidden>Mirror shape <select data-optics-mirror-shape disabled><option value="plane">Plane</option><option value="convex">Convex</option><option value="concave">Concave</option></select></label>${parameter("radius", "Radius", 1, 1000, 1)}`;
	}
	protected override renderResults(): string {
		try {
			const result = this.analyze();
			const matrix = (m: TpOpticsMatrix) =>
				`\\begin{pmatrix}${m[0].toFixed(3)}&${m[1].toFixed(3)}\\\\${m[2].toFixed(3)}&${m[3].toFixed(3)}\\end{pmatrix}`;
			const math = (latex: string) =>
				`<tp-markdown><script type="tp/markdown">---\nextensions:\n  - math\n---\n:latexmath:\`${latex}\`</script></tp-markdown>`;
			const rows = result.stages
				.map(
					(stage) =>
						`<tr><th scope="row">${escapeXml(stage.label)}</th><td>${math(matrix(stage.matrix))}</td><td>${math(matrix(stage.cumulative))}</td></tr>`,
				)
				.join("");
			const source = this.value.nodes.find(
				(node) => node.id === result.sourceId,
			) as TpGraphNode;
			const pointSource = source.type === TP_OPTICS_POINT_SOURCE;
			const objectHeight = pointSource
				? 0
				: Math.max(10, Math.abs(dataNumber(source, "height", 60)));
			const imageHeight =
				result.magnification === null
					? null
					: Math.abs(objectHeight * result.magnification);
			const lenses = this.value.nodes
				.filter(
					(node) =>
						node.type === TP_OPTICS_CONVERGING_LENS ||
						node.type === TP_OPTICS_DIVERGING_LENS ||
						isSphericalLens(node),
				)
				.sort((a, b) => a.x - b.x);
			const lensDetails = lenses
				.map(
					(lens) =>
						`<article class="tp-optics-lens-details"><h5>${escapeXml(lens.label ?? lens.id)}</h5><dl><dt>Type</dt><dd>${isSphericalLens(lens) ? (lens.type === TP_OPTICS_BICONVEX_LENS ? "Biconvex spherical" : "Biconcave spherical") : lens.type === TP_OPTICS_CONVERGING_LENS ? "Converging thin" : "Diverging thin"}</dd><dt>Position</dt><dd>${lens.x.toFixed(2)}</dd><dt>Focal length</dt><dd>${opticalFocalLength(lens).toFixed(2)}</dd>${isSphericalLens(lens) ? `<dt>Index</dt><dd>${dataNumber(lens, "refractiveIndex", 1.5).toFixed(3)}</dd><dt>Thickness</dt><dd>${dataNumber(lens, "thickness", 100).toFixed(2)}</dd><dt>R₁ / R₂</dt><dd>${dataNumber(lens, "radius1", 100).toFixed(2)} / ${dataNumber(lens, "radius2", -100).toFixed(2)}</dd>` : ""}<dt>On axis</dt><dd>${Math.abs(lens.y - result.axisY) < 0.5 ? "Yes" : "No"}</dd></dl></article>`,
				)
				.join("");
			const grinMedia = this.value.nodes.filter(
				(node) => node.type === TP_OPTICS_GRIN_MEDIUM,
			);
			const grinDetails = grinMedia
				.map((medium) => {
					const width = dataNumber(medium, "width", 180);
					const height = dataNumber(medium, "height", 200);
					const sampled = [-1, -0.5, 0, 0.5, 1].flatMap((x) =>
						[-1, -0.5, 0, 0.5, 1].map((y) =>
							grinIndex(
								medium,
								medium.x + (x * width) / 2,
								medium.y + (y * height) / 2,
							),
						),
					);
					const law =
						grinProfile(medium) === "custom"
							? String(medium.data?.expression ?? "n0 - 0.00002*y^2")
							: grinProfile(medium);
					return `<article class="tp-optics-lens-details"><h5>${escapeXml(medium.label ?? medium.id)}</h5><dl><dt>Profile</dt><dd>${grinProfile(medium)}</dd><dt>Law</dt><dd><code>${escapeXml(law)}</code></dd><dt>Index range</dt><dd>${Math.min(...sampled).toFixed(3)} – ${Math.max(...sampled).toFixed(3)}</dd><dt>Integration step</dt><dd>${dataNumber(medium, "integrationStep", 2).toFixed(2)}</dd></dl></article>`;
				})
				.join("");
			const absoluteImageDirection =
				result.magnification === null
					? "undefined"
					: (objectDirection(source) === "up") === result.magnification > 0
						? "up"
						: "down";
			const imageDetails =
				lenses.length === 0
					? ""
					: `<h4>Image</h4><dl><dt>Position</dt><dd>${result.imageX?.toFixed(2) ?? "At infinity"}</dd><dt>Height</dt><dd>${imageHeight?.toFixed(2) ?? "Undefined"}</dd><dt>Magnification</dt><dd>${result.magnification?.toFixed(3) ?? "Undefined"}</dd><dt>Kind</dt><dd>${result.imageKind}</dd><dt>Relative orientation</dt><dd>${result.orientation}</dd><dt>Direction</dt><dd>${absoluteImageDirection}</dd></dl>`;
			const curvedInterfaces = this.value.nodes
				.filter(isCurvedInterface)
				.map((node) => ({
					x: node.x,
					y: node.y,
					halfHeight: opticalHeight(node) / 2,
					n1: dataNumber(node, "leftIndex", 1),
					n2: dataNumber(node, "rightIndex", 1.5),
					label: `${node.label ?? node.id} (${curvedInterfaceRadius(node) > 0 ? "convex" : "concave"}, R=${Math.abs(curvedInterfaceRadius(node))})`,
				}));
			const interfaces = [
				...opticalInterfaces(this.value),
				...curvedInterfaces,
			].sort((a, b) => a.x - b.x);
			const interfaceRows = interfaces
				.map((face) => {
					const critical =
						face.n1 > face.n2
							? `${((Math.asin(face.n2 / face.n1) * 180) / Math.PI).toFixed(2)}°`
							: "None";
					return `<tr><th scope="row">${escapeXml(face.label)}</th><td>${face.x.toFixed(2)}</td><td>${face.n1.toFixed(3)}</td><td>${face.n2.toFixed(3)}</td><td>${critical}</td></tr>`;
				})
				.join("");
			const snell =
				interfaces.length === 0
					? ""
					: `<div class="tp-optics-snell"><h4>Snell–Descartes law</h4>${math("n_1\\sin(i)=n_2\\sin(r)")}<table><thead><tr><th>Interface</th><th>Position</th><th>n₁</th><th>n₂</th><th>Critical angle</th></tr></thead><tbody>${interfaceRows}</tbody></table></div>`;
			if (this.value.nodes.some((node) => node.type === TP_OPTICS_WATER_DROP))
				return `<h3 class="tp-graph-results-header">Refraction in a water drop</h3><p>Move the drop across the beam to change the incidence. Each color follows Snell’s law at entry and exit. The returning rays undergo one internal reflection.</p>${snell}`;
			const mirrors = this.value.nodes.filter(isOpticsMirror);
			const reflection =
				mirrors.length === 0
					? ""
					: `<div class="tp-optics-reflection"><h4>Law of reflection</h4>${math("i=r")}<dl>${mirrors.map((mirror) => `<dt>${escapeXml(mirror.label ?? mirror.id)}</dt><dd>${String(mirror.data?.shape ?? "plane")}</dd>`).join("")}</dl></div>`;
			const gradientLaw =
				grinMedia.length === 0
					? ""
					: `<div class="tp-optics-snell"><h4>Gradient-index ray equation</h4>${math("\\frac{d}{ds}\\left(n\\frac{d\\mathbf r}{ds}\\right)=\\nabla n")}<p>Ray paths are integrated numerically with the step stored by each GRIN medium.</p></div>`;
			const sourceDetails = pointSource
				? `<h4>Point source</h4><dl><dt>Position x</dt><dd>${source.x.toFixed(2)}</dd><dt>Position y</dt><dd>${(result.axisY - source.y).toFixed(2)}</dd><dt>Ray count</dt><dd>${dataNumber(source, "rayCount", 3)}</dd><dt>Opening angle</dt><dd>${dataNumber(source, "openingAngle", 60).toFixed(2)}°</dd><dt>Orientation</dt><dd>${dataNumber(source, "orientationAngle", 0).toFixed(2)}°</dd></dl>`
				: `<h4>Object</h4><dl><dt>Position x</dt><dd>${source.x.toFixed(2)}</dd><dt>Position y</dt><dd>${(result.axisY - source.y).toFixed(2)}</dd><dt>Height</dt><dd>${objectHeight.toFixed(2)}</dd><dt>Direction</dt><dd>${objectDirection(source)}</dd></dl>`;
			return `<h3 class="tp-graph-results-header">Paraxial analysis</h3><div class="tp-graph-results-content tp-optics-results"><section class="tp-optics-analysis-summary">${sourceDetails}${imageDetails}<h4>Lenses</h4>${lensDetails || "<p>None</p>"}<h4>GRIN media</h4>${grinDetails || "<p>None</p>"}</section><section><h4>ABCD matrices</h4>${math(`M=${matrix(result.matrix)}`)}<table><thead><tr><th>Stage</th><th>Element</th><th>Cumulative</th></tr></thead><tbody>${rows}</tbody></table>${snell}${gradientLaw}${reflection}</section></div>`;
		} catch (error) {
			return `<h3 class="tp-graph-results-header">Paraxial analysis</h3><div class="tp-graph-results-content">${escapeXml(error instanceof Error ? error.message : "Analysis unavailable.")}</div>`;
		}
	}
	protected override bindExtensionEvents(): void {
		const codePanel = this.querySelector(":scope > .tp-graph-code");
		const results = codePanel?.previousElementSibling;
		if (results?.classList.contains("tp-graph-results"))
			codePanel?.after(results);
		const analysisToggle = document.createElement("tp-icon-button");
		analysisToggle.setAttribute("size", "xs");
		analysisToggle.setAttribute("name", "table");
		analysisToggle.dataset.action = "toggle-analysis";
		analysisToggle.addEventListener("click", () => this.toggleAnalysis());
		this.querySelector('.tp-graph-toolbar [data-action="toggle-json"]')?.after(
			analysisToggle,
		);
		this.syncAnalysisVisibility();
		const toolButtons = (
			[
				["ray", "Select ray", "select"],
				["intersection", "Intersection point", "intersection"],
				["length", "Length", "length"],
				["area", "Area", "area"],
				["angle", "Angle", "angle"],
				["perpendicular", "Measure optical angles", "perpendicular"],
				["comment", "Place a comment", "comment"],
			] as const
		)
			.map(([icon, label, tool]) => {
				const optical = tool === "perpendicular";
				const pressed = optical
					? this.measuringAngles
					: !this.measuringAngles && this.constructionTool === tool;
				const disabled = this.readonly && !optical && tool !== "select";
				return `<tp-icon-button size="xs" library="geometry" name="${icon}" label="${label}" title="${label}" variant="${pressed ? "brand" : "neutral"}" aria-pressed="${pressed}" data-optics-tool="${tool}" ${disabled ? "disabled" : ""}></tp-icon-button>`;
			})
			.join("");
		this.querySelector(
			'.tp-graph-toolbar [data-action="toggle-grid"]',
		)?.insertAdjacentHTML(
			"afterend",
			`<tp-divider orientation="vertical" inline></tp-divider>${toolButtons}
			<label class="tp-optics-parameter" ${this.constructionTool === "comment" || (this.constructionTool === "select" && !this.selectedRay) ? "hidden" : ""}>Support <select data-optics-support-select></select></label>
			<span class="tp-optics-measure-controls"><label class="tp-optics-parameter" ${this.measuringAngles || this.constructionTool === "intersection" ? "" : "hidden"}>Impact <select data-optics-impact-select></select></label></span>`,
		);
		this.configureToolbars();
		for (const button of this.querySelectorAll<HTMLElement>(
			"[data-optics-tool]",
		)) {
			const tool = button.dataset.opticsTool ?? "";
			button
				.querySelector("button")
				?.setAttribute(
					"aria-pressed",
					String(button.getAttribute("aria-pressed") === "true"),
				);
			button.addEventListener("click", () => {
				if (tool === "perpendicular") this.toggleAngleMeasurement();
				else this.setConstructionTool(tool);
			});
		}
		if (this.constructionTool === "comment" && !this.readonly) {
			const canvas = this.querySelector<SVGSVGElement>(".tp-graph-canvas");
			canvas?.addEventListener(
				"pointerdown",
				(event) => {
					if (event.button !== 0 || this.readonly) return;
					event.stopPropagation();
					event.preventDefault();
					const point = this.svgPoint(event, canvas);
					this.setConstructionTool("select");
					this.editLabelAt("comment", "", point, true, (text) => {
						if (!this.readonly && text.trim()) {
							const comment = this.addNode(TP_GRAPH_COMMENT, point, text);
							this.selectMany([comment.id]);
						}
					});
				},
				{ capture: true },
			);
		}
		const operand = this.querySelector<HTMLSelectElement>(
			"[data-optics-support-select]",
		);
		operand?.addEventListener("change", () =>
			this.selectConstructionSupport(operand.value),
		);
		const select = this.querySelector<HTMLSelectElement>(
			"[data-optics-impact-select]",
		);
		select?.addEventListener("change", () => {
			if (this.constructionTool === "intersection")
				this.defineImpactPoint(select.value);
			else this.selectAngleImpact(select.value);
		});
		const dispersive = this.querySelector<HTMLInputElement>(
			"[data-optics-dispersive]",
		);
		dispersive?.addEventListener("change", () =>
			this.updateDispersion(dispersive.checked),
		);
		for (const slider of this.querySelectorAll<TpNumberfield>(
			"[data-optics-parameter]",
		)) {
			const key = slider.dataset.opticsParameter ?? "";
			let editing = false;
			slider.addEventListener("input", () => {
				if (slider.disabled) return;
				let node: TpGraphNode | undefined;
				try {
					node = this.parameterNode(key, Number.parseFloat(slider.value));
				} catch {
					this.updateControls();
					return;
				}
				if (!node) return;
				editing = this.applyNodeData(node, !editing) || editing;
				this.querySelector(".tp-optics-overlay")?.remove();
				this.renderOverlay();
				this.updateControls();
			});
			slider.addEventListener("change", () => {
				if (slider.disabled) return;
				if (!editing)
					this.updateParameter(key, Number.parseFloat(slider.value));
				else this.render();
				this.querySelector<TpNumberfield>(
					`[data-optics-parameter="${key}"]`,
				)?.focus({ preventScroll: true });
			});
		}
		this.querySelector<HTMLSelectElement>(
			"[data-optics-curvature]",
		)?.addEventListener("change", (event) =>
			this.updateCurvature((event.currentTarget as HTMLSelectElement).value),
		);
		this.querySelector<HTMLSelectElement>(
			"[data-optics-mirror-shape]",
		)?.addEventListener("change", (event) =>
			this.updateMirrorShape((event.currentTarget as HTMLSelectElement).value),
		);
		this.querySelector<HTMLSelectElement>(
			"[data-optics-grin-profile]",
		)?.addEventListener("change", (event) =>
			this.updateGrinProfile((event.currentTarget as HTMLSelectElement).value),
		);
		this.querySelector<HTMLSelectElement>(
			"[data-optics-object-direction]",
		)?.addEventListener("change", (event) =>
			this.updateObjectDirection(
				(event.currentTarget as HTMLSelectElement).value,
			),
		);
		const label = this.querySelector<TpTextfield>("[data-optics-label]");
		label?.addEventListener("change", () => {
			if (this.selectedOpticsId && !this.readonly)
				this.setElementLabel(this.selectedOpticsId, label.value);
		});
		const grinExpressionInput = this.querySelector<TpTextfield>(
			"[data-optics-grin-expression]",
		);
		grinExpressionInput?.addEventListener("input", () =>
			this.validateGrinExpressionField(grinExpressionInput),
		);
		grinExpressionInput?.addEventListener("change", () => {
			if (this.validateGrinExpressionField(grinExpressionInput))
				this.updateGrinExpression(grinExpressionInput.value);
		});
		this.renderOverlay();
		this.updateControls();
	}
	/** Enables or disables wavelength-dependent refraction for the selected medium or interface. */
	public updateDispersion(dispersive: boolean): void {
		if (this.readonly || !this.selectedOpticsId) return;
		const node = this.value.nodes.find(
			(candidate) => candidate.id === this.selectedOpticsId,
		);
		if (!node || !supportsDispersion(node)) return;
		node.data = { ...node.data, dispersive };
		this.applyNodeData(node, true);
		this.render();
	}
	/** Sets a numeric optical parameter on the selected object. */
	public updateParameter(key: string, value: number): void {
		const node = this.parameterNode(key, value);
		if (!node) return;
		this.applyNodeData(node, true);
		this.render();
	}
	private parameterNode(key: string, value: number): TpGraphNode | undefined {
		if (!this.selectedOpticsId || !Number.isFinite(value)) return;
		const graph = this.value;
		const node = graph.nodes.find(
			(candidate) => candidate.id === this.selectedOpticsId,
		);
		if (!node || node.data?.locked === true) return;
		if (
			(key === "x" && node.data?.moveAxis === "y") ||
			(key === "y" && node.data?.moveAxis === "x")
		)
			return;
		if (key === "x") node.x = value;
		else if (key === "y") node.y = opticalAxisY(graph) - value;
		else if (key === "height" && node.type === TP_OPTICS_SOURCE)
			node.data = {
				...(node.data ?? {}),
				height: Math.max(10, Math.abs(value)),
			};
		else if (key === "height" && hasAdjustableAperture(node)) {
			const height = Math.min(500, Math.max(100, value));
			node.data = { ...node.data, height };
			if (isSphericalLens(node)) {
				const [front, back] = sphericalLensSurfaces(node);
				for (const [key, face] of [
					["radius1", front],
					["radius2", back],
				] as const) {
					const radius = curvedInterfaceRadius(face);
					node.data[key] =
						Math.sign(radius) * Math.max(Math.abs(radius), height / 2);
				}
				node.data.thickness = Math.max(
					dataNumber(node, "thickness", 100),
					minimumSphericalLensThickness(node),
				);
			} else if (isCurvedInterface(node) || isOpticsMirror(node)) {
				const radius = dataNumber(node, "radius", 160);
				node.data.radius =
					Math.sign(radius) * Math.max(Math.abs(radius), height / 2);
			}
		} else if (
			key === "focalLength" &&
			(node.type === TP_OPTICS_CONVERGING_LENS ||
				node.type === TP_OPTICS_DIVERGING_LENS)
		)
			node.data = {
				...(node.data ?? {}),
				focalLength:
					(node.type === TP_OPTICS_CONVERGING_LENS ? 1 : -1) *
					Math.max(1, Math.abs(value)),
			};
		else if (
			key === "refractiveIndex" &&
			(node.type === TP_OPTICS_MEDIUM || isSphericalLens(node))
		)
			node.data = {
				...(node.data ?? {}),
				refractiveIndex: Math.max(0.01, value),
			};
		else if (key === "width" && node.type === TP_OPTICS_MEDIUM)
			node.data = { ...(node.data ?? {}), width: Math.max(10, value) };
		else if (key === "width" && node.type === TP_OPTICS_GRIN_MEDIUM)
			node.data = { ...(node.data ?? {}), width: Math.max(10, value) };
		else if (key === "baseIndex" && node.type === TP_OPTICS_GRIN_MEDIUM)
			node.data = { ...(node.data ?? {}), baseIndex: Math.max(0.01, value) };
		else if (key === "gradient" && node.type === TP_OPTICS_GRIN_MEDIUM)
			node.data = { ...(node.data ?? {}), gradient: value };
		else if (key === "coefficient" && node.type === TP_OPTICS_GRIN_MEDIUM)
			node.data = { ...(node.data ?? {}), coefficient: Math.max(0, value) };
		else if (key === "integrationStep" && node.type === TP_OPTICS_GRIN_MEDIUM)
			node.data = {
				...(node.data ?? {}),
				integrationStep: Math.min(20, Math.max(0.1, value)),
			};
		else if (key === "thickness" && isSphericalLens(node))
			node.data = {
				...(node.data ?? {}),
				thickness: Math.max(minimumSphericalLensThickness(node), value),
			};
		else if (
			(key === "radius1" || key === "radius2") &&
			isSphericalLens(node) &&
			value !== 0
		) {
			node.data = { ...(node.data ?? {}), [key]: value };
			node.data = {
				...node.data,
				thickness: Math.max(
					dataNumber(node, "thickness", 100),
					minimumSphericalLensThickness(node),
				),
			};
		} else if (key === "rayCount" && node.type === TP_OPTICS_POINT_SOURCE)
			node.data = {
				...(node.data ?? {}),
				rayCount: Math.min(10, Math.max(1, Math.round(value))),
			};
		else if (key === "openingAngle" && node.type === TP_OPTICS_POINT_SOURCE)
			node.data = {
				...(node.data ?? {}),
				openingAngle: Math.min(360, Math.max(0, value)),
			};
		else if (key === "orientationAngle" && node.type === TP_OPTICS_POINT_SOURCE)
			node.data = {
				...(node.data ?? {}),
				orientationAngle: Math.min(180, Math.max(-180, value)),
			};
		else if (
			(key === "leftIndex" || key === "rightIndex") &&
			node.type === TP_OPTICS_PLANE_INTERFACE
		)
			node.data = { ...(node.data ?? {}), [key]: Math.max(0.01, value) };
		else if (
			(key === "leftIndex" || key === "rightIndex") &&
			isCurvedInterface(node)
		)
			node.data = { ...(node.data ?? {}), [key]: Math.max(0.01, value) };
		else if (key === "radius" && node.type === TP_OPTICS_WATER_DROP)
			node.data = { ...node.data, radius: Math.max(1, value) };
		else if (
			key === "radius" &&
			(isCurvedInterface(node) || isOpticsMirror(node))
		) {
			const minimum = opticalHeight(node) / 2;
			node.data = {
				...(node.data ?? {}),
				radius: Math.max(minimum, Math.abs(value)),
			};
		} else return;
		if (
			(key !== "x" && key !== "y" && key !== "height") ||
			graph.nodes.some(isOpticsSource)
		)
			validateGeometricOpticsGraph(graph);
		return node;
	}
	/** Changes the curvature of the selected optical surface. */
	public updateCurvature(curvature: string): void {
		if (
			!this.selectedOpticsId ||
			(curvature !== "convex" && curvature !== "concave")
		)
			return;
		const graph = this.value;
		const node = graph.nodes.find(
			(candidate) => candidate.id === this.selectedOpticsId,
		);
		if (!node || !isCurvedInterface(node)) return;
		node.data = {
			...(node.data ?? {}),
			radius: Math.abs(dataNumber(node, "radius", 160)),
			curvature,
		};
		this.setGraph(graph);
	}
	/** Chooses the shape of the selected mirror. */
	public updateMirrorShape(shape: string): void {
		if (
			!this.selectedOpticsId ||
			(shape !== "plane" && shape !== "convex" && shape !== "concave")
		)
			return;
		const graph = this.value;
		const node = graph.nodes.find(
			(candidate) => candidate.id === this.selectedOpticsId,
		);
		if (!node || !isOpticsMirror(node)) return;
		const height = opticalHeight(node);
		const radius = Math.abs(mirrorRadius(node));
		const descriptor = mirrorShapes[shape];
		if (
			node.label === undefined ||
			Object.values(mirrorShapes).some((entry) => entry.label === node.label)
		)
			node.label = descriptor.label;
		node.type = descriptor.type;
		node.data = {
			...node.data,
			shape,
			height,
			radius: shape === "plane" ? radius : Math.max(radius, height / 2),
		};
		this.applyNodeData(node, true);
		this.render();
	}
	/** Chooses a gradient-index profile for the selected optical element. */
	public updateGrinProfile(profile: string): void {
		if (
			!this.selectedOpticsId ||
			(profile !== "linear" &&
				profile !== "radial" &&
				profile !== "parabolic" &&
				profile !== "custom")
		)
			return;
		const graph = this.value;
		const node = graph.nodes.find(
			(candidate) => candidate.id === this.selectedOpticsId,
		);
		if (!node || node.type !== TP_OPTICS_GRIN_MEDIUM) return;
		node.data = { ...(node.data ?? {}), profile };
		this.setGraph(graph);
	}
	/** Sets the orientation of the selected optical object. */
	public updateObjectDirection(direction: string): void {
		if (!this.selectedOpticsId || (direction !== "up" && direction !== "down"))
			return;
		const graph = this.value;
		const node = graph.nodes.find(
			(candidate) => candidate.id === this.selectedOpticsId,
		);
		if (!node || node.type !== TP_OPTICS_SOURCE) return;
		node.data = { ...(node.data ?? {}), direction };
		this.setGraph(graph);
	}
	/** Updates the gradient-index expression for the selected optical element. */
	public updateGrinExpression(expression: string): void {
		if (!this.selectedOpticsId) return;
		const graph = this.value;
		const node = graph.nodes.find(
			(candidate) => candidate.id === this.selectedOpticsId,
		);
		if (!node || node.type !== TP_OPTICS_GRIN_MEDIUM) return;
		compileGrinExpression(expression);
		node.data = { ...(node.data ?? {}), expression };
		this.setGraph(graph);
	}
	private validateGrinExpressionField(input: TpTextfield): boolean {
		const node = this.value.nodes.find(
			(candidate) => candidate.id === this.selectedOpticsId,
		);
		let valid = node?.type === TP_OPTICS_GRIN_MEDIUM;
		if (valid && node)
			try {
				const evaluate = compileGrinExpression(input.value);
				const n0 = dataNumber(node, "baseIndex", 1.5);
				const width = dataNumber(node, "width", 180);
				const height = dataNumber(node, "height", 200);
				valid = [-width / 2, 0, width / 2].every((x) =>
					[-height / 2, 0, height / 2].every((y) => {
						const index = evaluate({ x, y, n0 });
						return Number.isFinite(index) && index > 0;
					}),
				);
			} catch {
				valid = false;
			}
		input.setAttribute("aria-invalid", String(!valid));
		return valid;
	}
	private updateControls(): void {
		const graph = this.value;
		const node = graph.nodes.find(
			(candidate) => candidate.id === this.selectedOpticsId,
		);
		const dispersive = this.querySelector<HTMLInputElement>(
			"[data-optics-dispersive]",
		);
		if (dispersive) {
			const visible = !!node && supportsDispersion(node);
			dispersive
				.closest<HTMLElement>(".tp-optics-parameter")
				?.toggleAttribute("hidden", !visible);
			dispersive.disabled = !visible || this.readonly;
			dispersive.checked = !!node && isDispersive(node);
		}
		const label = this.querySelector<TpTextfield>("[data-optics-label]");
		if (label) {
			label.hidden = !node;
			label.disabled = !node || this.readonly;
			label.value = node?.label ?? "";
		}
		const parameter = (
			key: string,
			enabled: boolean,
			value: number,
			min?: number,
			max?: number,
		) => {
			const field = this.querySelector<TpNumberfield>(
				`[data-optics-parameter="${key}"]`,
			);
			if (!field) return;
			field
				.closest(".tp-optics-parameter")
				?.toggleAttribute("hidden", !enabled);
			field.disabled = !enabled || this.readonly;
			if (!enabled) return;
			field.dataset.defaultMin ??= field.min;
			field.dataset.defaultMax ??= field.max;
			field.min = String(
				Math.min(value, min ?? Number(field.dataset.defaultMin)),
			);
			field.max = String(
				Math.max(value, max ?? Number(field.dataset.defaultMax)),
			);
			field.value = String(value);
		};
		parameter("x", !!node && node.data?.moveAxis !== "y", node?.x ?? 0);
		parameter(
			"y",
			!!node && node.data?.moveAxis !== "x",
			node ? opticalAxisY(graph) - node.y : 0,
		);
		const diverging = node?.type === TP_OPTICS_DIVERGING_LENS;
		parameter(
			"focalLength",
			diverging || node?.type === TP_OPTICS_CONVERGING_LENS,
			node ? dataNumber(node, "focalLength", diverging ? -100 : 100) : 0,
			diverging ? -500 : 1,
			diverging ? -1 : 500,
		);
		const aperture = !!node && hasAdjustableAperture(node);
		parameter(
			"height",
			aperture || node?.type === TP_OPTICS_SOURCE,
			node
				? aperture
					? opticalHeight(node)
					: dataNumber(node, "height", 60)
				: 0,
			aperture ? 100 : 10,
			aperture ? 500 : 400,
		);
		const direction = this.querySelector<HTMLSelectElement>(
			"[data-optics-object-direction]",
		);
		const directionEnabled = node?.type === TP_OPTICS_SOURCE;
		if (direction) {
			direction.disabled = !directionEnabled;
			direction
				.closest<HTMLElement>(".tp-optics-parameter")
				?.toggleAttribute("hidden", !directionEnabled);
			direction.value = directionEnabled && node ? objectDirection(node) : "up";
		}
		for (const key of [
			"rayCount",
			"openingAngle",
			"orientationAngle",
		] as const) {
			const enabled = node?.type === TP_OPTICS_POINT_SOURCE;
			const fallback = key === "rayCount" ? 3 : key === "openingAngle" ? 60 : 0;
			parameter(key, enabled, node ? dataNumber(node, key, fallback) : 0);
		}
		for (const key of [
			"refractiveIndex",
			"width",
			"leftIndex",
			"rightIndex",
		] as const) {
			const enabled =
				key === "refractiveIndex"
					? node?.type === TP_OPTICS_MEDIUM ||
						(node !== undefined && isSphericalLens(node))
					: key === "width"
						? node?.type === TP_OPTICS_MEDIUM ||
							node?.type === TP_OPTICS_GRIN_MEDIUM
						: node?.type === TP_OPTICS_PLANE_INTERFACE ||
							(node !== undefined && isCurvedInterface(node));
			const fallback = key === "width" ? 160 : key === "leftIndex" ? 1 : 1.5;
			parameter(key, enabled, node ? dataNumber(node, key, fallback) : 0);
		}
		for (const key of ["thickness", "radius1", "radius2"] as const) {
			const enabled = node !== undefined && isSphericalLens(node);
			const fallback =
				key === "thickness" ? 100 : key === "radius1" ? 100 : -100;
			parameter(
				key,
				enabled,
				node ? dataNumber(node, key, fallback) : 0,
				key === "thickness" && node
					? minimumSphericalLensThickness(node)
					: undefined,
			);
		}
		const grinEnabled = node?.type === TP_OPTICS_GRIN_MEDIUM;
		const profile = this.querySelector<HTMLSelectElement>(
			"[data-optics-grin-profile]",
		);
		const expression = this.querySelector<TpTextfield>(
			"[data-optics-grin-expression]",
		);
		if (profile) {
			profile.disabled = !grinEnabled;
			profile
				.closest<HTMLElement>(".tp-optics-parameter")
				?.toggleAttribute("hidden", !grinEnabled);
			profile.value = grinEnabled && node ? grinProfile(node) : "parabolic";
		}
		for (const key of [
			"baseIndex",
			"gradient",
			"coefficient",
			"integrationStep",
		] as const) {
			const visible =
				grinEnabled &&
				(key === "baseIndex" ||
					key === "integrationStep" ||
					(key === "gradient" &&
						(profile?.value === "linear" || profile?.value === "radial")) ||
					(key === "coefficient" && profile?.value === "parabolic"));
			const fallback =
				key === "baseIndex"
					? 1.5
					: key === "gradient"
						? -0.001
						: key === "coefficient"
							? 0.00002
							: 2;
			parameter(key, visible, node ? dataNumber(node, key, fallback) : 0);
		}
		const expressionVisible = grinEnabled && profile?.value === "custom";
		if (expression) {
			expression.disabled = !expressionVisible || this.readonly;
			expression
				.closest<HTMLElement>(".tp-optics-parameter")
				?.toggleAttribute("hidden", !expressionVisible);
			expression.value =
				expressionVisible && node && typeof node.data?.expression === "string"
					? node.data.expression
					: "n0 - 0.00002*y^2";
			if (expressionVisible) this.validateGrinExpressionField(expression);
			else expression.removeAttribute("aria-invalid");
		}

		const curvature = this.querySelector<HTMLSelectElement>(
			"[data-optics-curvature]",
		);
		const mirrorShape = this.querySelector<HTMLSelectElement>(
			"[data-optics-mirror-shape]",
		);
		const radiusEnabled =
			node?.type === TP_OPTICS_WATER_DROP ||
			(node !== undefined && isCurvedInterface(node)) ||
			(node !== undefined &&
				isOpticsMirror(node) &&
				node.data?.shape !== "plane");
		parameter(
			"radius",
			radiusEnabled,
			node
				? node.type === TP_OPTICS_WATER_DROP
					? dataNumber(node, "radius", 100)
					: Math.abs(curvedInterfaceRadius(node))
				: 0,
			node && node.type !== TP_OPTICS_WATER_DROP ? opticalHeight(node) / 2 : 1,
		);
		const curvatureEnabled = node !== undefined && isCurvedInterface(node);
		if (curvature) {
			curvature.disabled = !curvatureEnabled;
			curvature
				.closest<HTMLElement>(".tp-optics-parameter")
				?.toggleAttribute("hidden", !curvatureEnabled);
			curvature.value =
				curvatureEnabled && node && curvedInterfaceRadius(node) < 0
					? "concave"
					: "convex";
		}
		const mirrorEnabled = node !== undefined && isOpticsMirror(node);
		if (mirrorShape) {
			mirrorShape.disabled = !mirrorEnabled;
			mirrorShape
				.closest<HTMLElement>(".tp-optics-parameter")
				?.toggleAttribute("hidden", !mirrorEnabled);
			mirrorShape.value =
				mirrorEnabled && node && typeof node.data?.shape === "string"
					? node.data.shape
					: "plane";
		}
	}
	private opticalColorIndex(element: Readonly<TpGraphNode>): number {
		const sameType = this.value.nodes.filter(
			(node) => node.type === element.type,
		);
		return (
			Math.max(
				0,
				sameType.findIndex((node) => node.id === element.id),
			) % 5
		);
	}
	private traceRayPoints(
		initialHeight: number,
		angle: number,
		result: TpOpticsAnalysis,
		direction = 1,
		record?: RecordImpact,
		graph = this.value,
	): TpGraphPoint[] {
		const source = graph.nodes.find(
			(node) => node.id === result.sourceId,
		) as TpGraphNode;
		const screen = graph.nodes.find((node) => node.id === result.screenId);
		const endX = direction > 0 ? (screen?.x ?? 1000) : 0;
		const between = (x: number): boolean =>
			direction > 0 ? x > source.x && x < endX : x < source.x && x > endX;
		const lenses = graph.nodes
			.filter(
				(node) =>
					node.type === TP_OPTICS_CONVERGING_LENS ||
					node.type === TP_OPTICS_DIVERGING_LENS,
			)
			.filter(
				(node) => Math.abs(node.y - result.axisY) < 0.5 && between(node.x),
			)
			.sort((a, b) => (a.x - b.x) * direction);
		const interfaces = opticalInterfaces(graph).filter((face) =>
			between(face.x),
		);
		const curved = [
			...graph.nodes.filter(
				(node) => isCurvedInterface(node) && between(node.x),
			),
			...graph.nodes
				.filter(
					(node) =>
						isSphericalLens(node) && Math.abs(node.y - result.axisY) < 0.5,
				)
				.flatMap(sphericalLensSurfaces)
				.filter((node) => between(node.x)),
		];
		const mirrors = graph.nodes.filter(
			(node) => isOpticsMirror(node) && between(node.x),
		);
		const grinMedia = graph.nodes.filter(
			(node) =>
				node.type === TP_OPTICS_GRIN_MEDIUM &&
				between(node.x - (direction * dataNumber(node, "width", 180)) / 2),
		);
		const elements = [
			...lenses.map((lens) => ({
				x: lens.x,
				lens,
				face: null as TpOpticsInterface | null,
				curved: null as TpGraphNode | null,
				mirror: null as TpGraphNode | null,
				grin: null as TpGraphNode | null,
			})),
			...interfaces.map((face) => ({
				x: face.x,
				lens: null as TpGraphNode | null,
				face,
				curved: null as TpGraphNode | null,
				mirror: null as TpGraphNode | null,
				grin: null as TpGraphNode | null,
			})),
			...curved.map((node) => ({
				x: node.x,
				lens: null as TpGraphNode | null,
				face: null as TpOpticsInterface | null,
				curved: node,
				mirror: null as TpGraphNode | null,
				grin: null as TpGraphNode | null,
			})),
			...mirrors.map((node) => ({
				x: node.x,
				lens: null as TpGraphNode | null,
				face: null as TpOpticsInterface | null,
				curved: null as TpGraphNode | null,
				mirror: node,
				grin: null as TpGraphNode | null,
			})),
			...grinMedia.map((node) => ({
				x: node.x - (direction * dataNumber(node, "width", 180)) / 2,
				lens: null as TpGraphNode | null,
				face: null as TpOpticsInterface | null,
				curved: null as TpGraphNode | null,
				mirror: null as TpGraphNode | null,
				grin: node,
			})),
		].sort((a, b) => (a.x - b.x) * direction);
		let x = source.x;
		let height = initialHeight;
		const points: TpGraphPoint[] = [{ x, y: result.axisY - height }];
		const bearing = (slope: number, dir: number) =>
			Math.atan2(-dir * slope, dir);
		for (const element of elements) {
			const incoming = bearing(angle, direction);
			if (element.grin) {
				height += (element.x - x) * angle;
				x = element.x;
				points.push({ x, y: result.axisY - height });
				const halfHeight = dataNumber(element.grin, "height", 200) / 2;
				if (Math.abs(result.axisY - height - element.grin.y) > halfHeight) {
					x =
						element.grin.x +
						(direction * dataNumber(element.grin, "width", 180)) / 2;
					height += (x - element.x) * angle;
					points.push({ x, y: result.axisY - height });
					continue;
				}
				const trace = integrateGrinRay(
					element.grin,
					{ x, y: result.axisY - height },
					angle,
					direction,
				);
				points.push(...trace.points.slice(1));
				const last = trace.points.at(-1) as TpGraphPoint;
				x = last.x;
				height = result.axisY - last.y;
				angle = trace.slope;
				if (!trace.complete) return points;
				continue;
			}
			if (element.mirror) {
				const shape = element.mirror.data?.shape ?? "plane";
				let reflectedDirection = -direction;
				let reflectedSlope = -angle;
				if (shape === "plane") {
					height += (element.x - x) * angle;
					x = element.x;
					if (
						Math.abs(result.axisY - height - element.mirror.y) >
						opticalHeight(element.mirror) / 2
					)
						continue;
					points.push({ x, y: result.axisY - height });
				} else {
					const reflection = curvedReflection(
						element.mirror,
						{ x, y: result.axisY - height },
						angle,
						direction,
					);
					if (!reflection) continue;
					x = reflection.point.x;
					height = result.axisY - reflection.point.y;
					reflectedDirection = reflection.direction;
					reflectedSlope = reflection.slope;
					points.push(reflection.point);
				}
				const point = { x, y: result.axisY - height };
				const normal =
					shape === "plane"
						? 0
						: Math.atan2(
								point.y - element.mirror.y,
								point.x - element.mirror.x - mirrorRadius(element.mirror),
							);
				record?.({
					surface: element.mirror.id,
					point,
					normal,
					incoming,
					reflected: bearing(reflectedSlope, reflectedDirection),
				});
				const reflectedEnd = reflectedDirection > 0 ? (screen?.x ?? 1000) : 0;
				height += (reflectedEnd - x) * reflectedSlope;
				points.push({ x: reflectedEnd, y: result.axisY - height });
				return points;
			}
			if (element.curved) {
				const refraction = curvedRefraction(
					element.curved,
					{ x, y: result.axisY - height },
					angle,
					direction,
				);
				if (refraction) {
					x = refraction.point.x;
					height = result.axisY - refraction.point.y;
					angle = refraction.slope;
					points.push(refraction.point);
					record?.({
						surface: element.curved.id,
						point: refraction.point,
						normal: refraction.normal,
						incoming,
						...(refraction.reflected
							? { reflected: refraction.outgoing }
							: { transmitted: refraction.outgoing }),
					});
					if (
						refraction.reflected ||
						Math.cos(refraction.outgoing) * direction < 0
					) {
						const edge =
							Math.cos(refraction.outgoing) > 0 ? (screen?.x ?? 1000) : 0;
						points.push({
							x: edge,
							y: refraction.point.y - (edge - x) * angle,
						});
						return points;
					}
				}
				continue;
			}
			height += (element.x - x) * angle;
			x = element.x;
			points.push({ x, y: result.axisY - height });
			if (element.lens && Math.abs(height) <= opticalHeight(element.lens) / 2)
				angle -=
					(direction * height) / dataNumber(element.lens, "focalLength", 100);
			if (
				element.face &&
				Math.abs(result.axisY - height - element.face.y) <=
					element.face.halfHeight
			) {
				const n1 = direction > 0 ? element.face.n1 : element.face.n2;
				const n2 = direction > 0 ? element.face.n2 : element.face.n1;
				const sine = (n1 * Math.sin(Math.atan(angle))) / n2;
				const point = { x, y: result.axisY - height };
				if (Math.abs(sine) > 1) {
					const edge = direction > 0 ? 0 : (screen?.x ?? 1000);
					record?.({
						surface: element.face.id,
						point,
						normal: 0,
						incoming,
						reflected: bearing(-angle, -direction),
					});
					points.push({ x: edge, y: point.y + (edge - x) * angle });
					return points;
				}
				angle = Math.tan(Math.asin(sine));
				record?.({
					surface: element.face.id,
					point,
					normal: 0,
					incoming,
					transmitted: bearing(angle, direction),
				});
			}
		}
		if ((direction > 0 && x < endX) || (direction < 0 && x > endX)) {
			height += (endX - x) * angle;
			points.push({ x: endX, y: result.axisY - height });
		}
		return points;
	}
	/** Shows or hides the angle tool and its selectable ray impacts. */
	public toggleAngleMeasurement(): void {
		this.measuringAngles = !this.measuringAngles;
		this.constructionTool = "select";
		this.pendingOperands = [];
		this.render();
		this.querySelector<HTMLElement>(
			'[data-optics-tool="perpendicular"]',
		)?.focus();
	}
	/** Selects a traced impact by its key from the impact selector. */
	public selectAngleImpact(key: string): void {
		if (!this.measuringAngles || !this.impacts.has(key)) return;
		this.selectedImpact = key;
		this.updateAngleReading();
	}
	private impactOnSelectedRay(hit: OpticalImpact): boolean {
		const key =
			this.constructionTool === "intersection"
				? this.pendingOperands[0]
				: undefined;
		if (!key) return true;
		const ray = this.supports.get(key);
		if (ray?.kind !== "segment") return false;
		return [ray.first, ray.second].some(
			(p) => Math.hypot(p.x - hit.point.x, p.y - hit.point.y) < 1e-6,
		);
	}
	private updateAngleReading(): void {
		const group = this.querySelector(".tp-optics-impact-layer");
		if (!group) return;
		group.querySelector(".tp-optics-angle-reading")?.remove();
		const hit = this.impacts.get(this.selectedImpact);
		if (hit && this.measuringAngles && this.impactOnSelectedRay(hit)) {
			group.insertAdjacentHTML(
				"beforeend",
				angleMeasurementMarkup(
					hit,
					JSON.stringify([
						this.value.nodes.find(isOpticsSource)?.id,
						this.selectedImpact,
					]),
				),
			);
			this.bindMeasureLabels(group);
		}
		const select = this.querySelector<HTMLSelectElement>(
			"[data-optics-impact-select]",
		);
		if (select) select.value = hit ? this.selectedImpact : "";
	}
	/** Sets the displayed measurement label's offset from its calculated position, in bench units. */
	public setMeasureLabelOffset(key: string, x: number, y: number): void {
		if (this.readonly || !Number.isFinite(x) || !Number.isFinite(y)) return;
		const graph = this.value;
		const offsets = graph.data?.measureLabelOffsets;
		graph.data = {
			...graph.data,
			measureLabelOffsets: {
				...(typeof offsets === "object" && offsets !== null ? offsets : {}),
				[key]: { x, y },
			},
		};
		this.setGraph(graph);
	}
	private bindMeasureLabels(group: Element): void {
		const labels = group.querySelectorAll<SVGTextElement>(
			"text[data-measure-label]",
		);
		if (!labels.length) return;
		const offsets = this.value.data?.measureLabelOffsets;
		for (const label of labels) {
			const key = label.dataset.measureLabel ?? "";
			const saved =
				offsets && typeof offsets === "object"
					? (offsets as Record<string, Partial<TpGraphPoint> | null>)[key]
					: null;
			this.bindDraggableLabel(label, saved, (x, y) =>
				this.setMeasureLabelOffset(key, x, y),
			);
		}
	}
	private readonly boundLabels = new WeakSet<SVGTextElement>();

	/** Moves an optical element's label relative to the element in bench units. */
	public setNodeLabelOffset(id: string, x: number, y: number): void {
		if (this.readonly || !Number.isFinite(x) || !Number.isFinite(y)) return;
		const node = this.value.nodes.find((n) => n.id === id);
		if (!node) return;
		node.data = { ...node.data, labelOffset: { x, y } };
		if (this.applyNodeData(node, true)) this.render();
	}

	private bindDraggableLabel(
		label: SVGTextElement,
		saved: Partial<TpGraphPoint> | null | undefined,
		save: (x: number, y: number) => void,
	): void {
		const dx =
			typeof saved?.x === "number" && Number.isFinite(saved.x) ? saved.x : 0;
		const dy =
			typeof saved?.y === "number" && Number.isFinite(saved.y) ? saved.y : 0;
		const position = (x: number, y: number) =>
			label.setAttribute("transform", `translate(${x} ${y})`);
		position(dx, dy);
		// A constrained node and its label move together.
		const owner = label.closest(".tp-graph-node");
		if (owner?.matches("[data-locked], [data-move-axis]")) return;
		if (owner) label.dataset.opticsNodeLabel = "";
		if (this.readonly || this.boundLabels.has(label)) return;
		this.boundLabels.add(label);
		label.addEventListener("pointerdown", (event) => {
			if (event.button !== 0 || !event.isPrimary) return;
			const scene = label.closest<SVGGraphicsElement>(".tp-graph-scene");
			const matrix = scene?.getScreenCTM()?.inverse();
			if (!matrix) return;
			event.stopPropagation();
			event.preventDefault();
			const pointer = event.pointerId;
			const offset = (e: PointerEvent) => {
				const x = e.clientX - event.clientX;
				const y = e.clientY - event.clientY;
				return {
					x: dx + matrix.a * x + matrix.c * y,
					y: dy + matrix.b * x + matrix.d * y,
				};
			};
			const listeners = new AbortController();
			const options = { signal: listeners.signal };
			label.setPointerCapture(pointer);
			label.addEventListener(
				"pointermove",
				(e) => {
					if (e.pointerId !== pointer) return;
					e.stopPropagation();
					const p = offset(e);
					position(p.x, p.y);
				},
				options,
			);
			const finish = (e: PointerEvent) => {
				if (e.pointerId !== pointer) return;
				e.stopPropagation();
				listeners.abort();
				if (label.hasPointerCapture(pointer))
					label.releasePointerCapture(pointer);
				position(dx, dy);
				if (e.type === "pointerup") {
					const p = offset(e);
					if (p.x !== dx || p.y !== dy) save(p.x, p.y);
				}
			};
			for (const type of [
				"pointerup",
				"pointercancel",
				"lostpointercapture",
			] as const)
				label.addEventListener(type, finish, options);
		});
	}
	private impactRecorder(ray: number): RecordImpact {
		const visits = new Map<string, number>();
		return (hit) => {
			const visit = (visits.get(hit.surface) ?? 0) + 1;
			visits.set(hit.surface, visit);
			const key = `Ray ${ray + 1} · ${hit.surface}${visit > 1 ? ` (${visit})` : ""}`;
			this.impacts.set(key, hit);
		};
	}
	/** Chooses a geometry tool and clears its unfinished selection. */
	public setConstructionTool(tool: string): void {
		if (
			tool !== "select" &&
			tool !== "intersection" &&
			tool !== "angle" &&
			tool !== "length" &&
			tool !== "area" &&
			tool !== "comment"
		)
			return;
		if (this.readonly && tool !== "select") return;
		const prior = this.selectedRay;
		this.constructionTool = tool;
		this.measuringAngles = false;
		this.pendingOperands = [];
		this.selectedRayKey = "";
		if (
			prior &&
			tool !== "select" &&
			tool !== "area" &&
			tool !== "comment" &&
			this.supports.has(prior)
		)
			this.selectConstructionSupport(prior);
		this.render();
		this.querySelector<HTMLElement>(`[data-optics-tool="${tool}"]`)?.focus();
	}
	private saveConstruction(construction: OpticsConstruction): void {
		const graph = this.value;
		graph.data = {
			...graph.data,
			constructions: [...opticsConstructions(graph), construction],
		};
		this.pendingOperands = [];
		this.selectedRayKey = "";
		this.setGraph(graph);
	}
	/** Defines a named point attached to a traced impact, returning its identifier. */
	public defineImpactPoint(impact: string): string | undefined {
		if (this.readonly || !this.impacts.has(impact)) return;
		const graph = this.value;
		const source = graph.nodes.find(isOpticsSource)?.id;
		if (!source) return;
		const existing = opticsConstructions(graph).find(
			(c) => c.kind === "impact" && c.source === source && c.impact === impact,
		);
		if (existing) return existing.id;
		const id = nextConstructionId(graph, "I");
		this.saveConstruction({ kind: "impact", id, source, impact });
		return id;
	}
	/** Renames a constructed point while preserving references from measurements. */
	public setConstructionPointLabel(id: string, label: string): void {
		if (this.readonly) return;
		const graph = this.value;
		const constructions = opticsConstructions(graph);
		const point = constructions.find((c) => c.id === id);
		if (!point || (point.kind !== "intersection" && point.kind !== "impact"))
			return;
		point.label = label.trim() || undefined;
		graph.data = { ...graph.data, constructions };
		this.setGraph(graph);
	}
	private redrawConstruction(): void {
		this.querySelector(".tp-optics-overlay")?.remove();
		this.renderOverlay();
	}
	/** Selects a traced segment or a construction point as an operand of the active tool. Close an area by selecting its first vertex again. */
	public selectConstructionSupport(key: string): void {
		const support = this.supports.get(key);
		if (!support) return;
		const kind = this.constructionTool;
		if (kind === "comment") return;
		if (kind === "select") {
			if (support.kind === "segment")
				this.selectRay(this.selectedRay === key ? "" : key);
			return;
		}
		if (
			this.readonly ||
			(kind === "intersection" && support.kind !== "segment") ||
			(kind === "area" && support.kind !== "point")
		)
			return;
		const previous = this.pendingOperands;
		if (
			previous.length &&
			this.supports.get(previous[0] ?? "")?.kind !== support.kind
		)
			return;
		const closing =
			kind === "area" && previous.length >= 3 && key === previous[0];
		if (previous.includes(key) && !closing) return;
		const operands = closing ? previous : [...previous, key];
		if (kind === "intersection" && operands.length === 2) {
			const first = this.supports.get(operands[0] ?? "");
			if (first && intersections(first, support).some(Boolean))
				this.saveConstruction({
					id: nextConstructionId(this.value, "I"),
					kind,
					rays: operands,
				});
			return;
		}
		const size =
			kind === "length"
				? support.kind === "segment"
					? 1
					: 2
				: kind === "angle"
					? support.kind === "segment"
						? 2
						: 3
					: Infinity;
		if ((closing || operands.length === size) && kind !== "intersection") {
			if (evaluateOpticsMeasure(kind, operands, this.supports))
				this.saveConstruction({
					kind,
					id: nextConstructionId(this.value, "m"),
					points: operands,
				});
			return;
		}
		this.pendingOperands = operands;
		this.redrawConstruction();
	}
	private renderConstructions(group: SVGGElement, sourceId: string): void {
		const graph = this.value;
		const constructions = opticsConstructions(graph);
		this.supports.clear();
		const ink: string[] = [];
		const handles: string[] = [];
		const handlesByRay = new Map<string, string>();
		const pointLabels = new Map<string, string>();
		const impactKeys = new Map<string, string>();
		const coordinateKey = (name: string, x: number, y: number) =>
			JSON.stringify([name, x.toFixed(5), y.toFixed(5)]);
		for (const [id, hit] of this.impacts) {
			const ray = id.split(" · ")[0] ?? "";
			const key = coordinateKey(ray, hit.point.x, hit.point.y);
			if (!impactKeys.has(key)) impactKeys.set(key, id);
		}
		for (const ray of group.querySelectorAll<SVGPolylineElement>(
			"polyline[data-ray-path]",
		)) {
			const vertices = (ray.getAttribute("points") ?? "")
				.trim()
				.split(/\s+/)
				.map((pair) => pair.split(",").map(Number));
			for (let i = 1; i < vertices.length; i++) {
				const [x, y] = vertices[i - 1] ?? [],
					[u, v] = vertices[i] ?? [];
				if (
					x === undefined ||
					y === undefined ||
					u === undefined ||
					v === undefined ||
					(x === u && y === v)
				)
					continue;
				const path = ray.dataset.rayPath ?? "";
				const rayName = `Ray ${path.split(" ")[0]}`;
				const from =
					impactKeys.get(coordinateKey(rayName, x, y)) ??
					(i === 1 ? "origin" : i - 1);
				const to =
					impactKeys.get(coordinateKey(rayName, u, v)) ??
					(i === vertices.length - 1 ? "end" : i);
				const key = `ray:${JSON.stringify([sourceId, path, from, to])}`;
				handlesByRay.set(key, `Ray ${ray.dataset.rayPath}, segment ${i}`);
				this.supports.set(key, {
					kind: "segment",
					first: { x, y },
					second: { x: u, y: v },
				});
				handles.push(
					`<line data-optics-support="${escapeXml(key)}" class="tp-optics-ray-target ${key === this.selectedRay || this.pendingOperands.includes(key) ? "is-selected" : ""}" x1="${x}" y1="${y}" x2="${u}" y2="${v}"><title>Ray ${escapeXml(ray.dataset.rayPath ?? "")}, segment ${i}</title></line>`,
				);
			}
		}
		const point = (
			key: string,
			label: string,
			p: TpGraphPoint,
			named: boolean,
		) => {
			pointLabels.set(key, label);
			this.supports.set(key, { kind: "point", point: { x: p.x, y: p.y } });
			const selectable =
				this.constructionTool !== "select" &&
				this.constructionTool !== "intersection" &&
				this.constructionTool !== "comment";
			if (named || selectable)
				handles.push(
					`<g transform="translate(${p.x} ${p.y})" class="tp-optics-construction-point ${this.pendingOperands.includes(key) ? "is-selected" : ""}" ${selectable ? `data-optics-support="${escapeXml(key)}"` : ""}><circle r="4"/><text ${named ? `data-construction-label="${escapeXml(key)}"` : ""} x="6" y="-6">${escapeXml(label)}</text></g>`,
				);
		};
		for (const node of graph.nodes)
			if (node.type !== TP_GRAPH_COMMENT)
				point(`node:${node.id}`, node.label ?? node.id, node, false);
		for (const c of constructions) {
			if (c.kind === "impact" || c.kind === "intersection") {
				let p: TpGraphPoint | undefined;
				if (c.kind === "impact" && c.source === sourceId)
					p = this.impacts.get(c.impact)?.point;
				if (c.kind === "intersection") {
					const first = this.supports.get(c.rays[0] ?? ""),
						second = this.supports.get(c.rays[1] ?? "");
					if (first && second)
						p = intersections(first, second).find((v) => v !== null);
				}
				if (p)
					point(
						`point:${c.id}`,
						typeof c.label === "string" && c.label ? c.label : c.id,
						p,
						true,
					);
			}
		}
		for (const c of constructions) {
			if (c.kind === "impact" || c.kind === "intersection") continue;
			const result = evaluateOpticsMeasure(c.kind, c.points, this.supports);
			if (!result) continue;
			const vertices = result.points.map((p) => `${p.x},${p.y}`).join(" ");
			const shape =
				c.kind === "area"
					? `<polygon points="${vertices}"/>`
					: c.kind === "length"
						? `<polyline points="${vertices}"/>`
						: `<path d="${result.arc}"/>`;
			ink.push(
				`<g class="tp-optics-construction-reading">${shape}<text data-measure-label="${escapeXml(JSON.stringify([c.id]))}" x="${result.anchor.x + 6}" y="${result.anchor.y + 15}">${escapeXml(`${c.id} = ${result.value}`)}</text></g>`,
			);
		}
		const select = this.querySelector<HTMLSelectElement>(
			"[data-optics-support-select]",
		);
		if (select) {
			select
				.closest("label")
				?.toggleAttribute(
					"hidden",
					this.constructionTool === "comment" ||
						(this.constructionTool === "select" && !this.selectedRay),
				);
			const prompt =
				this.constructionTool === "area"
					? "Select vertices; repeat first to finish"
					: this.constructionTool === "angle"
						? "Two rays or three points (vertex second)"
						: this.constructionTool === "length"
							? "One ray or two points"
							: this.constructionTool === "intersection"
								? "Two rays or one impact"
								: "Select ray";
			select.replaceChildren(new Option(prompt, ""));
			for (const [id, value] of this.supports) {
				if (value.kind === "segment" && this.constructionTool === "area")
					continue;
				if (
					value.kind === "point" &&
					(this.constructionTool === "intersection" ||
						this.constructionTool === "select")
				)
					continue;
				const label =
					value.kind === "segment" ? handlesByRay.get(id) : pointLabels.get(id);
				select.add(new Option(label ?? id, id));
			}
			select.value = this.pendingOperands.at(-1) ?? this.selectedRay;
		}
		const layer = document.createElementNS("http://www.w3.org/2000/svg", "g");
		layer.innerHTML = handles.join("") + ink.join("");
		group.append(layer);
		this.bindMeasureLabels(layer);
		layer.addEventListener("dblclick", (event) => {
			const key = (event.target as Element)
				.closest("text[data-construction-label]")
				?.getAttribute("data-construction-label");
			const support = key && this.supports.get(key);
			if (this.readonly || !key || !support || support.kind !== "point") return;
			event.stopPropagation();
			this.editLabelAt(
				key,
				pointLabels.get(key) ?? "",
				support.point,
				false,
				(value) => this.setConstructionPointLabel(key.slice(6), value),
			);
		});
		layer.addEventListener("pointerdown", (event) => {
			if (
				(event.target as Element).closest(
					"[data-optics-support], [data-construction-label]",
				)
			)
				event.stopPropagation();
		});
		layer.addEventListener("click", (event) => {
			const key = (event.target as Element)
				.closest("[data-optics-support]")
				?.getAttribute("data-optics-support");
			if (key) {
				event.stopPropagation();
				this.selectConstructionSupport(key);
			}
		});
	}
	private mountOpticsOverlay(group: SVGGElement, sourceId: string): void {
		const nodesLayer = this.querySelector(".tp-graph-nodes");
		nodesLayer?.after(group);
		const sourceElement = this.querySelector<SVGGElement>(
			`[data-node-id="${CSS.escape(sourceId)}"]`,
		);
		if (sourceElement && group.parentNode && this.constructionTool === "select")
			group.after(sourceElement);
		this.renderConstructions(group, sourceId);
		const bounds = this.graphWorldBounds();
		const clipId = `tp-optics-ray-clip-${this.opticsInstanceId}`;
		group.insertAdjacentHTML(
			"afterbegin",
			`<defs><clipPath id="${clipId}" clipPathUnits="userSpaceOnUse"><rect x="${bounds.minX}" y="${bounds.minY}" width="${bounds.maxX - bounds.minX}" height="${bounds.maxY - bounds.minY}"/></clipPath></defs>`,
		);
		for (const element of group.querySelectorAll(
			".tp-optics-ray, .tp-optics-virtual-ray, .tp-optics-ray-target, .tp-optics-ray-intersection, .tp-optics-image-spread",
		)) {
			element.setAttribute("clip-path", `url(#${clipId})`);
		}
		if (!this.measuringAngles && this.constructionTool !== "intersection")
			return;
		const layer = document.createElementNS("http://www.w3.org/2000/svg", "g");
		layer.setAttribute("class", "tp-optics-impact-layer");
		group.append(layer);
		const select = this.querySelector<HTMLSelectElement>(
			"[data-optics-impact-select]",
		);
		select?.replaceChildren(
			new Option(this.impacts.size ? "Select an impact" : "No surface hit", ""),
		);
		for (const [key, hit] of this.impacts) {
			if (!this.impactOnSelectedRay(hit)) continue;
			select?.add(new Option(key, key));
			const marker = document.createElementNS(
				"http://www.w3.org/2000/svg",
				"circle",
			);
			marker.setAttribute("cx", String(hit.point.x));
			marker.setAttribute("cy", String(hit.point.y));
			marker.setAttribute("r", "5");
			marker.dataset.impact = key;
			marker.addEventListener("pointerdown", (event) =>
				event.stopPropagation(),
			);
			marker.addEventListener("click", (event) => {
				event.stopPropagation();
				if (this.constructionTool === "intersection")
					this.defineImpactPoint(key);
				else this.selectAngleImpact(key);
			});
			layer.append(marker);
		}
		this.updateAngleReading();
	}
	private renderOverlay(): void {
		this.impacts.clear();
		this.supports.clear();
		const graph = this.value;
		for (const node of graph.nodes) {
			if (node.type === TP_GRAPH_COMMENT) continue;
			const label = this.querySelector<SVGTextElement>(
				`[data-node-id="${CSS.escape(node.id)}"] text.tp-graph-label`,
			);
			if (!label) continue;
			const saved = node.data?.labelOffset;
			this.bindDraggableLabel(
				label,
				typeof saved === "object" ? (saved as Partial<TpGraphPoint>) : null,
				(x, y) => this.setNodeLabelOffset(node.id, x, y),
			);
		}
		const axisY = opticalAxisY(graph);
		const axis = graduatedAxes(axisY);
		this.querySelector(".tp-optics-interface-background")?.remove();
		this.querySelector(".tp-graph-scene")?.insertAdjacentHTML(
			"afterbegin",
			interfaceBackground(graph, axisY - 250, axisY + 250),
		);
		let result: TpOpticsAnalysis;
		try {
			result = this.analyze();
		} catch {
			this.querySelector(".tp-graph-nodes")?.insertAdjacentHTML(
				"beforebegin",
				`<g class="tp-optics-overlay">${axis}</g>`,
			);
			return;
		}
		const source = graph.nodes.find(
			(node) => node.id === result.sourceId,
		) as TpGraphNode;
		const screen = graph.nodes.find((node) => node.id === result.screenId);
		const endX = screen?.x ?? 1000;
		const lenses = graph.nodes
			.filter((node) => node.type.includes("lens"))
			.filter((node) => Math.abs(node.y - result.axisY) < 0.5);
		const pointSource = source.type === TP_OPTICS_POINT_SOURCE;
		const group = document.createElementNS("http://www.w3.org/2000/svg", "g");
		group.setAttribute("class", "tp-optics-overlay");

		if (
			!pointSource &&
			lenses.length === 0 &&
			opticalInterfaces(graph).length === 0 &&
			!graph.nodes.some(
				(node) =>
					isCurvedInterface(node) ||
					isOpticsMirror(node) ||
					node.type === TP_OPTICS_GRIN_MEDIUM,
			)
		) {
			group.innerHTML = axis;
			this.mountOpticsOverlay(group, source.id);
			return;
		}
		const objectHeight = Math.max(
			10,
			Math.abs(dataNumber(source, "height", 60)),
		);
		const baseHeight = result.axisY - source.y;
		const height =
			baseHeight +
			(pointSource
				? 0
				: objectDirection(source) === "up"
					? objectHeight
					: -objectHeight);
		const firstLens = lenses
			.filter((node) => node.x > source.x && node.x < endX)
			.sort((a, b) => a.x - b.x)[0];
		const lensDistance = firstLens ? firstLens.x - source.x : 1;
		const focalLength = firstLens ? opticalFocalLength(firstLens) : 100;
		const focalRayDistance = lensDistance - focalLength;
		const rayCount = Math.round(dataNumber(source, "rayCount", 3));
		const opening = (dataNumber(source, "openingAngle", 60) * Math.PI) / 180;
		const orientation =
			(dataNumber(source, "orientationAngle", 0) * Math.PI) / 180;
		const emissionAngles = pointSource
			? Array.from({ length: rayCount }, (_value, index) => {
					if (rayCount === 1) return orientation;
					return opening >= Math.PI * 2
						? orientation - Math.PI + (index * Math.PI * 2) / rayCount
						: orientation - opening / 2 + (index * opening) / (rayCount - 1);
				})
			: [];
		const drop = graph.nodes.find((node) => node.type === TP_OPTICS_WATER_DROP);
		if (drop) {
			group.innerHTML =
				axis +
				emissionAngles
					.map((angle, index) =>
						waterDropRay(
							source,
							drop,
							-angle,
							result.axisY,
							graph,
							index,
							this.impactRecorder(index),
						),
					)
					.join("");
			group.setAttribute("pointer-events", "none");
			this.mountOpticsOverlay(group, source.id);
			return;
		}
		const focalRayAngle = !firstLens
			? -0.1
			: focalLength > 0 && focalRayDistance <= 0
				? -height / (lensDistance + focalLength)
				: Math.abs(focalRayDistance) > 0.001
					? -height / focalRayDistance
					: -height / (lensDistance + Math.abs(focalLength));
		const objectAngles = [
			0,
			firstLens ? -height / lensDistance : 0.1,
			focalRayAngle,
		];
		const rayPoints = pointSource
			? emissionAngles.map((angle, index) =>
					Math.abs(Math.cos(angle)) < 1e-6
						? [
								{ x: source.x, y: source.y },
								{
									x: source.x,
									y: result.axisY + (Math.sin(angle) > 0 ? -250 : 250),
								},
							]
						: this.traceRayPoints(
								height,
								Math.tan(angle),
								result,
								Math.sign(Math.cos(angle)),
								this.impactRecorder(index),
							),
				)
			: objectAngles.map((angle, index) =>
					this.traceRayPoints(
						height,
						angle,
						result,
						1,
						this.impactRecorder(index),
					),
				);
		const activeLenses = lenses
			.filter((node) => node.x > source.x && node.x < endX)
			.sort((a, b) => a.x - b.x);
		const rayGradients = rayPoints
			.map((_points, rayIndex) => {
				const stops: string[] = [];
				if (activeLenses.length === 0)
					stops.push(
						'<stop class="tp-optics-color-0" offset="0"/><stop class="tp-optics-color-0" offset="100%"/>',
					);
				for (const [index, lens] of activeLenses.entries()) {
					const color = this.opticalColorIndex(lens);
					if (index === 0)
						stops.push(`<stop class="tp-optics-color-${color}" offset="0"/>`);
					else {
						const previousColor = this.opticalColorIndex(
							activeLenses[index - 1] as TpGraphNode,
						);
						const offset = `${((lens.x - source.x) / (endX - source.x)) * 100}%`;
						stops.push(
							`<stop class="tp-optics-color-${previousColor}" offset="${offset}"/><stop class="tp-optics-color-${color}" offset="${offset}"/>`,
						);
					}
					if (index === activeLenses.length - 1)
						stops.push(
							`<stop class="tp-optics-color-${color}" offset="100%"/>`,
						);
				}
				return `<linearGradient id="tp-optics-ray-gradient-${this.opticsInstanceId}-${rayIndex}" gradientUnits="userSpaceOnUse" x1="${source.x}" x2="${endX}">${stops.join("")}</linearGradient>`;
			})
			.join("");
		let rays = rayPoints
			.map(
				(points, index) =>
					`<polyline data-ray-path="${index + 1}" class="tp-optics-ray tp-optics-ray-${index + 1}" style="stroke:url(#tp-optics-ray-gradient-${this.opticsInstanceId}-${index})" points="${points.map((point) => `${point.x},${point.y}`).join(" ")}"/>`,
			)
			.join("");
		if (graph.nodes.some(isDispersive)) {
			this.impacts.clear();
			rays = SPECTRUM.map(([nm, color]) => {
				const wavelengthGraph = spectralGraph(graph, nm);
				const angles = pointSource ? emissionAngles : objectAngles;
				return angles
					.map((angle, index) => {
						const record = this.impactRecorder(index);
						const points =
							pointSource && Math.abs(Math.cos(angle)) < 1e-6
								? [
										{ x: source.x, y: source.y },
										{
											x: source.x,
											y: result.axisY + (Math.sin(angle) > 0 ? -250 : 250),
										},
									]
								: this.traceRayPoints(
										height,
										pointSource ? Math.tan(angle) : angle,
										result,
										pointSource ? Math.sign(Math.cos(angle)) : 1,
										(hit) =>
											record({ ...hit, surface: `${hit.surface} ${nm} nm` }),
										wavelengthGraph,
									);
						return `<polyline data-ray-path="${index + 1} ${nm} nm" class="tp-optics-ray" stroke="${color}" points="${points.map((point) => `${point.x},${point.y}`).join(" ")}"/>`;
					})
					.join("");
			}).join("");
		}
		const foci = lenses
			.map((node) => {
				const f = Math.abs(opticalFocalLength(node));
				const color = this.opticalColorIndex(node);
				return `<circle class="tp-optics-focus tp-optics-color-${color}" cx="${node.x - f}" cy="${result.axisY}" r="3"/><circle class="tp-optics-focus tp-optics-color-${color}" cx="${node.x + f}" cy="${result.axisY}" r="3"/>`;
			})
			.join("");
		const emergentSegments = rayPoints
			.map((points): [TpGraphPoint, TpGraphPoint] | null =>
				points.length > 2
					? [points.at(-2) as TpGraphPoint, points.at(-1) as TpGraphPoint]
					: null,
			)
			.filter(
				(segment): segment is [TpGraphPoint, TpGraphPoint] => segment !== null,
			);
		const intersections: TpGraphPoint[] = [];
		if (result.imageKind !== "afocal" && lenses.some(isSphericalLens))
			for (let first = 0; first < emergentSegments.length; first += 1)
				for (
					let second = first + 1;
					second < emergentSegments.length;
					second += 1
				) {
					const intersection = lineIntersection(
						emergentSegments[first] as [TpGraphPoint, TpGraphPoint],
						emergentSegments[second] as [TpGraphPoint, TpGraphPoint],
					);
					if (
						intersection &&
						intersection.x > -1500 &&
						intersection.x < 2250 &&
						intersection.y > -1000 &&
						intersection.y < 1500
					)
						intersections.push(intersection);
				}
		const rayIntersections = intersections
			.map(
				(point) =>
					`<circle class="tp-optics-ray-intersection" cx="${point.x}" cy="${point.y}" r="4"/>`,
			)
			.join("");
		const intersectionSpread =
			intersections.length < 2
				? ""
				: (() => {
						const xs = intersections.map((point) => point.x);
						const ys = intersections.map((point) => point.y);
						const minX = Math.min(...xs);
						const maxX = Math.max(...xs);
						const minY = Math.min(...ys);
						const maxY = Math.max(...ys);
						return `<ellipse class="tp-optics-image-spread" cx="${(minX + maxX) / 2}" cy="${(minY + maxY) / 2}" rx="${Math.max(6, (maxX - minX) / 2 + 4)}" ry="${Math.max(6, (maxY - minY) / 2 + 4)}"/>`;
					})();
		const imageHeight =
			result.magnification === null ? null : height * result.magnification;
		const lastLens = lenses
			.filter((node) => node.x > source.x && node.x < endX)
			.sort((a, b) => a.x - b.x)
			.at(-1);
		const extensionX =
			intersections.length > 0
				? Math.min(
						...intersections.map((point) => point.x),
						result.imageX ?? Number.POSITIVE_INFINITY,
					)
				: result.imageX;
		const virtualExtensions =
			result.imageKind !== "virtual" || extensionX === null || !lastLens
				? ""
				: emergentSegments
						.map(([from, to]) => {
							const deltaX = to.x - from.x;
							if (Math.abs(deltaX) < 1e-9) return "";
							const extensionY =
								from.y + ((extensionX - from.x) * (to.y - from.y)) / deltaX;
							return `<line class="tp-optics-virtual-ray tp-optics-image-extension tp-optics-color-${this.opticalColorIndex(lastLens)}" x1="${extensionX}" y1="${extensionY}" x2="${from.x}" y2="${from.y}"/>`;
						})
						.join("");
		const image =
			result.imageX === null || imageHeight === null
				? ""
				: pointSource
					? `<circle class="tp-optics-image tp-optics-point-image" cx="${result.imageX}" cy="${result.axisY - imageHeight}" r="6"/><text class="tp-optics-image-label" x="${result.imageX}" y="${result.axisY - imageHeight - 12}" text-anchor="middle">Paraxial image</text>`
					: `<path class="tp-optics-image" d="M${result.imageX} ${result.axisY - baseHeight * (result.magnification ?? 0)}V${result.axisY - imageHeight}M${result.imageX - 7} ${result.axisY - imageHeight + Math.sign(imageHeight - baseHeight * (result.magnification ?? 0)) * 10}L${result.imageX} ${result.axisY - imageHeight}L${result.imageX + 7} ${result.axisY - imageHeight + Math.sign(imageHeight - baseHeight * (result.magnification ?? 0)) * 10}"/><text class="tp-optics-image-label" x="${result.imageX}" y="${result.axisY - imageHeight + (imageHeight < 0 ? 18 : -10)}" text-anchor="middle">Paraxial image</text>`;
		group.innerHTML = `${axis}<defs>${rayGradients}</defs>${foci}${virtualExtensions}${rays}${intersectionSpread}${rayIntersections}${image}`;
		this.mountOpticsOverlay(group, source.id);
	}
}
if (!customElements.get("tp-graph-geometric-optics"))
	customElements.define("tp-graph-geometric-optics", TpGraphGeometricOptics);
