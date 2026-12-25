import type { TpFileTreeNode } from "../file-tree/file-tree.js";
export declare function readSongDirectory(url: URL, signal: AbortSignal): Promise<TpFileTreeNode[]>;
/** Resolve each file independently, preserving its full path as the selection key. */
export declare function songUrls(nodes: TpFileTreeNode[], url: URL): Map<string, string>;
