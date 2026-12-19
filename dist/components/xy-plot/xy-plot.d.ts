/**
 * @module components/xy-plot
 * @summary XY graph rendering component.
 */
/**
 * @tp-dependency tp-base
 * @summary Shared base class for tp-* components.
 */
/**
 * @tp-dependency tp-icon-button
 * @summary Accessible icon button component.
 */
/**
 * @tp-dependency tp-save-image
 * @summary Downloads an anchored image as SVG, PNG or WebP.
 */
/**
 * @tp-dependency tp-theme
 * @summary Parent-scoped light/dark/auto theme controller with embedded UI.
 */
/**
 * @tp-dependency tp-toolbar
 * @summary Sticky toolbar with start / center / end sections,
 */
/**
 * @credit tp-utilities https://www.npmjs.com/package/@tp/tp-utilities
 * @summary Shared parsers, games and rendering utilities.
 */
import "../toolbar/toolbar.js";
import { type XYAnimationStep, type XYGrid, type XYLineStyle, type XYVector } from "@tp/tp-utilities/xy-graph";
import { type TpComponentStyle, TpRenderable } from "../base/base.js";
import "../icon-button/icon-button.js";
import "../save-image/save-image.js";
import "../theme/theme.js";
/** Numeric series supplied directly instead of mathematical expressions. */
export interface TpXYPlotData {
    vectors?: XYVector[];
    /** Accessible chart title. */
    title: string;
    /** Horizontal axis label, including units. */
    xLabel: string;
    /** Vertical axis label, including units. */
    yLabel: string;
    /** Independent polylines; separate entries are never connected. */
    series: {
        label: string;
        points: {
            x: number;
            y: number;
        }[];
        /** Uses dashes for the curve and its legend sample instead of a solid stroke. */
        dashed?: boolean;
        lineStyle?: XYLineStyle;
    }[];
    /** Optional labelled markers; offsets position labels in SVG pixels. */
    points?: {
        x: number;
        y: number;
        label: string;
        dx?: number;
        dy?: number;
    }[];
}
/**
 * The custom `<tp-xy-plot>` element plots functions, points and curves on labelled coordinate axes.
 *
 * @summary Plots functions, points and curves on labelled coordinate axes.
 * @tagname tp-xy-plot
 * @attr {string} src = "" - URL of a text file containing the XY graph definition; used instead of the inline tp/xy-plot script.
 * @attr {"both" | "horizontal" | "vertical" | "none"} grid = "both" - Visible grid directions; overrides the graph directive when present.
 * @attr {"both" | "horizontal" | "vertical" | "none"} axis = "both" - Visible axes and their ticks.
 * @attr {boolean} no-legend = false - Hides curve legends.
 * @attr {string} label = "" - Title displayed at the left of the view toolbar.
 * @cssprop --tp-plot-height Height of the normal plot including its top and bottom controls; settings remain below.
 * @attr {boolean} settings = false - Shows interactive settings below the graph and its controls.
 * @example
 * <tp-xy-plot label="Functions">
 *     <script type="tp/xy-plot">
 * label = "Functions"
 * x-axis = [-10, 10]
 * y-axis = [-5, 5]
 * curve Sine = function(x, 2*sin(x))
 * curve Line = function(x, x/2)
 * </script>
 *   </tp-xy-plot>
 */
