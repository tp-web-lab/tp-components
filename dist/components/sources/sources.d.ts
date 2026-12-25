/**
 * @module components/sources
 * @summary Source repository link button.
 */
import "../icon-button/icon-button.js";
import { type TpComponentStyle, TpRenderable } from "../base/base.js";
/**
 * The custom `<tp-sources>` element links to the project’s source repository.
 *
 * @summary Links to the project’s source repository.
 * @tagname tp-sources
 * @attr {string} url = "" - Source repository URL.
 * @example
 * <tp-box>
 *   <p>Open the source repository for this library.</p>
 *   <tp-sources url="https://github.com/tp-web-lab/tp-components"></tp-sources>
 * </tp-box>
 */
export declare class TpSources extends TpRenderable {
    protected static readonly componentStyle: TpComponentStyle;
    static get observedAttributes(): string[];
    get url(): string;
    set url(value: string);
    protected connectedCallback(): void;
    protected attributeChangedCallback(): void;
    protected render(): void;
    private handleButtonClick;
    /** Opens the configured repository in a new browser tab. */
    openRepository(): void;
}
declare global {
    interface HTMLElementTagNameMap {
        "tp-sources": TpSources;
    }
}
