/**
 * @module utilities/documents/restore-element-scroll
 * @summary Restoration of element scroll positions at fractional zoom levels.
 */
/** Restore an observed position without accumulating fractional-zoom rounding. */
export declare function restoreElementScroll(element: Element, left: number, top: number): void;
