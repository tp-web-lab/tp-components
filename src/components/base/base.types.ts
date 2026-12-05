/**
 * @module components/base/types
 * @summary Shared types for TP components.
 */

/**
 * Visual variants supported by status and action components.
 *
 * @summary Standard visual variant for a TP component.
 */
export type TpVariantType =
  | 'success'
  | 'danger'
  | 'warning'
  | 'info'
  | 'neutral'
  | 'brand';

/**
 * Size tokens shared by TP components.
 *
 * Values run from the smallest size to the largest.
 *
 * @summary Standard component size.
 */
export type TpSizeType =
  | 'xxs'
  | 'xs'
  | 's'
  | 'm'
  | 'l'
  | 'xl'
  | 'xxl';

/**
 * Checks whether a string is a supported visual variant.
 *
 * @summary Tests a visual variant token.
 * @param value String to validate.
 * @returns True if the value is a supported variant.
 */
export function isTpVariantType(value: string): value is TpVariantType {
  return (
    value === 'success' ||
    value === 'danger' ||
    value === 'warning' ||
    value === 'info' ||
    value === 'neutral' ||
    value === 'brand'
  );
}

/**
 * Checks whether a string is a supported size.
 *
 * @summary Tests a component size token.
 * @param value String to validate.
 * @returns True if the value is a supported size.
 */
export function isTpSizeType(value: string): value is TpSizeType {
  return (
    value === 'xxs' ||
    value === 'xs' ||
    value === 's' ||
    value === 'm' ||
    value === 'l' ||
    value === 'xl' ||
    value === 'xxl'
  );
}

/**
 * Text direction modes accepted by the direction control.
 *
 * - `ltr` reads from left to right.
 * - `rtl` reads from right to left.
 * - `auto` derives the direction from the document root's language or direction.
 *
 * @summary Text direction mode.
 */
export type TpDirType = 'ltr' | 'rtl' | 'auto';

/**
 * Checks whether a string is a supported direction mode.
 *
 * @summary Tests a direction token.
 * @param value String to validate.
 * @returns True if the value is a supported direction mode.
 */
export function isTpDirType(value: string): value is TpDirType {
  return value === 'ltr' || value === 'rtl' || value === 'auto';
}
