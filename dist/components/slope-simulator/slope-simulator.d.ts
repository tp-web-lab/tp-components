/** @module components/slope-simulator */
/**
 * @tp-dependency tp-badge
 * @summary Badge component for compact status labels.
 */
/**
 * @tp-dependency tp-base
 * @summary Shared base class for tp-* components.
 */
/**
 * @tp-dependency tp-button
 * @summary Button component that supports native button and link rendering.
 */
/**
 * @tp-dependency tp-code-editor
 * @summary CodeMirror-based code editor component.
 */
/**
 * @tp-dependency tp-dropdown
 * @summary Dropdown menu component.
 */
/**
 * @tp-dependency tp-icon-button
 * @summary Accessible icon button component.
 */
/**
 * @tp-dependency tp-numberfield
 * @summary Numeric field with an optional native range slider.
 */
/**
 * @tp-dependency tp-radio-list
 * @summary Transforms a list into a group of radio buttons.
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
import "../dropdown/dropdown.js";
import { type TpSlopeProfiles } from "./profiles.js";
export type { TpSlopeProfile, TpSlopeProfiles } from "./profiles.js";
import { type TpComponentStyle, TpRenderable } from "../base/base.js";
import "../numberfield/numberfield.js";
import "../radio-list/radio-list.js";
import "../button/button.js";
import "../badge/badge.js";
import "../code-editor/code-editor.js";
import "../icon-button/icon-button.js";
import "../graph-geometry/geometry-actions.js";
/**
 * The custom `<tp-slope-simulator>` element shows how uphill and downhill gradients affect the effort needed to move a point.
 *
 * @summary Shows how uphill and downhill gradients affect the effort needed to move a point.
 * @tagname tp-slope-simulator
 * @attr {string} src = "" - JSON file containing cycling profiles; takes precedence over the inline script.
 * @attr {number} speed-base = 30 - Fictional flat-ground speed in km/h; a positive attribute overrides the optional JSON speed-base.
 * @event tp-slope-simulator-error Fired when a profile source fails validation or loading; detail contains message.
 * @keyboard ArrowLeft / ArrowRight Move the focused point with slope-dependent effort.
 * @keyboard Escape End the current drag.
 * @keyboard F1 Toggle the toolbar while editing profile JSON.
 *  @accessibility Represents each movable point as a labelled horizontal slider with current value and descriptive value text; Left and Right arrows provide a keyboard alternative to dragging.
 * @accessibility Hides decorative route SVGs, labels the profile editor and controls, exposes the grid toggle state with aria-pressed and reports source failures in an alert region.
 * @accessibilityresponsibility Provide clear profile labels and units, and a textual explanation of the route and effort relationship so the lesson does not depend only on the visual curve.
 * @example
 * <tp-slope-simulator></tp-slope-simulator>
 */
export declare class TpSlopeSimulator extends TpRenderable {
    protected render(): void;
    protected static readonly componentStyle: TpComponentStyle;
    private ui?;
    private source;
    private available;
    private originals;
    private drafts;
    private static nextFileId;
    private readonly fileId;
    private fileBusy;
    private fileRequest?;
    private saveTargets;
    private token;
    private abort?;
    private programmatic;
    static get observedAttributes(): string[];
    /** External JSON source. Empty src restores inline profiles or defaults. */
    get src(): string;
    set src(value: string);
    /** Effective fictional speed on flat ground, in km/h. */
    get speedBase(): number;
    set speedBase(value: number);
    attributeChangedCallback(name: string, old: string | null, value: string | null): void;
    /** Replace profiles atomically. Returns false and emits an error for invalid data. */
    setProfiles(data: TpSlopeProfiles | string): boolean;
    private defaults;
    private stopLoading;
    private watchSource;
    private reloadProfiles;
    private applyProfiles;
    private refreshChoices;
    private profileCode;
    private syncEditor;
    private editProfile;
    private profileFileAction;
    private syncFileButtons;
    private reportError;
    private moving;
    private idleTimers;
    private gridVisible;
    private slope;
    private profile;
    private positions;
    private directions;
    private drag?;
    protected connectedCallback(): void;
    protected disconnectedCallback(): void;
    private board;
    private terrain;
    private update;
    /** Grid coordinates use the original kilometres and absolute elevations. */
    private renderGrid;
    private stopSpeed;
    /** Moves a route point by signed effort, accounting for the local slope. */
    movePoint(track: number, effort: number): void;
    private key;
    private down;
    private move;
    private end;
    /** Ends point movement and releases any captured pointer. */
    endMovement(): void;
    /** Selects a cycling stage by zero-based index and restarts its point. */
    selectProfile(index: number): void;
    /** Shows or hides distance and elevation grid lines. */
    toggleGrid(): void;
    /** Restores the original profile in the editor. */
    resetSource(): void;
    /** Applies the profile currently edited. */
    applySource(): void;
    /** Shows or hides the profile editor toolbar. */
    toggleEditorToolbar(): void;
    /** Opens or closes the profile file menu. */
    openFiles(): void;
    /** Restarts the selected cyclist from its initial position. */
    restart(track: 0 | 1): void;
    /** Opens a file chooser and loads the selected source. Requires a user gesture in browsers that restrict file dialogs. */
    loadFile(): Promise<void>;
    /** Saves the current source to its file, asking for a destination when needed. */
    save(): Promise<void>;
    /** Asks for a destination and saves the current source. Requires a user gesture in browsers that restrict file dialogs. */
    saveAs(): Promise<void>;
}
declare global {
    interface HTMLElementTagNameMap {
        "tp-slope-simulator": TpSlopeSimulator;
    }
}
