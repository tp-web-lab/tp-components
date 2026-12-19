/**
 * @module components/note
 * @summary Defines a hidden HTML note for reference tooltips and generated lists.
 */
/**
 * @tp-dependency tp-base
 * @summary Shared base class for tp-* components.
 */
import { TpBase, type TpComponentStyle } from "../base/base.js";
/**
 * The custom `<tp-note>` element defines a hidden HTML note for reference tooltips and generated lists.
 *
 * @summary Defines a hidden HTML note for reference tooltips and generated lists.
 * @tagname tp-note
 * @attr {string} ref = "" - Identifier used by references in this document.
 * @attr {number | null} number = null - Optional positive note number, preserved in references and local or global lists.
 *  @accessibility Stores note content in a hidden definition rather than adding an interactive control; tp-ref provides the citation and tp-listof can expose the content in a numbered list.
 * @accessibilityresponsibility Supply understandable note text and accessible embedded content. Provide a visible notes list for essential information that should remain available independently of reference tooltips.
 * @example
 * <div data-tp-reference-scope="">
 *   <p>Read more <tp-ref href="^example"></tp-ref>.</p>
 *   <tp-note ref="example" title="Example"><p>Additional information with <strong>HTML content</strong>.</p></tp-note>
 *   <tp-listof selector="tp-note"></tp-listof>
 * </div>
 */
export declare class TpNote extends TpBase {
    protected static readonly componentStyle: TpComponentStyle;
    get ref(): string;
    set ref(value: string);
}
declare global {
    interface HTMLElementTagNameMap {
        "tp-note": TpNote;
    }
}
