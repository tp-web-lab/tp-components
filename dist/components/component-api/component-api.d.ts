/**
 * @module components/component-api
 * @summary Standalone TypeDoc API panel.
 */
import { type TpComponentStyle, TpRenderable } from "../base/base.js";
/**
 * The custom `<tp-component-api>` element displays the generated TypeDoc page for a component.
 *
 * @tagname tp-component-api
 * @accessibility Labels the embedded frame with the class name and marks the panel busy while resolving the API page.
 * @summary Displays the generated TypeDoc page for a component.
 * @attr {string} tag = "" - Component tag.
 * @attr {string} api-src = "" - Override the component manifest URL.
 * @example
 * <tp-component-api tag="tp-button"></tp-component-api>
 */
export declare class TpComponentApi extends TpRenderable {
    protected static readonly componentStyle: TpComponentStyle;
    get tag(): string;
    set tag(value: string);
    get apiSrc(): string;
    set apiSrc(value: string);
    private request;
    static get observedAttributes(): string[];
    protected connectedCallback(): void;
    protected attributeChangedCallback(name: string): void;
    protected disconnectedCallback(): void;
    protected render(): void;
    private loadFullApi;
}
declare global {
    interface HTMLElementTagNameMap {
        "tp-component-api": TpComponentApi;
    }
}
