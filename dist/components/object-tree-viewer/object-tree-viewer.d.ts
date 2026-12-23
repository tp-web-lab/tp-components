/**
 * @module components/object-tree-viewer
 * @summary Editable JSON with an interactive tree preview.
 */
/**
 * @tp-dependency tp-base
 * @summary Shared base class for tp-* components.
 */
/**
 * @tp-dependency tp-divider
 * @summary Visual separator for menus, dropdowns, toolbars, and layouts.
 */
/**
 * @tp-dependency tp-drawer
 * @summary Drawer overlay component.
 */
/**
 * @tp-dependency tp-fullscreen
 * @summary Fullscreen controller button.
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
 * @tp-dependency tp-object-tree
 * @summary Specialized tree for inspecting JavaScript values.
 */
/**
 * @tp-dependency tp-switcher
 * @summary Switches between horizontal and vertical layouts based on available space.
 */
/**
 * @tp-dependency tp-toolbar
 * @summary Sticky toolbar with start / center / end sections,
 */
/**
 * @credit tp-utilities https://www.npmjs.com/package/@tp/tp-utilities
 * @summary Shared parsers, games and rendering utilities.
 */
import { type MarkupViewerExample, TpMarkupViewer } from "../markup-viewer/markup-viewer.js";
import "../object-tree/object-tree.js";
/**
 * The custom `<tp-object-tree-viewer>` element displays editable JSON alongside an interactive tree.
 *
 * @summary Displays editable JSON alongside an interactive tree.
 * @tagname tp-object-tree-viewer
 * @accessibility The JSON editor and tree controls are keyboard accessible. Parse errors appear in a status region.
 * @accessibilityresponsibility Give examples meaningful names and provide context for the data.
 * @cssprop [--tp-object-tree-viewer-language-icon-size=1.5em] Size of the language icon in the viewer toolbar.
 * @cssprop [--tp-object-tree-viewer-language-help-width=min(34rem, 100vw)] Width of the JSON cheat sheet.
 * @cssprop [--tp-object-tree-viewer-panel-gap=0] Space between the two panels.
 * @cssprop [--tp-object-tree-viewer-panel-threshold=60rem] Width below which the panels stack.
 * @attr {boolean} readonly = false - Prevents source edits while keeping tree navigation available.
 * @attr {string} src = "" - Comma-separated URLs of JSON files.
 * @attr {string} value = "" - Initial JSON source.
 * @attr {boolean} show-code = false - Initially display the editor alongside the tree.
 * @attr {boolean} lite = false - Compact single-example viewer.
 * @attr {"default" | "lite" | "simple"} mode = "default" - Viewer presentation.
 * @keyboard {Shift+Enter} Run the current source.
 * @see tp-object-tree - Inspect JavaScript values without a source editor.
 * @example
 * <tp-object-tree-viewer show-code><script type="tp/json">{"name":"Ada","skills":["Math","Music"]}</script></tp-object-tree-viewer>
 */
export declare class TpObjectTreeViewer extends TpMarkupViewer<"render"> {
    protected readonly sourceLanguage = "json";
    protected readonly viewerClassName = "tp-object-tree-viewer";
    protected readonly outputModes: readonly [{
        readonly value: "render";
        readonly label: "Object tree";
    }];
    static get observedAttributes(): string[];
    get value(): string;
    set value(source: string);
    protected get initialValue(): string | null;
    protected configureControls(): void;
    /** Open the JSON syntax reference alongside the object tree. */
    showLanguageHelp(): void;
    protected readInlineSource(): MarkupViewerExample;
    protected createExternalContext(): undefined;
    protected resolveIncludes(source: string): Promise<string>;
    protected connectedCallback(): void;
    protected disconnectedCallback(): void;
    private readonly previewEdit;
    private readonly addTreeControls;
    /** Expands every branch of the current JSON tree. */
    expandAll(): void;
    /** Collapses every branch of the current JSON tree. */
    collapseAll(): void;
    protected renderOutput(source: string, _mode: "render", container: HTMLElement): Promise<void>;
}
declare global {
    interface HTMLElementTagNameMap {
        "tp-object-tree-viewer": TpObjectTreeViewer;
    }
}
