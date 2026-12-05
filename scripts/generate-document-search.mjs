/** Build one portable index beside each sidebar in a static publication directory. */
import { readdir, readFile, writeFile } from "node:fs/promises";
import { dirname, extname, relative, resolve, sep } from "node:path";
import { pathToFileURL } from "node:url";
import MarkdownIt from "markdown-it";
import anchor from "markdown-it-anchor";
import attrs from "markdown-it-attrs";
import { parseFragment } from "parse5";

const markdown = new MarkdownIt({ html: true }).use(anchor).use(attrs);
const sidebarName = /^sidebar\.(?:md|html?|adoc|asciidoc|rst|rest|tex|latex)$/i;
const supported = /\.(?:md|markdown|html?|adoc|asciidoc|rst|rest|tex|latex)$/i;
const textOf = (node) =>
	node.value ?? (node.childNodes ?? []).map(textOf).join("");
const attr = (node, name) =>
	node.attrs?.find((entry) => entry.name === name)?.value;

async function extract(file, source) {
	const links = [];
	const headings = [];
	const occurrences = new Map();
	function heading(title, id, pageTitle) {
		title = title.trim().replace(/\s+/g, " ");
		if (!title) return;
		const count = occurrences.get(title) ?? 0;
		occurrences.set(title, count + 1);
		headings.push({
			title,
			fragment: id || `tp-search-${count}:${title}`,
			...(headings.length === 0 && { pageTitle }),
		});
	}
	const ext = extname(file).toLowerCase();
	if ([".rst", ".rest"].includes(ext)) {
		for (const match of source.matchAll(/`[^`\n]*?<([^<>\n]+)>`_{1,2}/g))
			links.push(match[1]);
		const lines = source.split(/\r?\n/);
		for (let i = 1; i < lines.length; i++) {
			if (
				/^([=~`^"'_*+#:.!-])\1{2,}\s*$/.test(lines[i]) &&
				/^\S/.test(lines[i - 1]) &&
				!/^([^\w\s])\1+$/.test(lines[i - 1])
			)
				heading(lines[i - 1]);
		}
	} else if ([".tex", ".latex"].includes(ext)) {
		const prose = source
			.replace(
				/\\begin\{(verbatim\*?|lstlisting|minted)\}[\s\S]*?\\end\{\1\}/g,
				"",
			)
			.replace(/(?<!\\)%[^\n]*/g, "");
		for (const match of prose.matchAll(/\\href\{([^}]+)\}/g))
			links.push(match[1]);
		for (const match of prose.matchAll(
			/\\(?:chapter|(?:sub){0,2}section|paragraph)\*?(?:\[[^\]]*\])?\{([^{}]+)\}/g,
		))
			heading(match[1]);
	} else {
		let html = source;
		if (ext === ".md" || ext === ".markdown") html = markdown.render(source);
		if (ext === ".adoc" || ext === ".asciidoc") {
			const { TpAsciidocParser } = await import("@tp/tp-asciidoc");
			const parser = new TpAsciidocParser();
			parser.configure({ safe: "secure" });
			html = await parser.render(source);
		}
		function visit(node) {
			if (/^h[1-6]$/.test(node.tagName))
				heading(textOf(node), attr(node, "id"), node.tagName === "h1");
			if (node.tagName === "a" && attr(node, "href"))
				links.push(attr(node, "href"));
			if (
				(!node.tagName?.includes("-") || (node.tagName === "tp-accordion" && attr(node, "data-document-sections") !== undefined)) &&
				!["script", "style", "pre", "template"].includes(node.tagName)
			)
				for (const child of node.childNodes ?? []) visit(child);
		}
		visit(parseFragment(html));
	}
	return { links, headings };
}

export async function generateDocumentSearch(root) {
	root = resolve(root);
	let count = 0;
	async function visit(directory) {
		const entries = await readdir(directory, { withFileTypes: true });
		const sidebars = entries.filter(
			(entry) => entry.isFile() && sidebarName.test(entry.name),
		);
		if (sidebars.length) {
			const pages = Object.create(null);
			const folder = relative(root, directory).split(sep).join("/");
			const base = new URL(folder ? folder + "/" : ".", "https://publication.invalid/");
			for (const { name } of sidebars) {
				const { links } = await extract(
					name,
					await readFile(resolve(directory, name), "utf8"),
				);
				for (const href of links) {
					const url = new URL(href, base);
					if (
						url.origin !== "https://publication.invalid" ||
						!supported.test(url.pathname)
					)
						continue;
					const path = resolve(root, "." + decodeURIComponent(url.pathname));
					const key = relative(directory, path).split(sep).join("/");
					if (key.startsWith("../") || Object.hasOwn(pages, key)) continue;
					let source;
					try {
						source = await readFile(path, "utf8");
					} catch (error) {
						if (error.code === "ENOENT") continue;
						throw error;
					}
					pages[key] = (await extract(path, source)).headings;
				}
			}
			await writeFile(
				resolve(directory, "search-index.json"),
				JSON.stringify({ version: 1, pages }) + "\n",
			);
			count++;
		}
		for (const entry of entries)
			if (
				entry.isDirectory() &&
				!entry.name.startsWith(".") &&
				entry.name !== "node_modules"
			)
				await visit(resolve(directory, entry.name));
	}
	await visit(root);
	return count;
}

if (
	process.argv[1] &&
	import.meta.url === pathToFileURL(resolve(process.argv[1])).href
) {
	console.log(
		`Generated ${await generateDocumentSearch(process.argv[2] ?? "public")} documentation search indexes.`,
	);
}
