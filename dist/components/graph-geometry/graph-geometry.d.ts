/** @module components/graph-geometry @summary Dynamic ruler and compass constructions. */
/**
 * @tp-dependency tp-base
 * @summary Shared base class for tp-* components.
 */
/**
 * @tp-dependency tp-button
 * @summary Button component that supports native button and link rendering.
 */
/**
 * @tp-dependency tp-button-group
 * @summary Button group component for organizing multiple buttons.
 */
/**
 * @tp-dependency tp-callout
 * @summary Callout component for highlighted contextual content.
 */
/**
 * @tp-dependency tp-code-editor
 * @summary CodeMirror-based code editor component.
 */
/**
 * @tp-dependency tp-divider
 * @summary Visual separator for menus, dropdowns, toolbars, and layouts.
 */
/**
 * @tp-dependency tp-dropdown
 * @summary Dropdown menu component.
 */
/**
 * @tp-dependency tp-icon
 * @summary SVG icon component with inline, URL, and registry sources.
 */
/**
 * @tp-dependency tp-icon-button
 * @summary Accessible icon button component.
 */
/**
 * @tp-dependency tp-radio-list
 * @summary Transforms a list into a group of radio buttons.
 */
/**
 * @tp-dependency tp-save-image
 * @summary Downloads an anchored image as SVG, PNG or WebP.
 */
/**
 * @tp-dependency tp-textfield
 * @summary Single-line and automatically growing multiline text field.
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
import "../button/button.js";
import "../icon/icon.js";
import "../icon-button/icon-button.js";
import "../divider/divider.js";
import "../callout/callout.js";
import "../theme/theme.js";
import { type TpComponentStyle, TpRenderable } from "../base/base.js";
import "../button-group/button-group.js";
import "../textfield/textfield.js";
import "../code-editor/code-editor.js";
import { type GeometryPoint, type GeometryResult } from "./geometry.js";
import "../save-image/save-image.js";
import "../dropdown/dropdown.js";
import "../radio-list/radio-list.js";
export type { GeometryObject, GeometryPoint, GeometryResult, GeometryValue, } from "./geometry.js";
export { evaluateGeometry, geometrySourceLabel, MEDIATRIX_CONSTRUCTION, parseGeometry, serializeGeometry, withGeometryLabel, } from "./geometry.js";
declare const TOOLS: {
    move: string;
    pan: string;
    point: string;
    on: string;
    segment: string;
    line: string;
    fixedSegment: string;
    ray: string;
    vector: string;
    sector: string;
    comment: string;
    length: string;
    area: string;
    angle: string;
    circle: string;
    through: string;
    arc: string;
    intersection: string;
};
declare const BUILT_IN_TOOLS: {
    midpoint: string;
    perpendicular: string;
    parallel: string;
    perpendicularBisector: string;
    bisector: string;
    tangent: string;
    polygon: string;
    regularPolygon: string;
    axialSymmetry: string;
    centralSymmetry: string;
    homothety: string;
    rotation: string;
    translation: string;
};
type Tool = keyof typeof TOOLS | keyof typeof BUILT_IN_TOOLS;
/**
 * The custom `<tp-graph-geometry>` element creates interactive geometric constructions whose dependent objects follow changes to their defining objects.
 *
 * @summary Creates interactive geometric constructions whose dependent objects follow changes to their defining objects.
 * @tagname tp-graph-geometry
 * @cssprop --tp-graph-geometry-palette-height Maximum height of the tool palette before runtime measurement.
 * @cssprop --tp-graph-geometry-rename-left Horizontal position of the inline rename control.
 * @cssprop --tp-plot-height Height of the normal drawing including its top and bottom controls; other panels remain outside.
 * @attr {string} src = "" - URL of a text file containing construction commands.
 * @attr {string} label = "" - Title displayed above the drawing.
 * @attr {boolean} canvas-only = false - Shows the interactive drawing with its action palette and view controls, with a source toggle and without the object list.
 * @attr {boolean} built-in = false - Offers direct midpoint, perpendicular, parallel, perpendicular bisector, angle bisector, tangent, polygon and transformation tools.
 * @attr {number} zoom-steps = 0 - Signed number of zoom steps applied after fitting the drawing, including on initial load.
 * @attr {boolean} grid = false - Shows a light grid without axes or graduations.
 * @attr {boolean} readonly = false - Prevents changes to the construction.
 * @event tp-graph-geometry-change Fired after a construction change; detail contains source and undefined object names.
 * @eventdetail tp-graph-geometry-change { source: string; undefined: string[] }
 * @event tp-graph-geometry-error Fired when a file cannot be loaded or source cannot be parsed; detail contains message.
 * @eventdetail tp-graph-geometry-error { message: string }
 * @accessibility Uses library buttons, fields and a code editor with native keyboard controls.
 * @accessibility Provides an object list as an alternative to pointer selection and announces undefined constructions.
 * @accessibilityresponsibility Provide a textual explanation of the figure when its visual relationships are needed to understand the lesson.
 * @keyboard {Arrow keys} Moves the selected point or measurement label, or pans in Pan view; Shift reduces the step.
 * @keyboard {Delete} Removes the selected object and its dependents as one undoable action.
 * @keyboard {F1} Opens the action palette.
 * @keyboard {Z} Enlarges or restores the interactive drawing.
 * @keyboard {Escape} Cancels pending construction input and returns to Move.
 * @keyboard {F2} Opens the inline name field for the selected object.
 * @example
 * <tp-graph-geometry></tp-graph-geometry>
 */
