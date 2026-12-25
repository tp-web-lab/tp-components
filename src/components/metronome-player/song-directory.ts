import { fetchSourceFile } from "../../utilities/source-file.js";
import type { TpFileTreeNode } from "../file-tree/file-tree.js";

/** A static index contains unescaped paths relative to the song directory. */
function fromIndex(paths: unknown): TpFileTreeNode[] {
	if (!Array.isArray(paths))
		throw Error("Expected an array of song paths in index.json.");
	const roots: TpFileTreeNode[] = [];
	const nodes = new Map<string, TpFileTreeNode>();
	for (const entry of paths) {
		if (typeof entry !== "string")
			throw Error("Invalid song path in index.json.");
		const parts = entry.split("/");
		let siblings = roots;
		let path = "";
		for (const [i, name] of parts.entries()) {
			if (!validName(name))
				throw Error(`Invalid song path in index.json: ${entry}`);
			path += `/${name}`;
			const kind = i === parts.length - 1 ? "file" : "directory";
			let node = nodes.get(path);
			if (!node) {
				node = { kind, name, path, children: [] };
				nodes.set(path, node);
				siblings.push(node);
			}
			if (node.kind !== kind)
				throw Error(`Conflicting song paths in index.json: ${entry}`);
			siblings = node.children;
		}
	}
	return roots;
}

function validName(name: string) {
	return name && name !== "." && name !== ".." && !/[\\/]/.test(name);
}

/** Only follow direct children, ignoring parent links, sort links and other sites. */
async function listDirectory(
	url: URL,
	prefix: string,
	signal: AbortSignal,
): Promise<TpFileTreeNode[]> {
	const response = await fetchSourceFile(url.href, { signal });
	if (!response.ok)
		throw Error(
			`Cannot list ${url.pathname} (HTTP ${response.status}). Provide an index.json file.`,
		);
	const html = await response.text();
	const template = document.createElement("template");
	template.innerHTML = html;
	const nodes = new Map<string, TpFileTreeNode>();
	for (const link of template.content.querySelectorAll("a[href]")) {
		const href = link.getAttribute("href");
		if (!href || !URL.canParse(href, url)) continue;
		const target = new URL(href, url);
		if (
			target.origin !== url.origin ||
			target.search ||
			target.hash ||
			!target.pathname.startsWith(url.pathname)
		)
			continue;
		const directory = target.pathname.endsWith("/");
		const child = target.pathname.slice(url.pathname.length).replace(/\/$/, "");
		if (!child || child.includes("/")) continue;
		const name = decodeURIComponent(child);
		if (!validName(name) || nodes.has(name)) continue;
		const path = `${prefix}/${name}`;
		const children = directory
			? await listDirectory(
					new URL(`${encodeURIComponent(name)}/`, url),
					path,
					signal,
				)
			: [];
		nodes.set(name, {
			name,
			path,
			kind: directory ? "directory" : "file",
			children,
		});
	}
	if (
		!nodes.size &&
		!template.content.querySelector("a[href]") &&
		!/index of|directory listing/i.test(html)
	)
		throw Error(
			`No directory listing at ${url.pathname}. Provide an index.json file.`,
		);
	return [...nodes.values()];
}

export async function readSongDirectory(url: URL, signal: AbortSignal) {
	const response = await fetchSourceFile(new URL("index.json", url).href, {
		signal,
	});
	// Development servers may return the site's HTML fallback for a missing file.
	if (
		response.ok &&
		!response.headers.get("content-type")?.includes("text/html")
	)
		return fromIndex(await response.json());
	return listDirectory(url, "", signal);
}

/** Resolve each file independently, preserving its full path as the selection key. */
export function songUrls(nodes: TpFileTreeNode[], url: URL) {
	const songs = new Map<string, string>();
	const pending = [...nodes];
	for (const node of pending) {
		if (node.kind === "directory") pending.push(...node.children);
		else
			songs.set(
				node.path,
				new URL(
					node.path.slice(1).split("/").map(encodeURIComponent).join("/"),
					url,
				).href,
			);
	}
	return songs;
}
