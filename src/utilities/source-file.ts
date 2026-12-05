/**
 * @module utilities/files/source-file
 * @summary Fetching of component resources relative to their source document.
 */

import { resolveComponentSourceUrl } from "./source-url.js";

/** Load a declarative resource relative to its owning document. Keep the response
 * available to readers of text, JSON and binary formats. */
export function fetchSourceFile(
	source: string | URL,
	init?: RequestInit,
	host?: Element,
): Promise<Response> {
	const url = host
		? resolveComponentSourceUrl(host, source.toString()).href
		: source;
	return globalThis.fetch(url, { cache: "no-store", ...init });
}