export declare class TpXYPlot extends TpRenderable {
    protected static readonly componentStyle: TpComponentStyle;
    /** Optional numeric data, retained when the component reconnects. */
    private data;
    /** Prevents an obsolete asynchronous source read from replacing new data. */
    private revision;
    private animation;
    /** Original bounds and samples remain unchanged by interactive zoom. */
    private zoomDiagram;
    private zoomCurves;
    private zoomLevel;
    private panX;
    private panY;
    private panFrame;
    private drag;
    private animationOverride;
    private sourceGrid;
    private objectNames;
    private animationStep;
    private currentSource;
    private initialSource;
    private settingsEditor;
    private undoSources;
    private redoSources;
    private sourceHome;
    private sourceWasOpen;
    private settingsRevision;
    private readonly settingsPanelId;
    /** Whether interactive settings are shown below the graph. @attr settings */
    get settings(): boolean;
    set settings(value: boolean);
    private direction;
    /** Visible grid directions. @attr grid */
    get grid(): "both" | "horizontal" | "vertical" | "none";
    set grid(value: XYGrid);
    /** Visible axes and associated ticks. @attr axis */
    get axis(): "both" | "horizontal" | "vertical" | "none";
    set axis(value: XYGrid);
    /** Whether curve legends are hidden. @attr no-legend */
    get noLegend(): boolean;
    set noLegend(value: boolean);
    /**
     * @summary With no argument, returns the reveal sequence as text (JSON for grouped steps). With names, replaces it from comma-separated names, JSON or a step array; the setter returns no value.
     */
    anim(): string;
    /**
     * @summary With no argument, returns the reveal sequence as text (JSON for grouped steps). With names, replaces it from comma-separated names, JSON or a step array; the setter returns no value.
     */
    anim(names: string | XYAnimationStep[]): void;
    /** Hides all objects in the reveal sequence. */
    goToStart(): void;
    /** Reveals all objects in the reveal sequence. */
    goToEnd(): void;
    /** Hides the last revealed object; stops at the start. */
    previous(): void;
    /** Reveals the next object; stops at the end. */
    next(): void;
    private syncPresentation;
    static get observedAttributes(): string[];
    get label(): string;
    set label(value: string);
    private syncLabel;
    private readonly source;
    protected connectedCallback(): void;
    protected disconnectedCallback(): void;
    protected attributeChangedCallback(name: string): void;
    /** Renders numeric series with automatic axis ranges; separate series preserve gaps. */
    setData(data: TpXYPlotData): void;
    /** Builds the existing SVG renderer's diagram from finite numeric samples. */
    private renderData;
    /** Resets the viewport when a new graph definition or dataset is rendered. */
    private initializeViewport;
    /** Computes a centered viewport without accumulating floating-point drift. */
    private zoomRange;
    /** Resamples functions while preserving the revealed objects and both views. */
    private changeZoom;
    /** Applies a translated and scaled viewport, without changing the source. */
    private renderViewport;
    /** Releases pointer capture and any scheduled pan rendering. */
    private stopPan;
    /** Pans the plot in tenths of each visible axis range. Positive arguments match Right and Up. */
    panView(horizontal: number, vertical: number): void;
    /** Enables dragging and keyboard panning on the stable SVG container. */
    private bindPan;
    /** Frames the actual drawing, including rotated axis labels and long legends. */
    private fitPlotViewBox;
    private disposeSettings;
    private syncSettings;
    private applySource;
    private navigateHistory;
    private syncHistory;
    private ensureDefinition;
    /** Shows or hides the definition in the enlarged graph. */
    toggleZoomSource(): Promise<void>;
    private moveDefinition;
    /** Shows or hides the graph definition. */
    toggleSource(): Promise<void>;
    private syncSourceToggle;
    private restoreZoomSource;
    /** Exports the displayed graph with its current viewport, visibility and theme colors. */
    exportSvg(): string;
    private commitSvg;
    private createAnimationControls;
    private syncAnimation;
    protected render(): Promise<void>;
    /** Restores the preceding graph definition. */
    undo(): void;
    /** Restores the next graph definition. */
    redo(): void;
    /** Increases the graph viewport magnification. */
    zoomIn(): void;
    /** Decreases the graph viewport magnification. */
    zoomOut(): void;
    /** Restores the original graph viewport. */
    resetZoom(): void;
    /** Closes the enlarged graph. */
    closeZoom(): void;
    /** Restores the initially loaded graph and its settings. */
    reset(): void;
    /** Restores the definition draft from the displayed graph. */
    resetSource(): void;
    /** Applies the definition draft and reports errors without replacing the last valid graph. */
    applyDefinition(): void;
    /** Shows or hides the graph definition editor toolbar. */
    toggleEditorToolbar(): void;
    /** Opens or closes the graph definition files menu. */
    openFiles(): void;
    /** Chooses and validates a graph definition file. Requires a user gesture in browsers that restrict file dialogs. */
    loadFile(): Promise<void>;
    /** Saves the definition draft to its current file or asks for a destination. */
    save(): Promise<void>;
    /** Asks for a destination and saves the graph definition draft. */
    saveAs(): Promise<void>;
    /** Opens the enlarged graph dialog. */
    openZoom(): void;
}
declare global {
    interface HTMLElementTagNameMap {
        "tp-xy-plot": TpXYPlot;
    }
}
