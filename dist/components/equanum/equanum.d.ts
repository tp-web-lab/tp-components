/**
 * @module components/equanum
 * @summary Associates an equation with its number and reference previews.
 */
/**
 * @tp-dependency tp-base
 * @summary Shared base class for tp-* components.
 */
import { TpRenderable } from "../base/base.js";
/**
 * The custom `<tp-equanum>` element associates an equation with its number and reference previews.
 *
 * @summary Associates an equation with its number and reference previews.
 * @tagname tp-equanum
 * @accessibility Renders the equation label as text in the document reading order.
 * @accessibilityresponsibility Provide an accessible representation of the equation and use its number consistently in references.
 * @attr {string} ref = "" - Equation identifier within the current reference scope.
 * @attr {string} label = "" - Descriptive name shown after the number in local and global equation lists.
 * @attr {string} number = "" - Explicit equation number, displayed in parentheses.
 * @attr {string} target = "" - Optional ID selector of an existing numbered equation; no extra number is displayed.
 * @see tp-ref - Displays an equation preview for an equals-prefixed reference.
 * @see tp-math - Renders the mathematical expression.
 * @example
 * <div data-tp-reference-scope="">
 *   <tp-equanum ref="energy" label="Mass–energy equivalence" number="2.1">
 *     <tp-math displaystyle value="E = mc^2"></tp-math>
 *   </tp-equanum>
 *   <p>See equation <tp-ref href="=energy"></tp-ref>.</p>
 * </div>
 */
export declare class TpEquanum extends TpRenderable {
    private output;
    static get observedAttributes(): string[];
    get ref(): string;
    set ref(value: string);
    get label(): string;
    set label(value: string);
    get number(): string;
    set number(value: string);
    get target(): string;
    set target(value: string);
    protected connectedCallback(): void;
    protected attributeChangedCallback(): void;
    protected render(): void;
}
declare global {
    interface HTMLElementTagNameMap {
        "tp-equanum": TpEquanum;
    }
}
