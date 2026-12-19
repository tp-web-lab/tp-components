/**
 * @module utilities/components/initial-layout
 * @summary Reading layout settings for initial component attributes.
 */
/** Reads a unitless CSS setting for a child attribute that requires an integer. */
export declare function initialIntegerAttribute(host: HTMLElement, property: string, fallback: number, minimum?: number): string;
