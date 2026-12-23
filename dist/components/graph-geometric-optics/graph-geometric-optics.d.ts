/** @module components/graph-geometric-optics @summary Paraxial geometric-optics bench and ABCD simulator. */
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
/**
 * @credit tp-utilities https://www.npmjs.com/package/@tp/tp-utilities
 * @summary Shared parsers, games and rendering utilities.
 */
import "../graph-geometry/geometry-actions.js";
import type { TpComponentStyle } from "../base/base.js";
import { type TpGraphDocument, type TpGraphEdge, TpGraphEditor, type TpGraphNode, type TpGraphPoint } from "../graph-editor/graph-editor.js";
import "../markdown/markdown.js";
import "../numberfield/numberfield.js";
import "../textfield/textfield.js";
export declare const TP_OPTICS_SOURCE = "optics-source";
export declare const TP_OPTICS_POINT_SOURCE = "optics-point-source";
export declare const TP_OPTICS_CONVERGING_LENS = "optics-converging-lens";
export declare const TP_OPTICS_DIVERGING_LENS = "optics-diverging-lens";
export declare const TP_OPTICS_BICONVEX_LENS = "optics-biconvex-lens";
export declare const TP_OPTICS_BICONCAVE_LENS = "optics-biconcave-lens";
export declare const TP_OPTICS_SCREEN = "optics-screen";
export declare const TP_OPTICS_WATER_DROP = "optics-water-drop";
export declare const TP_OPTICS_MEDIUM = "optics-medium";
export declare const TP_OPTICS_GRIN_MEDIUM = "optics-grin-medium";
export declare const TP_OPTICS_PLANE_INTERFACE = "optics-plane-interface";
export declare const TP_OPTICS_CURVED_INTERFACE = "optics-curved-interface";
export declare const TP_OPTICS_CONCAVE_INTERFACE = "optics-concave-interface";
export declare const TP_OPTICS_MIRROR = "optics-mirror";
export declare const TP_OPTICS_CONVEX_MIRROR = "optics-convex-mirror";
export declare const TP_OPTICS_CONCAVE_MIRROR = "optics-concave-mirror";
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
export declare function validateGeometricOpticsGraph(graph: Readonly<TpGraphDocument>): void;
export declare function analyzeGeometricOptics(graph: Readonly<TpGraphDocument>): TpOpticsAnalysis;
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
export declare class TpGraphGeometricOptics extends TpGraphEditor {
    protected static readonly componentStyle: TpComponentStyle;
    static get observedAttributes(): string[];
    /** Visible tool groups, an empty string for all, or null for a bare bench. */
    get toolbar(): string | null;
    set toolbar(value: string | null);
    /** Filter the shared graph commands and the optical tools after both are mounted. */
    private configureToolbars;
    private static instanceCounter;
    private readonly opticsInstanceId;
    private constructionTool;
    private pendingOperands;
    private selectedRayKey;
    /** Key of the highlighted ray segment, or an empty string when none is selected. */
    get selectedRay(): string;
    /** Available ray segment keys for use with selectRay or a geometry tool. */
    get raySegments(): string[];
    /** Highlights a traced ray segment. An empty key clears the selection. */
    selectRay(key: string): void;
    private supports;
    private measuringAngles;
    private analysisVisible;
    private selectedImpact;
    private impacts;
    private selectedOpticsId;
    /** Opens or closes the optical analysis panel beneath the bench. */
    toggleAnalysis(): void;
    private syncAnalysisVisibility;
    constructor();
    /**
     * @summary Validates the specialized graph before replacing the editor graph; retains the base editor cloning and undo-history behavior. Invalid data throws without replacing the graph.
     */
    setGraph(graph: TpGraphDocument): void;
    /**
     * @summary Adds a supported optical component at graph coordinates point with the optional label; returns a detached node record. Unsupported types throw TypeError.
     */
    addNode(type: string, point: TpGraphPoint, label?: string): TpGraphNode;
    /**
     * @summary Always throws TypeError: optical rays are computed from the scene and cannot be added as graph edges.
     */
    addEdge(): TpGraphEdge;
    protected edgeDirections(): readonly [];
    protected graphWorldBounds(): Readonly<{
        minX: number;
        minY: number;
        maxX: number;
        maxY: number;
    }>;
    /**
     * @summary Returns the ray-tracing analysis computed from the current optical scene without replacing the graph.
     */
    analyze(): TpOpticsAnalysis;
    /**
     * @summary Revalidates and redraws the current scene, then emits tp-graph-geometric-optics-trace with its analysis and graph snapshot.
     */
    trace(): void;
    protected renderToolbarActions(): string;
    protected renderResults(): string;
    protected bindExtensionEvents(): void;
    /** Enables or disables wavelength-dependent refraction for the selected medium or interface. */
    updateDispersion(dispersive: boolean): void;
    /** Sets a numeric optical parameter on the selected object. */
    updateParameter(key: string, value: number): void;
    private parameterNode;
    /** Changes the curvature of the selected optical surface. */
    updateCurvature(curvature: string): void;
    /** Chooses the shape of the selected mirror. */
    updateMirrorShape(shape: string): void;
    /** Chooses a gradient-index profile for the selected optical element. */
    updateGrinProfile(profile: string): void;
    /** Sets the orientation of the selected optical object. */
    updateObjectDirection(direction: string): void;
    /** Updates the gradient-index expression for the selected optical element. */
    updateGrinExpression(expression: string): void;
    private validateGrinExpressionField;
    private updateControls;
    private opticalColorIndex;
    private traceRayPoints;
    /** Shows or hides the angle tool and its selectable ray impacts. */
    toggleAngleMeasurement(): void;
    /** Selects a traced impact by its key from the impact selector. */
    selectAngleImpact(key: string): void;
    private impactOnSelectedRay;
    private updateAngleReading;
    /** Sets the displayed measurement label's offset from its calculated position, in bench units. */
    setMeasureLabelOffset(key: string, x: number, y: number): void;
    private bindMeasureLabels;
    private readonly boundLabels;
    /** Moves an optical element's label relative to the element in bench units. */
    setNodeLabelOffset(id: string, x: number, y: number): void;
    private bindDraggableLabel;
    private impactRecorder;
    /** Chooses a geometry tool and clears its unfinished selection. */
    setConstructionTool(tool: string): void;
    private saveConstruction;
    /** Defines a named point attached to a traced impact, returning its identifier. */
    defineImpactPoint(impact: string): string | undefined;
    /** Renames a constructed point while preserving references from measurements. */
    setConstructionPointLabel(id: string, label: string): void;
    private redrawConstruction;
    /** Selects a traced segment or a construction point as an operand of the active tool. Close an area by selecting its first vertex again. */
    selectConstructionSupport(key: string): void;
    private renderConstructions;
    private mountOpticsOverlay;
    private renderOverlay;
}
