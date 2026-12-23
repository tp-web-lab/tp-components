/**
 * @module components/xy-plot/xy-plot-settings
 */
import "../toolbar/toolbar.js";
import "../code-editor/code-editor.js";
import "../radio-list/radio-list.js";
import "../textfield/textfield.js";
import "../button/button.js";
import "../callout/callout.js";
import "../cluster/cluster.js";
import "../stack/stack.js";
import "../icon-button/icon-button.js";
import "../dropdown/dropdown.js";
/** Lazily loaded, instance-local editor for a declarative graph. */
export declare class XYPlotSettings {
    private readonly initialSource;
    private readonly apply;
    private readonly getLabel;
    /** Stack element containing the plot settings controls. */
    readonly element: HTMLElement;
    /** Container for the settings interface. */
    readonly container: HTMLDivElement;
    private readonly controls;
    private readonly generated;
    private readonly status;
    private currentSource;
    private sharedSyntax;
    private curveSyntax;
    private assignmentSyntax;
    private saveTarget;
    private fileBusy;
    private readonly fileRequest;
    private updating;
    private timer;
    private readonly sampleLimit;
    /** Connects the settings editor to its initial source and apply callback. */
    constructor(initialSource: string, apply: (source: string) => void, getLabel?: () => string);
    private field;
    private radio;
    /** Populates the plot settings from source and clears pending edits. */
    initialize(source: string): void;
    private setFields;
    private updateCurveLabel;
    private syncKind;
    private update;
    private validate;
    private applyDefinition;
    /** Loads a validated definition or saves the draft, retaining its current file destination. */
    fileAction(action: "load" | "save" | "save-as"): Promise<void>;
    private report;
    /** Cancels pending file requests and scheduled updates. */
    destroy(): void;
    /** Restores the initially loaded graph. */
    reset(): void;
    /** Restores the source draft from the displayed graph. */
    resetSource(): void;
    /** Applies the source draft and retains the preceding graph on failure. */
    applySource(): void;
    /** Toggles the definition editor's toolbar. */
    toggleEditorToolbar(): void;
    /** Opens or closes the definition files menu. */
    toggleFiles(): void;
}
