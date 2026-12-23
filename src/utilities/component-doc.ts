/**
 * @module utilities/components/component-doc
 * @summary Reads component documentation without loading the component or its viewer.
 */
import parentTags from "../components/component-viewer/parent-tags.json";

/** A documented component member. */
export type TpComponentDocItem = {
	name: string;
	type?: string;
	default?: string;
	description?: string;
	detail?: string;
	inherited?: boolean;
	emitted?: boolean;
};
/** Public documentation from a TP component JSON manifest. */
export type TpComponentManifest = {
	/** Markdown for the Initial content tabs in the component usage guide. */
	initialContent?: string;
	description?: string;
	superclass?: string;
	classname?: string;
	userHelp?: {
		interactions?: string;
		commands?: { button: string; description: string; shortcut: string }[];
	};
	tagname: string;
	attributes: TpComponentDocItem[];
	methods?: TpComponentDocItem[];
	events?: TpComponentDocItem[];
	cssproperties?: TpComponentDocItem[];
	examples?: { label?: string; code: string }[];
};

const cache = new Map<string, Promise<TpComponentManifest>>();

/** Drops cached manifests, for example after regenerating documentation. */
export function clearComponentDocCache(): void {
	cache.clear();
}

/** Resolves a component name or tag to its JSON documentation. An explicit URL overrides discovery. */
export async function getComponentDoc(
	name: string,
	apiSrc?: string | URL,
): Promise<TpComponentManifest> {
	const tag = name
		.trim()
		.toLowerCase()
		.replace(/^(?!tp-)/, "tp-");
	if (!/^tp-[a-z0-9]+(?:-[a-z0-9]+)*$/.test(tag))
		throw new TypeError("Invalid TP component name.");
	const api = await loadManifest(tag, apiSrc);
	const visited = new Set([tag]);
	const names = new Set(api.attributes.map((item) => item.name));
	let parent = api.superclass;
	while (parent && Object.hasOwn(parentTags, parent)) {
		const parentTag = parentTags[parent as keyof typeof parentTags];
		if (visited.has(parentTag)) break;
		visited.add(parentTag);
		// A standalone deployment may only provide the leaf manifest.
		const ancestor = await loadManifest(parentTag).catch(() => undefined);
		if (!ancestor) break;
		for (const item of ancestor.attributes) {
			if (names.has(item.name)) continue;
			names.add(item.name);
			api.attributes.push({ ...item, inherited: true });
		}
		parent = ancestor.superclass;
	}
	return api;
}

async function loadManifest(
	tag: string,
	apiSrc?: string | URL,
): Promise<TpComponentManifest> {
	const base = globalThis.document?.baseURI ?? import.meta.url;
	const path = tag.slice(3);
	const file = `${path}/${path}.json`;
	const relative = `../components/${file}`;
	const urls = apiSrc
		? [new URL(apiSrc, base).href]
		: [
				new URL(relative, import.meta.url).href,
				new URL(`/src/components/${file}`, base).href,
				new URL(`/components/${file}`, base).href,
			];
	const key = JSON.stringify([tag, urls]);
	let pending = cache.get(key);
	if (!pending) {
		pending = readManifest(tag, urls);
		cache.set(key, pending);
		pending.catch(() => {
			if (cache.get(key) === pending) cache.delete(key);
		});
	}
	return structuredClone(await pending);
}

async function readManifest(
	tag: string,
	urls: string[],
): Promise<TpComponentManifest> {
	for (const url of new Set(urls)) {
		try {
			const response = await fetch(url);
			if (!response.ok) continue;
			const api = (await response.json()) as TpComponentManifest;
			if (api.tagname === tag && Array.isArray(api.attributes)) return api;
		} catch {
			/* Try the next distribution or source location. */
		}
	}
	throw new Error(`API manifest unavailable for <${tag}>.`);
}

/** Returns editable attributes, including those declared by parent components. */
export function componentAttributes(
	api: TpComponentManifest,
): TpComponentDocItem[] {
	return [...api.attributes];
}
