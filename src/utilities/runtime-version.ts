/** @module utilities/runtime-version */

/** Propagate only the Pages deployment key to local modules resolved at runtime. */
export function runtimeModuleUrl(path: string, root: URL, owner: URL): string {
	const url = new URL(path, root);
	const version = owner.searchParams.get("tpv");
	if (version && url.origin === owner.origin && /\.m?js$/.test(url.pathname)) {
		url.searchParams.set("tpv", version);
	}
	return url.href;
}
