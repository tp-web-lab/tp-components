/**
 * @module components/prose-editor/standalone-modules
 * @summary Embed an ES module graph in a single HTML document.
 */
import { init, parse } from "es-module-lexer";
import { packModules } from "./standalone-pack.js";

/** Encode bytes without an argument-count limit or loss of non-ASCII text. */
export function dataUrl(type: string, value: string | Uint8Array): string {
	const bytes =
		typeof value === "string" ? new TextEncoder().encode(value) : value;
	let binary = "";
	for (let i = 0; i < bytes.length; i += 32768)
		binary += String.fromCharCode(...bytes.subarray(i, i + 32768));
	return `data:${type};base64,${btoa(binary)}`;
}

/** Give each file a stable import key before visiting its dependencies, including cycles. */
export async function embedModules(
	doc: Document,
	base: string,
	runtimeRoot: string,
	read: (url: string) => Promise<string>,
	usage?: { basemaps: Set<string>; markup: boolean },
) {
	await init;
	const queue = new Map<string, string>();
	const pending: string[] = [];
	const imports: Record<string, string> = {};
	const aliases = new Map<string, string>();
	for (const map of doc.querySelectorAll('script[type="importmap"]')) {
		const parsed = JSON.parse(map.textContent ?? "{}");
		if (parsed.scopes) throw new Error("Cannot embed scoped import maps.");
		for (const [key, value] of Object.entries(parsed.imports ?? {}))
			if (typeof value === "string")
				aliases.set(key, new URL(value, base).href);
		map.remove();
	}

	function id(url: string): string {
		const known = queue.get(url);
		if (known) return known;
		const key = `tp-offline/${queue.size}`;
		queue.set(url, key);
		pending.push(url);
		return key;
	}
	function resolve(name: string, from: string) {
		const exact = aliases.get(name);
		if (exact) return exact;
		const prefix = [...aliases.keys()]
			.filter((key) => key.endsWith("/") && name.startsWith(key))
			.sort((a, b) => b.length - a.length)[0];
		if (prefix)
			return new URL(name.slice(prefix.length), aliases.get(prefix)).href;
		if (!/^(?:[./]|[a-z][a-z0-9+.-]*:)/i.test(name))
			throw new Error(`Missing import map entry for ${name} in ${from}`);
		return new URL(name, from).href;
	}

	function rewrite(code: string, from: string): string {
		const [entries] = parse(code, from);
		const tp = from.startsWith(runtimeRoot);
		let result = "";
		let cursor = 0;
		for (const item of entries) {
			if (item.d === -2 && code.startsWith(".url", item.e)) {
				// Relative URLs cannot be resolved against a data URL.
				result += code.slice(cursor, item.s) + JSON.stringify(from);
				cursor = item.e + 4;
				continue;
			}
			if (!item.n || item.n.startsWith("data:") || item.n.startsWith("node:"))
				continue;
			const url = resolve(item.n, from);
			// Optional documentation and source converters are not part of the rendered page.
			if (
				tp &&
				item.d >= 0 &&
				(url.endsWith("/component-viewer/component-viewer.js") ||
					(/\/(?:include\/|chunks\/)include\d*\.js$/.test(from) &&
						/\/markup-(conversion|includes)\.js$/.test(url)))
			)
				continue;
			if (tp && item.d >= 0 && usage) {
				// A fixed map needs only its selected outlines. Keep every option for a basemap picker.
				if (
					from.endsWith("/map/basemaps.js") &&
					usage.basemaps.size &&
					!usage.basemaps.has("*")
				) {
					const name = url.split("/").at(-1)?.replace(/\.js$/, "");
					if (name && !usage.basemaps.has(name)) continue;
				}
				// Inline HTML questions share the Markdown engine for math. They do not need
				// the optional rich document converters and fenced block renderers.
				if (
					!usage.markup &&
					((from.endsWith("/chunks/highlight.js") && !url.endsWith("/es.js")) ||
						(/\/chunks\/markdown\d*\.js$/.test(from) &&
							/\/(?:diagram|music)\d*\.js$/.test(url)) ||
						(/\/(?:question\d*|render-markup-source|markup-conversion)\.js$/.test(
							from,
						) &&
							/\/(?:asciidoc|restructuredtext|tp-latex)\.js$/.test(url)))
				)
					continue;
			}
			const key = id(url);
			result +=
				code.slice(cursor, item.s) + (item.d >= 0 ? JSON.stringify(key) : key);
			cursor = item.e;
		}
		return (result + code.slice(cursor)).replace(
			/^\/\/# sourceMappingURL=.*$/gm,
			"",
		);
	}

	for (const script of doc.querySelectorAll('script[type="module"]')) {
		const src = script.getAttribute("src");
		if (src) {
			script.removeAttribute("src");
			script.removeAttribute("integrity");
			script.textContent = `import "${id(new URL(src, base).href)}";`;
		} else script.textContent = rewrite(script.textContent ?? "", base);
	}
	while (pending.length) {
		await Promise.all(
			pending.splice(0, 12).map(async (url) => {
				const key = id(url);
				const code = await read(url);
				if (/^\s*<(?:!doctype|html)/i.test(code))
					throw new Error(`Expected JavaScript at ${url}`);
				imports[key] = rewrite(code, url);
			}),
		);
	}
	if (!queue.size || (await packModules(doc, imports))) return;
	for (const [key, code] of Object.entries(imports))
		imports[key] = dataUrl("text/javascript", code);
	const map = doc.createElement("script");
	map.type = "importmap";
	map.textContent = JSON.stringify({ imports });
	doc.head.prepend(map);
}
