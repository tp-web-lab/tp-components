/**
 * @module utilities/document-archive
 * @summary Save the published document sources and local resources together.
 */
import { chooseSaveTarget, saveBlob } from "./save-file.js";

interface DocumentFiles {
	sources: string[];
	drafts?: Map<string, string>;
	inline?: { language: string; source: string };
}

/** Extract local attachments for documents published without a file inventory. */
function references(source: string, path: string): string[] {
	const refs: string[] = [];
	if (/\.html?$/i.test(path)) {
		const template = document.createElement("template");
		template.innerHTML = source;
		for (const node of template.content.querySelectorAll(
			"[src], [poster], link[rel=stylesheet], a[download]",
		)) {
			for (const attr of ["src", "poster", "href"]) {
				const value = node.getAttribute(attr);
				if (value) refs.push(value);
			}
		}
	}
	if (/\.(?:md|markdown|rst|rest|tex|latex|adoc|asciidoc)$/i.test(path)) {
		for (const pattern of [
			/!\[[^\]]*\]\(([^\s)]+)/g,
			/(?:include::|image::?)([^\n[]+)\[/g,
			/(?:\\(?:includegraphics(?:\[[^\]]*\])?|input|include)|::include)\{([^}]+)\}/g,
			/^\s*(?:\.\. (?:image|figure|include|literalinclude)::|:(?:src|file):)\s+(.+)$/gm,
			/\bsrc=["']([^"']+)["']/g,
		])
			for (const match of source.matchAll(pattern))
				if (match[1]) refs.push(match[1].trim());
	}
	if (/\.css$/i.test(path)) {
		for (const match of source.matchAll(
			/(?:url\(\s*|@import\s+)["']?([^"')\s]+)/gi,
		))
			if (match[1]) refs.push(match[1]);
	}
	return refs;
}

/** Collect a snapshot before writing anything to the selected destination. */
export async function collectDocumentFiles(
	host: HTMLElement,
	options: DocumentFiles,
) {
	const doc = host.ownerDocument;
	// A viewer may host a self-contained example in an about:srcdoc frame.
	if (doc.URL === "about:srcdoc" || doc.URL === "about:blank") {
		const snapshot = doc.documentElement.cloneNode(true) as HTMLElement;
		for (const node of snapshot.querySelectorAll("[data-tp-generated]"))
			node.remove();
		const html = `<!doctype html>\n${snapshot.outerHTML}`;
		return new Map([["index.html", new TextEncoder().encode(html)]]);
	}
	const entry = new URL(doc.URL);
	entry.hash = "";
	entry.search = "";
	const root = new URL("./", entry);
	const inventory = doc
		.querySelector('meta[name="tp-document-files"]')
		?.getAttribute("content");
	const files = new Map<string, Uint8Array<ArrayBuffer>>();
	const paths = new Set<string>();
	const pending: [string, URL][] = [];
	const encoder = new TextEncoder();
	function enqueue(value: string, base: URL, required = false) {
		if (!value || value.startsWith("#")) return;
		const url = new URL(value, base);
		if (url.origin !== root.origin || url.username || url.password) {
			if (required)
				throw new Error(`External source cannot be archived: ${value}`);
			return;
		}
		const path = decodeURIComponent(
			url.pathname.startsWith(root.pathname)
				? url.pathname.slice(root.pathname.length)
				: url.pathname.slice(1),
		);
		if (
			!path ||
			path.endsWith("/") ||
			/^(?:@tp|@vite|@fs|node_modules)\//.test(path)
		)
			return;
		if (
			path
				.split("/")
				.some(
					(part) =>
						!part || part === "." || part === ".." || /[\\:\0]/.test(part),
				)
		)
			throw new Error("Invalid archive path.");
		if (paths.has(path)) return path;
		paths.add(path);
		pending.push([path, url]);
		return path;
	}
	const shell = await fetch(entry.href);
	if (!shell.ok)
		throw new Error(`Cannot read the document entry page (${shell.status}).`);
	let html = (await shell.text()).replace(
		/<script\b[^>]*src=["'][^"']*\/@vite\/client["'][^>]*>\s*<\/script>/gi,
		"",
	);
	if (options.inline) {
		const ext =
			(
				{
					html: "html",
					markdown: "md",
					latex: "tex",
					restructuredtext: "rst",
					asciidoc: "adoc",
				} as Record<string, string>
			)[options.inline.language] ?? "txt";
		const path = `source.${ext}`;
		files.set(path, encoder.encode(options.inline.source));
		html = html.replace(
			new RegExp(`<${host.localName}\\b`, "i"),
			(tag) => `${tag} src="./${path}"`,
		);
	}
	const entryName = entry.pathname.split("/").pop() || "index.html";
	files.set(entryName, encoder.encode(html));
	for (const ref of references(html, entryName)) enqueue(ref, entry);
	if (inventory) {
		for (const path of inventory.split(/\s+/)) enqueue(path, root, true);
	}
	const navbar = host.querySelector<HTMLElement>(
		"tp-toolbar[data-document-navbar-source]",
	)?.dataset.documentNavbarSource;
	if (navbar) enqueue(navbar, root);
	const manifest: unknown = JSON.parse(
		host.getAttribute("data-tp-prerendered") || "{}",
	);
	if (manifest && typeof manifest === "object") {
		for (const [source, rendered] of Object.entries(manifest)) {
			if (typeof rendered !== "string") continue;
			enqueue(source, root, true);
			enqueue(rendered, root, true);
		}
	}
	for (const src of options.sources) enqueue(src, root, true);
	for (const [src, draft] of options.drafts ?? []) {
		const path = enqueue(src, root, true);
		if (path) files.set(path, encoder.encode(draft));
	}
	async function collect(path: string, url: URL) {
		let data = files.get(path);
		if (!data) {
			const response = await fetch(url.href);
			if (!response.ok)
				throw new Error(`Cannot archive ${path} (${response.status}).`);
			data = new Uint8Array(await response.arrayBuffer());
			files.set(path, data);
		}
		if (
			!inventory &&
			/\.(?:html?|css|md|markdown|rst|rest|tex|latex|adoc|asciidoc)$/i.test(
				path,
			)
		) {
			for (const ref of references(new TextDecoder().decode(data), path))
				enqueue(ref, url);
		}
	}
	// Process new references discovered during each batch as well.
	for (let i = 0; i < pending.length; ) {
		const batch = pending.slice(i, i + 6);
		await Promise.all(batch.map(([path, url]) => collect(path, url)));
		i += batch.length;
	}
	return files;
}

/** Prompt on the user gesture, before any file downloads or module imports. */
export async function saveDocumentArchive(
	host: HTMLElement,
	options: DocumentFiles,
): Promise<void> {
	const name = (
		host.getAttribute("label") ||
		host.ownerDocument.title ||
		"document"
	)
		.replace(/[\\/:*?"<>|]+/g, "-")
		.trim();
	const target = await chooseSaveTarget({
		suggestedName: `${name}.zip`,
		extension: ".zip",
		description: "Document archive",
		mimeType: "application/zip",
	});
	if (!target) return;
	const { documentZip } = await import("./document-zip.js");
	await saveBlob(
		await documentZip(await collectDocumentFiles(host, options)),
		target,
	);
}

/** Set up the same archive command in both document toolbars. */
export function bindArchiveButton(
	button: HTMLElement,
	host: { saveArchive(): Promise<void> },
): void {
	button.setAttribute("name", "folder-zip");
	button.setAttribute("label", "Save as ZIP");
	button.setAttribute("title", "Save as ZIP");
	button.addEventListener("click", async () => {
		if (button.hasAttribute("disabled")) return;
		button.setAttribute("disabled", "");
		try {
			await host.saveArchive();
		} catch (error) {
			window.alert(error instanceof Error ? error.message : String(error));
		} finally {
			button.removeAttribute("disabled");
		}
	});
}
