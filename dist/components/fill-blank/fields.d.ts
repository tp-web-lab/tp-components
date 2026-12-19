/**
 * @module components/fill-blank/fields
 */
import type { TpBlank } from "../blank/blank.js";
import type { TpMathfield } from "../mathfield/mathfield.js";
/** Supported stored-answer controls; tp-textfield contributes its native input or textarea. */
export type BlankField = HTMLTextAreaElement | HTMLInputElement | HTMLSelectElement | TpBlank | TpMathfield;
/** Lists controls in author order, without counting content inside rich blanks. */
export declare function getBlankFields(root: ParentNode): BlankField[];
