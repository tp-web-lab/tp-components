/** Color names available when styling a construction object. */
export declare const GEOMETRY_COLORS: string[];
/** Display choices for a construction stroke, including hidden lines. */
export declare const GEOMETRY_STYLES: readonly ["hidden", "dotted", "dashed", "solid"];
/** Line patterns supported by visible construction objects. */
export type GeometryStroke = "dotted" | "dashed" | "solid";
/** Cartesian coordinates of a point in the drawing plane. */
export interface GeometryPoint {
    /** Horizontal coordinate in drawing units. */
    x: number;
    /** Vertical coordinate in drawing units. */
    y: number;
}
/** Transformation names recognized by the geometry construction language. */
export declare const GEOMETRY_TRANSFORMATIONS: readonly ["axialSymmetry", "centralSymmetry", "homothety", "rotation", "translation"];
/** One of the geometric transformations supported by the construction evaluator. */
export type GeometryTransformation = (typeof GEOMETRY_TRANSFORMATIONS)[number];
/** Object identifier or group of identifiers used in one animation step. */
export type GeometryAnimationStep = string | string[];
/** Construction recipe identifying an object's kind, operands and parameters. */
export type GeometryDefinition = {
    kind: "animation";
    steps: GeometryAnimationStep[];
} | {
    kind: "measure";
    offset?: GeometryPoint;
    operation: "length" | "area" | "angle";
    inputs: string[];
} | {
    kind: "transform";
    operation: GeometryTransformation;
    object: string | GeometryDefinition;
    support: string;
    output: GeometryValue["kind"];
    amount: number;
} | {
    kind: "polygon";
    vertices: string[];
} | {
    kind: "regularPolygon";
    first: string;
    second: string;
    sides: number;
} | {
    kind: "point";
    x: number;
    y: number;
} | {
    kind: "on";
    object: string;
    parameter: number;
} | {
    kind: "intersection";
    first: string;
    second: string;
    branch: number;
} | {
    kind: "line" | "ray" | "vector";
    first: string;
    second: string;
} | {
    kind: "segment";
    first: string;
    second: string;
    length?: number;
} | {
    kind: "midpoint" | "perpendicularBisector";
    segment: string;
} | {
    kind: "parallel" | "perpendicular";
    point: string;
    support: string;
} | {
    kind: "bisector";
    first: string;
    vertex: string;
    second: string;
} | {
    kind: "tangent";
    point: string;
    circle: string;
    branch: number;
} | {
    kind: "comment";
    point: string | GeometryPoint;
    text: string;
    offset?: GeometryPoint;
} | {
    kind: "circle";
    center: string;
    radius: number | {
        through: string;
    } | {
        distance: [string, string];
    };
} | {
    kind: "arc" | "sector";
    circle: string;
    start: number;
    end: number;
    clockwise: boolean;
    relativeTo?: string;
};
/** Named construction definition together with its drawing and label settings. */
export interface GeometryObject {
    /** Displacement of the label from its default position. */
    labelOffset?: GeometryPoint;
    /** Whether to suppress the object's label. */
    labelHidden?: boolean;
    /** Identifier used by other construction definitions to reference this object. */
    id: string;
    /** Whether the object is omitted from the drawing. */
    hidden: boolean;
    /** Pattern used to draw the object's outline. */
    stroke?: GeometryStroke;
    /** Color assigned to the construction object. */
    color?: string;
    /** Operands and operation used to construct this object. */
    definition: GeometryDefinition;
}
/** Evaluated geometry of a construction object. */
export type GeometryValue = {
    kind: "polygon";
    vertices: GeometryPoint[];
} | {
    kind: "point";
    point: GeometryPoint;
} | {
    kind: "line" | "segment" | "ray" | "vector";
    first: GeometryPoint;
    second: GeometryPoint;
} | {
    kind: "comment";
    point: GeometryPoint;
    text: string;
    angleMark?: {
        vertex: GeometryPoint;
        start: number;
        sweep: number;
        right: boolean;
    };
} | {
    kind: "circle";
    center: GeometryPoint;
    radius: number;
} | {
    kind: "arc" | "sector";
    center: GeometryPoint;
    radius: number;
    start: number;
    sweep: number;
};
/** Computed values and evaluation errors indexed by object identifier. */
export interface GeometryResult {
    /** Evaluated geometry by identifier, with null for unresolved objects. */
    values: Map<string, GeometryValue | null>;
    /** Evaluation diagnostics keyed by object identifier. */
    errors: Map<string, string>;
}
/** Computes the Euclidean distance between two points. */
export declare const distance: (a: GeometryPoint, b: GeometryPoint) => number;
/** Reads the optional quoted figure label (title is an alias). */
export declare function geometrySourceLabel(source: string): string | undefined;
/** Adds or updates figure metadata without changing commands or draft comments. */
export declare function withGeometryLabel(source: string, label: string): string;
/** Parses construction commands and validates their dependency graph. */
export declare function parseGeometry(source: string): GeometryObject[];
/** Geometric kind produced by a construction, independent of its recipe. */
export declare function constructionKind(d: GeometryDefinition): GeometryValue["kind"] | "animation";
/** Lists the object identifiers referenced by a construction definition. */
export declare function dependencies(d: GeometryDefinition): string[];
/** Narrows a geometry value to a line, segment, ray or vector. */
export declare function isLinear(value: GeometryValue): value is Extract<GeometryValue, {
    kind: "line" | "segment" | "ray" | "vector";
}>;
/** Checks whether a point falls within the parameter bounds of a geometric support. */
export declare function contains(value: GeometryValue, p: GeometryPoint): boolean;
/** Returns stable oriented branches, keeping absent branches null after arc/segment clipping. */
export declare function intersections(a: GeometryValue, b: GeometryValue): (GeometryPoint | null)[];
/** Resolves construction dependencies and records values or errors for each object. */
export declare function evaluateGeometry(objects: readonly GeometryObject[]): GeometryResult;
/** Converts a point to a parameter on its linear or circular support. */
export declare function parameterAt(support: GeometryValue, p: GeometryPoint): number;
/** Writes construction objects in the editable geometry notation. */
export declare function serializeGeometry(objects: readonly GeometryObject[]): string;
/** Example construction of a segment's perpendicular bisector. */
export declare const MEDIATRIX_CONSTRUCTION = "point A = (-3, 0)\npoint B = (3, 0)\nsegment AB = segment(A, B)\ncircle cA = circle(A, distance(A, B)) hidden\ncircle cB = circle(B, distance(A, B)) hidden\narc aC = arc(cA, start=40deg, end=80deg, relative-to=AB)\narc aD = arc(cA, start=280deg, end=320deg, relative-to=AB)\narc bC = arc(cB, start=100deg, end=140deg, relative-to=AB)\narc bD = arc(cB, start=220deg, end=260deg, relative-to=AB)\npoint C = intersection(aC, bC, branch=0)\npoint D = intersection(aD, bD, branch=1)\nline m = line(C, D)";
/** Renames an object and its references; a renamed comment displays its new name. */
export declare function renameGeometry(objects: readonly GeometryObject[], from: string, to: string): GeometryObject[];
