/** @module components/calculator */
/**
 * @tp-dependency tp-base
 * @summary Shared base class for tp-* components.
 */
/**
 * @tp-dependency tp-button
 * @summary Button component that supports native button and link rendering.
 */
/**
 * @tp-dependency tp-icon-button
 * @summary Accessible icon button component.
 */
/**
 * @tp-dependency tp-textfield
 * @summary Single-line and automatically growing multiline text field.
 */
import { type TpComponentStyle, TpRenderable } from "../base/base.js";
import "../button/button.js";
import "../icon-button/icon-button.js";
import "../textfield/textfield.js";
/**
 * The custom `<tp-calculator>` element provides a scientific calculator with an editable expression and degree/radian modes.
 *
 * @summary Provides a scientific calculator with an editable expression and degree/radian modes.
 * @tagname tp-calculator
 * @attr {"horizontal" | "vertical"} orientation = "horizontal" - Arrangement of the scientific and numeric keypads.
 * @event tp-calculator-result Emitted after a successful calculation.
 * @eventdetail tp-calculator-result { expression: string; result: number }
 * @keyboard {Enter / =} Evaluates the expression while its field is focused.
 * @keyboard {Escape} Clears the expression while its field is focused.
 *  @accessibility Provides a labelled expression field and labelled keypad buttons; Enter or = evaluates and Escape clears while the field is focused.
 * @accessibility Reports results and calculation errors through a status region and marks an invalid expression with aria-invalid.
 * @accessibilityresponsibility Give the calculation a clear context and explain units and angle mode when they affect the expected answer.
 * @example
 * <tp-calculator></tp-calculator>
 */
export declare class TpCalculator extends TpRenderable {
    protected static readonly componentStyle: TpComponentStyle;
    private toggleOrientationAction;
    private field;
    private status;
    private degreeButton;
    private orientationButton;
    private degrees;
    private inverse;
    private inverseButton;
    private start;
    private end;
    private evaluated;
    static get observedAttributes(): string[];
    /** Keypad arrangement. @attr orientation */
    get orientation(): "horizontal" | "vertical";
    set orientation(value: "horizontal" | "vertical");
    protected attributeChangedCallback(): void;
    private syncOrientation;
    protected connectedCallback(): void;
    protected render(): void;
    private rememberSelection;
    private clearStatus;
    private write;
    /** Inserts a digit, operator or constant at the current selection. */
    insert(text: string): void;
    private wrap;
    /** Deletes the selection or the preceding character. */
    backspace(): void;
    /** Clears the expression and its result. */
    clear(): void;
    /** Evaluates the current expression and displays its result or error. */
    equals(): void;
    /** Switches between horizontal and vertical keypad layouts. */
    toggleOrientation(): Promise<void>;
    /** Switches between degrees and radians. */
    toggleAngleUnit(): void;
    /** Negates the selection or expression. */
    negate(): void;
    /** Inserts a random value between zero and one. */
    insertRandom(): void;
    /** Toggles inverse mode for the next trigonometric or hyperbolic function. */
    toggleInverse(): void;
    private syncInverse;
    /** Applies a scientific function; Inv selects the next inverse trigonometric or hyperbolic function once. */
    applyFunction(name: "ceil" | "floor" | "round" | "ln" | "log" | "sin" | "cos" | "tan" | "asin" | "acos" | "atan" | "sinh" | "cosh" | "tanh" | "asinh" | "acosh" | "atanh" | "sqrt" | "exp"): void;
}
declare global {
    interface HTMLElementTagNameMap {
        "tp-calculator": TpCalculator;
    }
}
