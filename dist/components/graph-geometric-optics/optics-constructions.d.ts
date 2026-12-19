/** @module components/graph-geometric-optics/optics-constructions */
import type { TpGraphDocument, TpGraphPoint } from "../graph-editor/graph-editor.js";
import { type GeometryValue } from "../graph-geometry/geometry.js";
export type OpticsMeasure = "length" | "angle" | "area";
export type OpticsConstruction = {
    kind: "impact";
    id: string;
    label?: string;
    source: string;
    impact: string;
} | {
    kind: "intersection";
    id: string;
    label?: string;
    rays: string[];
} | {
    kind: OpticsMeasure;
    id: string;
    points: string[];
};
/** Reads the optional construction list, including scenes saved before construction tools existed. */
export declare function opticsConstructions(graph: TpGraphDocument): OpticsConstruction[];
export declare function nextConstructionId(graph: TpGraphDocument, prefix: string): string;
/** Evaluates the same measurement definitions as the geometry editor against the current trace. */
export declare function evaluateOpticsMeasure(kind: OpticsMeasure, ids: string[], supports: Map<string, GeometryValue>): {
    points: TpGraphPoint[];
    arc: string;
    anchor: import("../graph-geometry/geometry.js").GeometryPoint;
    value: string;
} | undefined;
