/**
 * @module components/prose-editor/prose-standalone
 * @summary Collect the page's declarative dependencies before saving an offline HTML file.
 */

import { collectTpComponentTags } from "../../utilities/component-imports.js";
import { resolveBasemap } from "../map/basemaps.js";
import { dataUrl, embedModules } from "./standalone-modules.js";
import { embedRuntimes } from "./standalone-runtimes.js";

const embedded = /^(?:data:|#|$)/i;

/** Size of a dependency before rewriting, encoding and compression. */
export type StandaloneDependency = { name: string; bytes: number };
/** A component authored in the page or one of its includes. */
export type StandaloneComponent = { name: string; description: string };
/** Reports external libraries and authored components separately. */
export type StandaloneReport = (
	entries: StandaloneDependency[],
	components: StandaloneComponent[],
) => void;

/** Build a self-contained snapshot without upgrading elements or executing the page. */
export async function standalonePage(
	html: string,
	source: string,
	runtimeRoot: string,
	onDependencies?: StandaloneReport,
): Promise<string> {
	const doc = new DOMParser().parseFromString(html, "text/html");
	const base = new URL(
		doc.querySelector("base[href]")?.getAttribute("href") || source,
		source,
	).href;
	const files = new Map<string, Promise<Blob>>();
	const tags = new Set<string>();
	const basemaps = new Set<string>();
	let markup = false;
	const formulas: { source: string; ascii: boolean; display: boolean }[] = [];
	function file(url: string) {
		const cached = files.get(url);
		if (cached) return cached;
		const response = fetch(url, { credentials: "omit" })
			.then(async (response) => {
				if (!response.ok) throw new Error(`HTTP ${response.status}`);
				return response.blob();
			})
			.catch((error: Error) => {
				throw new Error(`Cannot embed ${url} (${error.message})`);
			});
		files.set(url, response);
		return response;
	}
	const text = async (url: string) => (await file(url)).text();
	async function asset(reference: string, from: string): Promise<string> {
		if (embedded.test(reference)) return reference;
		const url = new URL(reference, from);
		const fragment = url.hash;
		url.hash = "";
		const blob = await file(url.href);
		return (
			dataUrl(
				blob.type || "application/octet-stream",
				new Uint8Array(await blob.arrayBuffer()),
			) + fragment
		);
	}
	async function css(
		source: string,
		from: string,
		parents: string[] = [],
	): Promise<string> {
		let cursor = 0;
		let result = "";
		const pattern =
			/\/\*[\s\S]*?\*\/|(@import\s+)(?:url\(\s*)?["']?([^"'\s)]+)["']?\)?|url\(\s*(?:"([^"]*)"|'([^']*)'|([^)]*))\s*\)/gi;
		for (const match of source.matchAll(pattern)) {
			const path = (match[2] ?? match[3] ?? match[4] ?? match[5] ?? "").trim();
			if (embedded.test(path)) continue;
			result += source.slice(cursor, match.index);
			if (match[1]) {
				const url = new URL(path, from).href;
				if (parents.includes(url))
					throw new Error(`Circular stylesheet import: ${url}`);
				const sheet = await css(await text(url), url, [...parents, url]);
				result += `@import url("${dataUrl("text/css", sheet)}")`;
			} else result += `url("${await asset(path, from)}")`;
			cursor = match.index + match[0].length;
		}
		return result + source.slice(cursor);
	}
	async function collect(
		root: ParentNode,
		from: string,
		parents: string[],
	): Promise<void> {
		for (const tag of collectTpComponentTags(root)) tags.add(tag);
		for (const map of root.querySelectorAll("tp-map")) {
			const toolbar = map.getAttribute("toolbar")?.trim().toLowerCase();
			if (toolbar === "" || toolbar?.split(/[\s,]+/).includes("basemap"))
				basemaps.add("*");
			basemaps.add(resolveBasemap(map.getAttribute("basemap")));
		}
		markup ||= !!root.querySelector(
			'[src$=".md"], [src$=".adoc"], [src$=".rst"], [src$=".tex"], [language="markdown"], [language="asciidoc"], [language="latex"], [language="restructuredtext"], [type="tp/markdown"], [type="tp/asciidoc"], [type="tp/latex"], [type="tp/restructuredtext"]',
		);
		for (const item of root.querySelectorAll(
			"[data-mathjax-tex],[data-mathjax-asciimath]",
		)) {
			formulas.push({
				source:
					item.getAttribute("data-mathjax-tex") ??
					item.getAttribute("data-mathjax-asciimath") ??
					"",
				ascii: item.hasAttribute("data-mathjax-asciimath"),
				display: item.getAttribute("data-mathjax-display") === "true",
			});
		}
		for (const question of root.querySelectorAll("[test], *:has(> dl)")) {
			if (
				!question.localName.startsWith("tp-") ||
				!question.localName.endsWith("-question")
			)
				continue;
			const field = Array.from(
				question.querySelectorAll(":scope > dl > dt"),
			).find((dt) =>
				/^(feedback|test)$/i.test(dt.textContent.trim()),
			)?.nextElementSibling;
			const link = field?.querySelector("a[href]");
			const target = link ?? question;
			const attr = link ? "href" : "test";
			const path = target.getAttribute(attr) ?? field?.textContent.trim();
			if (
				!path ||
				embedded.test(path) ||
				!/\.(?:test|tests|spec)\.[a-z0-9]+(?:[?#].*)?$/i.test(path)
			)
				continue;
			const url = new URL(path, from);
			const filename = url.pathname.split("/").at(-1) ?? "";
			const value =
				dataUrl("text/plain", await text(url.href)) +
				"#filename=" +
				encodeURIComponent(filename);
			if (!link && field) field.textContent = value;
			else target.setAttribute(attr, value);
		}
		for (const template of root.querySelectorAll("template"))
			await collect(template.content, from, parents);
		for (const el of root.querySelectorAll(
			"style,[style],link[href],[src],[poster],[srcset],image[href],object[data]",
		)) {
			if (el.localName === "style")
				el.textContent = await css(el.textContent ?? "", from);
			if (el.hasAttribute("style"))
				el.setAttribute(
					"style",
					await css(el.getAttribute("style") ?? "", from),
				);
			if (el.localName === "link") {
				const rel = el.getAttribute("rel")?.toLowerCase();
				if (
					[
						"preconnect",
						"dns-prefetch",
						"preload",
						"modulepreload",
						"prefetch",
					].includes(rel ?? "")
				) {
					el.remove();
					continue;
				}
				const href = el.getAttribute("href") ?? "";
				if (rel === "stylesheet" && !embedded.test(href)) {
					const url = new URL(href, from).href;
					el.setAttribute(
						"href",
						dataUrl("text/css", await css(await text(url), url, [url])),
					);
					el.removeAttribute("integrity");
				} else if (rel?.includes("icon"))
					el.setAttribute("href", await asset(href, from));
			}
			if (el.hasAttribute("srcset")) {
				const candidates: string[] = [];
				for (const match of (el.getAttribute("srcset") ?? "").matchAll(
					/(?:^|,)\s*((?:data:[^\s]+|[^,\s]+))([^,]*)/g,
				)) {
					if (match[1])
						candidates.push((await asset(match[1], from)) + (match[2] ?? ""));
				}
				el.setAttribute("srcset", candidates.join(", "));
			}
			if (el.matches('script[type="module"]')) continue;
			for (const attr of [
				"src",
				"poster",
				...(el.localName === "image" ? ["href"] : []),
				...(el.localName === "object" ? ["data"] : []),
			]) {
				const path = el.getAttribute(attr)?.trim();
				if (!path || embedded.test(path)) continue;
				if (
					el.localName === "tp-include" &&
					el.getAttribute("mode") !== "raw"
				) {
					const url = new URL(path, from).href;
					if (parents.includes(url))
						throw new Error(`Circular include: ${url}`);
					let content = await text(url);
					if (
						/\.(md|markdown|adoc|asciidoc|tex|latex|rst)$/i.test(
							new URL(url).pathname,
						)
					) {
						const { convertMarkup, markupLanguageFromPath } = await import(
							"../../utilities/markup-conversion.js"
						);
						content = await convertMarkup(
							content,
							markupLanguageFromPath(url),
							"html",
							{ baseURL: url },
						);
					}
					const template = doc.createElement("template");
					template.innerHTML = content;
					await collect(template.content, url, [...parents, url]);
					el.setAttribute(attr, dataUrl("text/html", template.innerHTML));
				} else el.setAttribute(attr, await asset(path, from));
			}
		}
	}
	await collect(doc, base, []);
	const runtime = doc.querySelector("script[data-tp-prose-runtime]");
	if (runtime) {
		const moduleUrl = (name: string) =>
			JSON.stringify(
				new URL(`components/${name}/${name}.js`, runtimeRoot).href,
			);
		runtime.textContent = [
			`import { ensureTpBaseStyles } from ${moduleUrl("base")};`,
			...[...tags].sort().map((tag) => `import ${moduleUrl(tag.slice(3))};`),
			"ensureTpBaseStyles();",
		].join("\n");
	}
	const labels = new Map<string, string>();
	await embedRuntimes(doc, tags, formulas, (url, label) => {
		if (label) labels.set(url, label);
		return text(url);
	});
	markup ||= [...tags].some((tag) =>
		/^tp-(?:markdown|markup|latex|restructuredtext|asciidoc|exercise|prose-editor|notebook|diagram|highlight)/.test(
			tag,
		),
	);
	await embedModules(doc, base, runtimeRoot, text, { basemaps, markup });
	if (onDependencies) {
		const { dependencies, descriptions } = await standaloneReport(
			runtimeRoot,
			files,
			labels,
			tags,
		);
		onDependencies(
			dependencies,
			[...tags]
				.sort()
				.map((name) => ({ name, description: descriptions[name] ?? "" })),
		);
	}
	const charset =
		doc.head.querySelector("meta[charset]") ?? doc.createElement("meta");
	charset.setAttribute("charset", "utf-8");
	doc.head.prepend(charset);
	return `<!doctype html>\n${doc.documentElement.outerHTML}`;
}

/** Only report libraries both documented by loaded components and embedded in this page. */
async function standaloneReport(
	root: string,
	files: Map<string, Promise<Blob>>,
	labels: Map<string, string>,
	tags: Set<string>,
): Promise<{
	dependencies: StandaloneDependency[];
	descriptions: Record<string, string>;
}> {
	const empty = { dependencies: [], descriptions: {} };
	const modules = new Set<string>();
	for (const url of files.keys()) {
		if (url.startsWith(root))
			modules.add(url.slice(root.length).split(/[?#]/)[0] ?? "");
	}
	if (!modules.size && !tags.size) return empty;
	const index = new URL(
		"components/prose-editor/standalone-dependencies.json",
		root,
	);
	let metadata: {
		descriptions?: Record<string, string>;
		documented: Record<string, string[]>;
		sizes: Record<string, Record<string, number>>;
	};
	try {
		const response = await fetch(index.href, { credentials: "omit" });
		if (!response.ok) return empty;
		metadata = await response.json();
	} catch {
		// Earlier distributions lack the optional report. The HTML is still usable.
		return empty;
	}
	const allowed = new Set<string>();
	const totals = new Map<string, number>();
	for (const file of modules) {
		for (const name of metadata.documented[file] ?? []) allowed.add(name);
		for (const [name, bytes] of Object.entries(metadata.sizes[file] ?? {}))
			totals.set(name, (totals.get(name) ?? 0) + bytes);
	}
	for (const [url, name] of labels) {
		const resource = await files.get(url);
		if (resource) totals.set(name, (totals.get(name) ?? 0) + resource.size);
	}
	const dependencies = Array.from(totals, ([name, bytes]) => ({
		name,
		bytes,
	})).filter(({ name, bytes }) => allowed.has(name) && bytes > 0);
	return { dependencies, descriptions: metadata.descriptions ?? {} };
}