export declare class TpGraphGeometry extends TpRenderable {
    protected static readonly componentStyle: TpComponentStyle;
    private static nextId;
    private readonly controlId;
    private objects;
    private activeAnimation;
    private animationStep;
    private result;
    private initialized;
    private sourceRequest;
    private localFileRequest;
    private sourceSaveTarget;
    private sourceFileBusy;
    private objectListMarkup;
    private objectsPanelVisible;
    private tool;
    private polygonDraft;
    private pending;
    private selected;
    private undoStack;
    private redoStack;
    private scale;
    private canvasHeight;
    private canvasObserver;
    private center;
    private pan;
    private suppressCanvasClick;
    private movingName;
    private pointerObject;
    private drag;
    static get observedAttributes(): string[];
    get src(): string;
    set src(value: string);
    get value(): string;
    set value(source: string);
    /** Number of zoom clicks relative to the fitted view. */
    get zoomSteps(): number;
    set zoomSteps(steps: number);
    get grid(): boolean;
    set grid(value: boolean);
    get label(): string;
    set label(value: string);
    get canvasOnly(): boolean;
    set canvasOnly(value: boolean);
    get builtIn(): boolean;
    set builtIn(value: boolean);
    get readonly(): boolean;
    /** Returns a detached snapshot of computed objects and undefined-object diagnostics. */
    analyze(): GeometryResult;
    /** Atomically replaces the construction; invalid source leaves the previous figure intact. */
    setConstruction(source: string): void;
    /** @summary Undoes one construction change. */
    undo(): void;
    /** @summary Redoes one construction change. */
    redo(): void;
    /** Removes an object and every construction depending on it, as one undoable action. */
    removeObject(id: string): void;
    protected connectedCallback(): void;
    protected attributeChangedCallback(name: string, oldValue: string | null, newValue: string | null): void;
    /** @internal */
    disconnectedCallback(): void;
    private loadSource;
    private restore;
    private recompute;
    private changed;
    private syncSource;
    private sourceFileAction;
    private syncSourceFileButtons;
    private field;
    private report;
    private readonly onExportError;
    /** Changes the stroke or color of the selected construction object. */
    changeAppearance(stroke?: string, color?: string): void;
    /** Exports the current view as a standalone SVG, with resolved colors and no editing controls. */
    exportSvg(): string;
    private name;
    private pointName;
    private appendConstruction;
    private toolGroups;
    private readonly paletteViewports;
    private readonly constrainPalette;
    private toolButton;
    private actionButton;
    /** Selects a construction tool and resets its pending operands. */
    chooseTool(tool: Tool, focusCanvas?: boolean): void;
    /** Opens or closes the construction tool palette, as with F1. */
    toggleToolPalette(): void;
    /** Cancels a pending construction and returns to the Move tool. */
    cancelConstruction(): void;
    private shortcut;
    /** Shows or hides the construction source. */
    toggleSourceView(): void;
    /** Updates visibility in place so editor text, selection and drawing survive switching. */
    private syncPanelViews;
    /** Opens or closes the enlarged construction. */
    toggleZoom(): void;
    private restoreBoard;
    protected render(): void;
    private performControlAction;
    private syncButtonControls;
    private updateParameters;
    private updateTool;
    /** Changes an object identifier and updates the construction references. */
    renameObject(id: string, name: string): void;
    /** Opens the inline name editor for an existing construction object. */
    editObjectName(id: string, position?: GeometryPoint): void;
    /** Activates an object in the construction list using the current tool. */
    selectObject(id: string): void;
    private finishPolygon;
    private polygonClick;
    /** Applies the active construction tool at a world point, optionally using an existing object. */
    useTool(id: string | undefined, p: GeometryPoint): void;
    private canvasPoint;
    private world;
    private namePosition;
    private moveName;
    private movePoint;
    private fitView;
    private applyZoomSteps;
    private currentAnimation;
    private syncAnimationControls;
    private draw;
    /** Runs the animation start construction command, retaining selection and readonly guards. */
    firstStep(): void;
    /** Runs the animation previous construction command, retaining selection and readonly guards. */
    previousStep(): void;
    /** Runs the animation next construction command, retaining selection and readonly guards. */
    nextStep(): void;
    /** Runs the animation end construction command, retaining selection and readonly guards. */
    lastStep(): void;
    /** Runs the source toolbar construction command, retaining selection and readonly guards. */
    toggleEditorToolbar(): void;
    /** Runs the source reset construction command, retaining selection and readonly guards. */
    resetSource(): void;
    /** Runs the apply construction command, retaining selection and readonly guards. */
    applySource(): void;
    /** Runs the objects panel construction command, retaining selection and readonly guards. */
    toggleObjects(): void;
    /** Runs the in construction command, retaining selection and readonly guards. */
    zoomIn(): void;
    /** Runs the out construction command, retaining selection and readonly guards. */
    zoomOut(): void;
    /** Runs the grid construction command, retaining selection and readonly guards. */
    toggleGrid(): void;
    /** Runs the source files construction command, retaining selection and readonly guards. */
    openFiles(): void;
    /** Runs the clear construction command, retaining selection and readonly guards. */
    clear(): void;
    /** Selects an animation and returns it to its initial step. */
    selectAnimation(id: string): void;
    /** Runs the finish polygon construction command, retaining selection and readonly guards. */
    finishPolygonAction(): void;
    /** Runs the hide name construction command, retaining selection and readonly guards. */
    toggleObjectLabel(): void;
    /** Runs the move name construction command, retaining selection and readonly guards. */
    moveObjectLabel(): void;
    /** Runs the delete construction command, retaining selection and readonly guards. */
    deleteSelected(): void;
    /** Runs the fit construction command, retaining selection and readonly guards. */
    fit(): void;
    /** Opens a file chooser and loads the selected source. Requires a user gesture in browsers that restrict file dialogs. */
    loadFile(): Promise<void>;
    /** Saves the current source to its file, asking for a destination when needed. */
    save(): Promise<void>;
    /** Asks for a destination and saves the current source. Requires a user gesture in browsers that restrict file dialogs. */
    saveAs(): Promise<void>;
}
