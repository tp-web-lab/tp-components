/**
 * @module components/index
 * @summary Defines an alphabetical index entry with optional descriptive content and links to its occurrences.
 */
/**
 * @tp-dependency tp-base
 * @summary Shared base class for tp-* components.
 */
import { TpBase, type TpComponentStyle } from "../base/base.js";
/**
 * The custom `<tp-index>` element defines an alphabetical index entry with optional descriptive content and links to its occurrences.
 *
 * @summary Defines an alphabetical index entry with optional descriptive content and links to its occurrences.
 * @tagname tp-index
 * @attr {string} ref = "" - Entry identifier within its index and reference scope.
 * @attr {string} title = "" - Displayed term; defaults to ref.
 * @attr {string} sort-key = "" - Alphabetical sorting key; defaults to ref.
 * @attr {string} parent = "" - Parent entry identifier in the same index.
 * @attr {string} index = "default" - Index name shared with tp-ref and tp-listof.
 * @attr {string} see = "" - Entry identifier or JSON array of identifiers or {ref,label} objects for see cross-references.
 * @attr {string} see-also = "" - Entry identifier or JSON array of identifiers or {ref,label} objects for see also cross-references.
 * @see tp-ref - Marks visible or silent occurrences of this entry.
 * @see tp-listof - Builds the alphabetical index with links to occurrences.
 * @accessibility Stores a hidden definition; visible references and generated lists expose the entry and its occurrences.
 * @example
 * <div data-tp-reference-scope="">
 *   <p>A <tp-ref href="!matrix">matrix</tp-ref> represents a linear map.</p>
 *   <p>A square matrix<tp-ref href="!square" silent></tp-ref> has equal dimensions.</p>
 *   <tp-index ref="matrix" title="Matrix"><p>A rectangular array of numbers.</p></tp-index>
 *   <tp-index ref="square" title="Square matrix" parent="matrix"></tp-index>
 *   <tp-listof selector="tp-index" title="Subject index"></tp-listof>
 * </div>
 */
export declare class TpIndex extends TpBase {
    protected static readonly componentStyle: TpComponentStyle;
    get ref(): string;
    set ref(value: string);
    get sortKey(): string;
    set sortKey(value: string);
    get parent(): string;
    set parent(value: string);
    get index(): string;
    set index(value: string);
}
declare global {
    interface HTMLElementTagNameMap {
        "tp-index": TpIndex;
    }
}
