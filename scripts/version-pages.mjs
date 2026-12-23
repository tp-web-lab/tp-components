/** Add deployment-specific URLs to local JavaScript in the final Pages tree only. */
import { readdir, readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { init, parse } from "es-module-lexer";
import { parse as parseHtml } from "parse5";

function versionUrl(url, version) {
	if (!url || /^(?:[a-z][\w+.-]*:|\/\/|#)/i.test(url)) return url;
	const [path] = url.split(/[?#]/);
	if (!/\.m?js$/i.test(path)) return url;
	const hash = url.indexOf("#");
	const base = hash < 0 ? url : url.slice(0, hash);
	const suffix = url.slice(base.length);
	const param = /([?&])tpv=[^&#]*/;
	if (param.test(base)) return base.replace(param, `$1tpv=${version}`) + suffix;
	return `${base + (base.includes("?") ? "&" : "?")}tpv=${version}${suffix}`;
}

function versionModule(source, version, legacyLoader = false) {
	const [imports] = parse(source);
	let result = source;
	for (const { n: name, s, e, d } of imports.reverse()) {
		// The pinned tp-docs baseline computes component URLs without a query.
		// Forward the loader's query on that single computed import only.
		if (
			legacyLoader &&
			d >= 0 &&
			!name &&
			/^[\w$]+$/.test(source.slice(s, e))
		) {
			result =
				result.slice(0, e) +
				" + new URL(import.meta.url).search" +
				result.slice(e);
			continue;
		}
		// Leave bare packages, import.meta and nonliteral expressions to the loader.
		if (!name || !/^(?:\.\.?\/|\/)/.test(name)) continue;
		const url = versionUrl(name, version);
		if (url === name) continue;
		const start = d < 0 ? s : s + 1;
		const end = d < 0 ? e : e - 1;
		if (source.slice(start, end) !== name) continue;
		result = result.slice(0, start) + url + result.slice(end);
	}
	return result;
}

function versionHtml(source, version) {
	const changes = [];
	function visit(node) {
		const loc = node.sourceCodeLocation;
		const attr = (name) => node.attrs?.find((a) => a.name === name)?.value;
		const script = node.tagName === "script";
		const preload = node.tagName === "link" && attr("rel") === "modulepreload";
		if (script || preload) {
			const key = script ? "src" : "href";
			const url = attr(key);
			const next = versionUrl(url, version);
			if (next !== url && !attr("integrity")) {
				const { startOffset, endOffset } = loc.attrs[key];
				changes.push([
					startOffset,
					endOffset,
					key +
						'="' +
						next.replaceAll("&", "&amp;").replaceAll('"', "&quot;") +
						'"',
				]);
			} else if (script && !url && attr("type") === "module" && loc?.endTag) {
				const start = loc.startTag.endOffset,
					end = loc.endTag.startOffset;
				changes.push([
					start,
					end,
					versionModule(source.slice(start, end), version),
				]);
			}
		}
		for (const child of node.childNodes ?? []) visit(child);
	}
	visit(parseHtml(source, { sourceCodeLocationInfo: true }));
	for (const [start, end, value] of changes.sort((a, b) => b[0] - a[0])) {
		source = source.slice(0, start) + value + source.slice(end);
	}
	return source;
}

export async function versionPages(root, version) {
	if (!/^[\w.-]+$/.test(version ?? ""))
		throw new Error("Missing or invalid Pages version");
	await init;
	let changed = 0;
	async function visit(directory) {
		for (const entry of await readdir(directory, { withFileTypes: true })) {
			const file = resolve(directory, entry.name);
			if (entry.isDirectory()) {
				await visit(file);
				continue;
			}
			if (!entry.isFile() || !/\.(?:html?|m?js)$/i.test(entry.name)) continue;
			const source = await readFile(file, "utf8");
			let next = source;
			try {
				if (/\.html?$/i.test(entry.name)) {
					if (/<(?:script|link)\b/i.test(source))
						next = versionHtml(source, version);
				} else if (/\b(?:import|export)\b/.test(source)) {
					const legacyLoader =
						entry.name === "component-imports.js" &&
						source.includes("getTpComponentModuleUrl") &&
						!source.includes("runtimeModuleUrl");
					next = versionModule(source, version, legacyLoader);
					// Legacy bundles keep preload paths inside a JSON string, outside the import graph.
					if (
						entry.name === "tp-loader.js" &&
						!source.includes("runtimeModuleUrl")
					) {
						next = next.replace(
							/"(?:components|utilities|chunks)\/[^"\s]+\.js(?:\?tpv=[\w.-]+)?"/g,
							(path) => JSON.stringify(versionUrl(JSON.parse(path), version)),
						);
					}
					if (
						entry.name === "html-viewer.js" &&
						!source.includes("runtimeModuleUrl")
					) {
						next = next.replace(
							/\(`tp-loader\.js(?:\?tpv=[\w.-]+)?`\)/g,
							`(\`tp-loader.js?tpv=${version}\`)`,
						);
					}
				}
			} catch (error) {
				throw new Error(`Cannot version ${file}`, { cause: error });
			}
			if (next !== source) {
				await writeFile(file, next);
				changed++;
			}
		}
	}
	await visit(root);
	return changed;
}

if (import.meta.main) {
	const { GITHUB_RUN_ID: id, GITHUB_RUN_ATTEMPT: attempt } = process.env;
	if (!id || !attempt || process.argv.length < 3)
		throw new Error("Expected Pages output and GitHub run ID/attempt");
	for (const root of process.argv.slice(2)) {
		const count = await versionPages(root, `${id}-${attempt}`);
		if (!count) throw new Error(`No JavaScript URLs versioned in ${root}`);
		console.log("Versioned", count, "files in", root);
	}
}
