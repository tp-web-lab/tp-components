/**
 * @module components/component-doc
 * @summary Standalone documentation for a TP component.
 */
import { type TpComponentStyle, TpRenderable } from "../base/base.js";
import "../icon/icon.js";
import "../tabs/tabs.js";
/**
 * The custom `<tp-component-doc>` element displays the reference for a component or one selected section.
 *
 * @tagname tp-component-doc
 * @accessibility Groups reference tables in keyboard-navigable tabs and announces manifest errors as alerts.
 * @summary Displays the reference for a component or one selected section.
 * @attr {string} tag = "" - Documented component.
 * @attr {string} api-src = "" - Override the component manifest URL.
 * @attr {string} initial-tab = "interactions" - Initially selected tab in the full reference (interactions, attributes, initial-content, methods, events or cssproperties).
 * @attr {string} section = "" - Optional description, examples, interactions, attributes, initial-content, methods, events or cssproperties section.
 * @example
 * <tp-component-doc tag="tp-button"></tp-component-doc>
 */
export declare class TpComponentDoc extends TpRenderable {
    protected static readonly componentStyle: TpComponentStyle;
    private api;
    private revision;
    private get componentTag();
    static get observedAttributes(): string[];
    get tag(): string;
    set tag(value: string);
    get apiSrc(): string;
    set apiSrc(value: string);
    get section(): string;
    set section(value: string);
    protected connectedCallback(): void;
    protected attributeChangedCallback(name: string): void;
    protected disconnectedCallback(): void;
    private load;
    protected render(): void;
    private syncButtonInteractions;
}
declare global {
    interface HTMLElementTagNameMap {
        "tp-component-doc": TpComponentDoc;
    }
}
