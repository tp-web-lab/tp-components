/** @module utilities/embedded-runtime */

/** Read an embedded JavaScript library for a child execution document. */
export function embeddedRuntime(
	name: "sql" | "mocha" | "chai",
): string | undefined {
	if (typeof document === "undefined") return;
	const value = document.head.querySelector(
		`script[type="application/octet-stream"][data-tp-runtime="${name}"]`,
	)?.textContent;
	return value && /^data:text\/javascript;base64,[A-Za-z0-9+/]+=*$/.test(value)
		? value
		: undefined;
}
