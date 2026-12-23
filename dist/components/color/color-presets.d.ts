/**
 * @module components/color/color-presets
 */
import { TP_COLOR_PRESETS } from "@tp/tp-utilities/theme";
export { TP_COLOR_PRESETS };
/** Name of a built-in TP palette preset. */
export type TpColorPreset = (typeof TP_COLOR_PRESETS)[number];
/**
 * Maps each preset to the swatch color used by the UI.
 *
 * @summary Associates presets with preview colors.
 * @internal
 */
export declare const TP_COLOR_SWATCH: Record<TpColorPreset, string>;
