import { readdirSync } from "node:fs";
import { join } from "node:path";

// Index only author assets. Never expose the development workspace or follow symlinks.
function publicFiles(directory, prefix = "", include) {
	const files = [];
	for (const entry of readdirSync(directory, { withFileTypes: true })) {
		if (include && !include.includes(entry.name)) continue;
		if (entry.name.startsWith(".") || entry.name === "node_modules" || entry.name === "@tp") continue;
		const path = prefix + entry.name;
		if (entry.isDirectory()) files.push(...publicFiles(join(directory, entry.name), path + "/"));
		else if (entry.isFile()) files.push(path);
	}
	return files;
}

/** Index public/docs by default. Existing books can list additional public paths. */
export function documentArchive(options = {}) {
	// The original callback API inventories the whole public directory.
	// Keep it usable when Vite reloads a config with a cached plugin module.
	const legacy = typeof options === "function";
	const include = legacy ? undefined : options.include ?? ["docs"];
	const extraFiles = legacy ? options : options.extraFiles ?? [];
	let publicDir;
	return {
		name: "tp-document-archive",
		configResolved(config) {
			publicDir = config.publicDir;
		},
		transformIndexHtml() {
			const files = new Set(publicDir ? publicFiles(publicDir, "", include) : []);
			const additional = typeof extraFiles === "function" ? extraFiles() : extraFiles;
			for (const path of additional) files.add(path);
			const content = [...files].sort().map(path => path.split("/").map(encodeURIComponent).join("/")).join(" ");
			return [{ tag: "meta", attrs: { name: "tp-document-files", content }, injectTo: "head" }];
		},
	};
}
