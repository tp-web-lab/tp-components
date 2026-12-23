/** @module components/diff-code-editor */
/**
 * @tp-dependency tp-base
 * @summary Shared base class for tp-* components.
 */
/**
 * @tp-dependency tp-code-editor
 * @summary CodeMirror-based code editor component.
 */
/**
 * @tp-dependency tp-color
 * @summary Brand color preset controller scoped to the containing element.
 */
/**
 * @tp-dependency tp-divider
 * @summary Visual separator for menus, dropdowns, toolbars, and layouts.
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
 * @tp-dependency tp-theme
 * @summary Parent-scoped light/dark/auto theme controller with embedded UI.
 */
/**
 * @tp-dependency tp-toolbar
 * @summary Sticky toolbar with start / center / end sections,
 */
/**
 * @credit CodeMirror https://codemirror.net/
 * @summary Code editing and language support.
 */
/**
 * @credit Lezer https://lezer.codemirror.net/
 * @summary Syntax tree highlighting.
 */
/**
 * @credit tp-utilities https://www.npmjs.com/package/@tp/tp-utilities
 * @summary Shared parsers, games and rendering utilities.
 */
import "../toolbar/toolbar.js";
import { type TpComponentStyle, TpRenderable } from "../base/base.js";
import "../icon-button/icon-button.js";
import "../icon/icon.js";
import "../divider/divider.js";
import "../color/color.js";
import "../theme/theme.js";
import "../fullscreen/fullscreen.js";
export type TpDiffSide = "left" | "right";
/**
 * The custom `<tp-diff-code-editor>` element compares and edits two source documents side by side.
 *
 * @summary Compares and edits two source documents side by side.
 * @tagname tp-diff-code-editor
 * @accessibility Labels the left and right source editors separately and exposes comparison feedback through a status region.
 * @accessibilityresponsibility Identify the revisions being compared and summarize important changes in text.
 * @cssprop [--tp-diff-code-editor-title-icon-size=1.5em] Size of the diff editor title icon.
 * @cssprop --tp-diff-code-editor-panel-height Minimum height of the comparison panel before it is measured.
 * @cssprop --tp-diff-code-editor-max-height Maximum height of the scrollable comparison view.
 * @attr {string} src-left = "" - URL of the left source file.
 * @attr {string} src-right = "" - URL of the right source file.
 * @attr {string} value-left = "" - Left source text, used when src-left is absent.
 * @attr {string} value-right = "" - Right source text, used when src-right is absent.
 * @attr {string} language = "" - Language for both documents; otherwise inferred independently from filenames or script types.
 * @attr {string} filename-left = "" - Displayed and suggested save filename for the left document.
 * @attr {string} filename-right = "" - Displayed and suggested save filename for the right document.
 * @attr {boolean} readonly = false - Prevents editing and applying differences; saving remains available.
 * @attr {boolean} wrap = false - Wraps long lines in both editors.
 * @event tp-diff-code-editor-load Emitted after both sources have loaded.
 * @eventdetail tp-diff-code-editor-load { left: string; right: string }
 * @event tp-diff-code-editor-change Emitted when a document changes.
 * @eventdetail tp-diff-code-editor-change { side: "left" | "right"; value: string }
 * @event tp-diff-code-editor-error Emitted when loading or saving fails.
 * @eventdetail tp-diff-code-editor-error { message: string }
 * @see tp-code-editor - Edits a single source document.
 * @example
 * <tp-diff-code-editor>
 *   <dl>
 *     <dt>left</dt>
 *     <dd><script type="tp/javascript" filename="before.js">
 * const message = "Hello";
 * const count = 3;
 * const prefix = "Greeting:";
 * console.log(prefix, message, count);
 * console.log("Done");
 *     </script></dd>
 *     <dt>right</dt>
 *     <dd><script type="tp/javascript" filename="after.js">
 * const message = "Hello world";
 * const count = 3;
 * const prefix = "Greeting:";
 * console.log(prefix, message);
 * console.log("Done");
 *     </script></dd>
 *   </dl>
 * </tp-diff-code-editor>
 */
export declare class TpDiffCodeEditor extends TpRenderable {
    protected static readonly componentStyle: TpComponentStyle;
    private merge;
    private root;
    private status;
    private message;
    private editors;
    private observer;
    private panelObserver;
    private panelFrame;
    private abort;
    private revision;
    private queued;
    private selected;
    private activeSide;
    private originals;
    private sources;
    private initialized;
    private controls;
    static get observedAttributes(): string[];
    get readonly(): boolean;
    set readonly(value: boolean);
    get wrap(): boolean;
    set wrap(value: boolean);
    /** Number of currently differing blocks. */
    get differenceCount(): number;
    protected connectedCallback(): void;
    protected disconnectedCallback(): void;
    protected attributeChangedCallback(name: string): void;
    private scheduleRefresh;
    private read;
    /** Reload both declared sources and establish new reset originals. Errors are reported visibly and by event. */
    refresh(): Promise<void>;
    protected render(): Promise<void>;
    private view;
    /** Return the current source, including unsaved edits. */
    getValue(side: TpDiffSide): string;
    /** Replace one document without changing its reset original. */
    setValue(side: TpDiffSide, value: string): void;
    /** Restore the source loaded by the last refresh, on one side or both. */
    reset(side?: TpDiffSide): void;
    /** Select and reveal the next differing block, wrapping at the end. */
    nextDifference(): void;
    /** Select and reveal the previous differing block, wrapping at the beginning. */
    previousDifference(): void;
    private selectDifference;
    /** Copy the selected differing block from the specified side to the other document. */
    copyDifference(from: TpDiffSide): void;
    /** Save one document with a user-selected filename. */
    save(side: TpDiffSide): Promise<void>;
    private report;
    private extensions;
    private mount;
    private alignPanels;
    private updateStatus;
    private ensureUI;
}
declare global {
    interface HTMLElementTagNameMap {
        "tp-diff-code-editor": TpDiffCodeEditor;
    }
}
