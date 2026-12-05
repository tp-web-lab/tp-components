/**
 * @module utilities/components/initial-layout
 * @summary Reading layout settings for initial component attributes.
 */

/** Reads a unitless CSS setting for a child attribute that requires an integer. */
export function initialIntegerAttribute(
	host: HTMLElement,
	property: string,
	fallback: number,
	minimum = 1,
): string {
	const raw = getComputedStyle(host).getPropertyValue(property).trim();
	const value = Number(raw);
	return String(
		raw && Number.isSafeInteger(value) && value >= minimum ? value : fallback,
	);
}
