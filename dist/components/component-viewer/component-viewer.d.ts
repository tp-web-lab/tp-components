/**
 * @module components/component-viewer
 * @summary API tables and interactive attribute controls for a component preview.
 */
/**
 * @tp-dependency tp-base
 * @summary Shared base class for tp-* components.
 */
/**
 * @tp-dependency tp-component-api
 * @summary Standalone TypeDoc API panel.
 */
/**
 * @tp-dependency tp-component-doc
 * @summary Standalone documentation for a TP component.
 */
/**
 * @tp-dependency tp-component-editor
 * @summary Configure an example using its component manifest and an isolated live preview.
 */
/**
 * @tp-dependency tp-icon
 * @summary SVG icon component with inline, URL, and registry sources.
 */
/**
 * @tp-dependency tp-radio-list
 * @summary Transforms a list into a group of radio buttons.
 */
import { type TpComponentStyle, TpRenderable } from "../base/base.js";
import "../icon/icon.js";
import "../radio-list/radio-list.js";
import "../component-editor/component-editor.js";
import "../component-doc/component-doc.js";
import "../component-api/component-api.js";
/**
 * The custom `<tp-component-viewer>` element documents a component and lets readers try its attributes on a live example.
 *
 * @tagname tp-component-viewer
 * @accessibility Provides a labelled radio group to select a panel and hides inactive panels from assistive technology.
 * @cssprop [--tp-component-viewer-content-rows=2] Initial number of rows in the HTML content editor.
 * @cssprop [--tp-component-viewer-help-icon-size=2em] Size of an action icon in the help table.
 * @cssprop [--tp-component-viewer-icon-size=1.25em] Size of the component and source-format icons.
 * @summary Documents a component and lets readers try its attributes on a live example.
 * @attr {boolean} readonly = false - Prevents changes to the demo configuration while keeping the preview interactive.
 * @attr {string} tag = "" - Component tag; inferred from supplied HTML when omitted.
 * @attr {string} src = "" - HTML example file, resolved relative to the author document.
 * @attr {boolean} editor = false - Shows only the Demo controls and preview for authoring.
 * @event tp-component-viewer-ready Emitted when the component settings can be edited.
 * @attr {string} api-src = "" - Optional component API manifest URL.
 * @example
 * <tp-component-viewer tag="tp-button"></tp-component-viewer>
 */
export declare class TpComponentViewer extends TpRenderable {
    protected static readonly componentStyle: TpComponentStyle;
    private inlineSource;
    private activePanel;
    static get observedAttributes(): string[];
    /** Show the demo without its editing controls. */
    get readonly(): boolean;
    set readonly(value: boolean);
    get tag(): string;
    set tag(value: string);
    get src(): string;
    set src(value: string);
    get apiSrc(): string;
    set apiSrc(value: string);
    protected connectedCallback(): void;
    protected attributeChangedCallback(name: string): void;
    private get editor();
    protected render(): void;
    /** Displays the documentation, live demo or developer API panel. */
    selectPanel(panel: "Doc" | "Demo" | "API"): void;
    private updatePanel;
    /** Restores the demo defaults. */
    resetDefaults(): void;
    /** Returns configured markup without the preview controls. */
    getConfiguredHTML(): string;
    /** Reloads the live demo. */
    renderPreview(): void;
    /** Toggles the markup source. */
    toggleSource(): Promise<void>;
}
declare global {
    interface HTMLElementTagNameMap {
        "tp-component-viewer": TpComponentViewer;
    }
}
