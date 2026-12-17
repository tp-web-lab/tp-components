import { readFile } from "node:fs/promises";
import path from "node:path";
import type { Plugin } from "vite";
import { creditKey, credits } from "./component-credits.mjs";

const names = new Map(
	Object.entries(credits).map(([key, credit]) => [key, credit[0]]),
);

function packageName(id: string, linked: string[]) {
	const root = linked.find((dir) => id.startsWith(`${dir}/`));
	if (root) return path.basename(root);
	const specifier = id.split("/node_modules/").at(-1);
	if (!specifier || specifier === id) return;
	if (specifier.startsWith("@lezer/")) return "Lezer";
	if (specifier.startsWith("highlight.js/")) return "highlight.js";
	return names.get(creditKey(specifier));
}

/** Keep documentation and package attribution outside the exported module graph. */
export function standaloneCreditsPlugin(linked: string[]): Plugin {
	return {
		name: "tp-standalone-credits",
		apply: "build",
		async generateBundle(_, bundle) {
			const descriptions: Record<string, string> = {};
			const documented: Record<string, string[]> = {};
			const sizes: Record<string, Record<string, number>> = {};
			const components = new Map<string, Set<string>>();
			for (const chunk of Object.values(bundle)) {
				if (chunk.type !== "chunk") continue;
				const bytes: Record<string, number> = {};
				let total = 0;
				for (const [id, mod] of Object.entries(chunk.modules)) {
					const match = id.match(/\/src\/components\/([^/]+)\/\1\.ts$/);
					if (match?.[1]) {
						const name = match[1];
						const paths =
							components.get(name) ??
							new Set([`components/${name}/${name}.js`]);
						paths.add(chunk.fileName);
						components.set(name, paths);
					}
					const name = packageName(id, linked);

					const length = mod.code
						? Buffer.byteLength(mod.code)
						: mod.renderedLength;
					total += length;
					if (name && length) bytes[name] = (bytes[name] ?? 0) + length;
				}
				// Minification happens across module boundaries. Apportion mixed chunks
				// by rendered module weight, keeping the exact size for single-package chunks.
				if (!total || !Object.keys(bytes).length) continue;
				const size = Buffer.byteLength(chunk.code);
				for (const [name, weight] of Object.entries(bytes))
					bytes[name] = Math.round((size * weight) / total);
				sizes[chunk.fileName] = bytes;
			}
			await Promise.all(
				[...components].map(async ([name, paths]) => {
					const manifest = await readFile(
						`src/components/${name}/${name}.json`,
						"utf8",
					).catch(() => "");
					if (manifest) {
						const { tagname, description } = JSON.parse(manifest);
						if (tagname && description) descriptions[tagname] = description;
					}
					const doc = await readFile(
						`public/docs/components/${name}/index.md`,
						"utf8",
					).catch(() => "");
					const external = doc
						.split(/^### External\s*$/m)[1]
						?.split(/^#{1,3} |<!-- tp-docgen:dependencies:end/m)[0];
					const labels = Array.from(
						external?.matchAll(/^@credit (.+?) https?:\/\//gm) ?? [],
						(match) => match[1] as string,
					);
					if (labels.length)
						for (const file of paths) {
							documented[file] ??= [];
							documented[file].push(...labels);
						}
				}),
			);
			this.emitFile({
				type: "asset",
				fileName: "components/prose-editor/standalone-dependencies.json",
				source: JSON.stringify({ documented, sizes, descriptions }),
			});
		},
	};
}
