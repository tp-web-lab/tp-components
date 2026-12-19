/** @module components/formula-picker */
import { type TpComponentStyle, TpRenderable } from "../base/base.js";
export declare const spreadsheetFormulaNames: string[];
export declare function spreadsheetFormulaSignature(name: string): string;
/**
 * The custom `<tp-formula-picker>` element browses and selects spreadsheet functions.
 *
 * @summary Browses and selects spreadsheet functions.
 * @tagname tp-formula-picker
 *  @event tp-formula-picker-select Emitted when a spreadsheet function is selected. formula contains the leading = and argument placeholders; selectionStart and selectionEnd are zero-based string offsets delimiting the arguments to select.
 * @eventdetail tp-formula-picker-select { name: string; formula: string; selectionStart: number; selectionEnd: number }
 * @example
 * <tp-formula-picker></tp-formula-picker>
 */
export declare class TpFormulaPicker extends TpRenderable {
    protected static readonly componentStyle: TpComponentStyle;
    protected connectedCallback(): void;
    protected render(): void;
}
declare global {
    interface HTMLElementTagNameMap {
        "tp-formula-picker": TpFormulaPicker;
    }
}
