/**
 * @module components/component-editor
 * @summary Configure an example using its component manifest and an isolated live preview.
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
 * @tp-dependency tp-checkbox-list
 * @summary Transforms a list into a group of checkboxes.
 */
/**
 * @tp-dependency tp-cluster
 * @summary Flexible cluster layout component.
 */
/**
 * @tp-dependency tp-code-editor
 * @summary CodeMirror-based code editor component.
 */
/**
 * @tp-dependency tp-datefield
 * @summary Native date field with labels, constraints, picker access, and clearing.
 */
/**
 * @tp-dependency tp-html-viewer
 * @summary Interactive HTML viewer with editable source, live rendering, and DOM inspection.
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
 * @tp-dependency tp-numberfield
 * @summary Numeric field with an optional native range slider.
 */
/**
 * @tp-dependency tp-radio-list
 * @summary Transforms a list into a group of radio buttons.
 */
/**
 * @tp-dependency tp-tabs
 * @summary Accessible tabs component with keyboard and reorder support.
 */
/**
 * @tp-dependency tp-textfield
 * @summary Single-line and automatically growing multiline text field.
 */
/**
 * @tp-dependency tp-timefield
 * @summary Native time field with labels, constraints, picker access, and clearing.
 */
/**
 * @credit tp-latex https://www.npmjs.com/package/@tp/tp-latex
 * @summary LaTeX.js conversion and patched TikZJax assets.
 */
/**
 * @credit tp-utilities https://www.npmjs.com/package/@tp/tp-utilities
 * @summary Shared parsers, games and rendering utilities.
 */
import { type MarkupLanguage } from "../../utilities/markup-conversion.js";
import { type TpComponentStyle, TpRenderable } from "../base/base.js";
import "../button/button.js";
import "../icon/icon.js";
import "../checkbox-list/checkbox-list.js";
import "../radio-list/radio-list.js";
import "../textfield/textfield.js";
import "../numberfield/numberfield.js";
import "../datefield/datefield.js";
import "../timefield/timefield.js";
import "../cluster/cluster.js";
import "../tabs/tabs.js";
import "../html-viewer/html-viewer.js";
import "../icon-button/icon-button.js";
import "../code-editor/code-editor.js";
/**
 * The custom `<tp-component-editor>` element lets authors configure a component and preview their changes.
 *
 * @tagname tp-component-editor
 * @accessibility Labels the demo region and provides keyboard controls for resetting the example, reloading the preview and displaying its source.
 * @summary Lets authors configure a component and preview their changes.
 * @attr {string} tag = "" - Component tag, inferred from the example when omitted.
 * @attr {string} src = "" - External HTML example.
 * @attr {string} api-src = "" - Override the component manifest URL.
 * @attr {boolean} demo = false - Synchronize runtime changes from the interactive preview.
 * @event tp-component-editor-ready Emitted when the controls and preview are available.
 * @example
 * <tp-component-editor tag="tp-button"></tp-component-editor>
 */
export declare class TpComponentEditor extends TpRenderable {
    protected static readonly componentStyle: TpComponentStyle;
    private toggleSourceAction;
    private inlineSource;
    private source;
    private contentOverride;
    private contentDraft?;
    private lastSource?;
    private contentSwitch;
    private baseUrl;
    private componentTag;
    private editable;
    private api;
    private values;
    private cleared;
    private revision;
    private request;
    private previewTimer;
    private previewObserver;
    private preview;
    private pendingPreviewValues;
    static get observedAttributes(): string[];
    get tag(): string;
    set tag(value: string);
    get src(): string;
    set src(value: string);
    get apiSrc(): string;
    set apiSrc(value: string);
    protected connectedCallback(): void;
    protected attributeChangedCallback(name: string): void;
    protected disconnectedCallback(): void;
    private get attributesApi();
    private load;
    private choices;
    protected render(): void;
    private renderCustomAttributes;
    private apply;
    private syncControls;
    /** Selects a markup language for tp-code-editor, converting the current component content. */
    setContentLanguage(language: string): Promise<void>;
    private contentError;
    /** Converts any pending markup edit to HTML before reading getConfiguredHTML(). Returns false for failed or superseded edits. */
    flushContent(): Promise<boolean>;
    private convertContent;
    private sourceFor;
    /** Selects tp-textfield (default), tp-code-editor or tp-prose-editor for the component's inner HTML. */
    setContentEditor(mode: string, language?: MarkupLanguage): Promise<void>;
    private contentHTML;
    /** Restores documented attribute defaults and restarts the preview. */
    resetDefaults(): void;
    /** Returns the configured component without preview wrappers or runtime DOM. */
    getConfiguredHTML(): string;
    /** Serialize author content with current public attributes, excluding generated DOM. */
    private configuredDocument;
    private syncSource;
    /** Rebuilds the independent demo from the current attribute controls and source. */
    renderPreview(): void;
    /** Shows or hides the current demo markup source. */
    toggleSource(): Promise<void>;
}
declare global {
    interface HTMLElementTagNameMap {
        "tp-component-editor": TpComponentEditor;
    }
}
