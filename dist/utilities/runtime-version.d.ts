/** @module utilities/runtime-version */
/** Propagate only the Pages deployment key to local modules resolved at runtime. */
export declare function runtimeModuleUrl(path: string, root: URL, owner: URL): string;
