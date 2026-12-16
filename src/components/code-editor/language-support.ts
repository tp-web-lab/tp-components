/**
 * @module components/code-editor/language-support
 */

import { LanguageDescription } from "@codemirror/language";
import { languages } from "@codemirror/language-data";
import type { Extension } from "@codemirror/state";
import { styleTags, tags } from "@lezer/highlight";

const loaded = new Map<string, Extension>();
const pending = new Map<string, Promise<Extension>>();
async function latexSupport(): Promise<Extension> {
	const [{ StreamLanguage }, { stex }] = await Promise.all([
		import("@codemirror/language"),
		import("@codemirror/legacy-modes/mode/stex"),
	]);
	return StreamLanguage.define(stex);
}
// CodeMirror's "turtle" grammar is for RDF, not Turtle graphics.
async function turtleGraphicsSupport(): Promise<Extension> {
	const { StreamLanguage } = await import("@codemirror/language");
	return StreamLanguage.define({
		token(stream) {
			if (stream.eatSpace()) return null;
			if (stream.match(/^#.*/)) return "comment";
			if (stream.match(/^(?:define|call|repeat|if)\b/i)) return "keyword";
			if (
				stream.match(
					/^(?:forward|move|left|right|goto|push|pop|turtle|use|style|set|grid)\b/i,
				)
			)
				return "builtin";
			if (stream.match(/^(?:true|false)\b/i)) return "bool";
			if (stream.match(/^(?:\d+(?:\.\d*)?|\.\d+)/)) return "number";
			if (stream.match(/^[a-z_]\w*(?==)/i)) return "propertyName";
			if (stream.match(/^[a-z_]\w*/i)) return "variableName";
			if (stream.match(/^[+*/=-]/)) return "operator";
			stream.next();
			return null;
		},
		languageData: { commentTokens: { line: "#" } },
	});
}
const loaders: Record<string, () => Promise<Extension>> = {
	"tp-turtle": turtleGraphicsSupport,
	latex: latexSupport,
	stex: latexSupport,
	css: async () => (await import("@codemirror/lang-css")).css(),
	html: async () => (await import("@codemirror/lang-html")).html(),
	javascript: async () =>
		(await import("@codemirror/lang-javascript")).javascript(),
	typescript: async () =>
		(await import("@codemirror/lang-javascript")).javascript({
			typescript: true,
		}),
	json: async () => (await import("@codemirror/lang-json")).json(),
	markdown: async () =>
		(await import("@codemirror/lang-markdown")).markdown({
			extensions: [
				{ props: [styleTags({ ListMark: tags.special(tags.list) })] },
			],
		}),
	python: async () => (await import("@codemirror/lang-python")).python(),
	sql: async () => (await import("@codemirror/lang-sql")).sql(),
};

// These modes are supplied directly by tp-code-editor; never replace them
// with a generic catalog grammar. Plain text intentionally has no grammar.
const localLanguages = new Set([
	"abc",
	"asciidoc",
	"prolog",
	"restructuredtext",
	"plaintext",
	"text",
	"txt",
]);

function resolveLanguage(language: string): {
	key: string;
	load: () => Promise<Extension>;
} | null {
	const name = language.trim().toLowerCase();
	if (localLanguages.has(name)) return null;
	if (Object.hasOwn(loaders, name)) {
		const load = loaders[name];
		if (load) return { key: name, load };
	}
	const description =
		LanguageDescription.matchLanguageName(languages, name, false) ??
		languages.find((entry) => entry.extensions.includes(name));
	if (!description) return null;
	const key = description.name.toLowerCase();
	if (localLanguages.has(key)) return null;
	const preferred = Object.hasOwn(loaders, key) ? loaders[key] : undefined;
	return { key, load: preferred ?? (() => description.load()) };
}

/** Returns the cached CodeMirror language extension, or an empty extension list before loading. */
export function getLoadedLanguageSupport(language: string): Extension {
	const resolved = resolveLanguage(language);
	return resolved ? (loaded.get(resolved.key) ?? []) : [];
}

/** Share concurrent loads (including aliases); failures remain retryable. */
export function loadLanguageSupport(
	language: string,
): Promise<Extension> | null {
	const resolved = resolveLanguage(language);
	if (!resolved || loaded.has(resolved.key)) return null;
	const { key, load } = resolved;
	let request = pending.get(key);
	if (!request) {
		request = load().then(
			(extension) => {
				loaded.set(key, extension);
				pending.delete(key);
				return extension;
			},
			(error) => {
				pending.delete(key);
				throw error;
			},
		);
		pending.set(key, request);
	}
	return request;
}

/** Complements TP's source-language detection with the catalog's file patterns. */
export function getCatalogLanguageFromFilename(
	filename: string,
): string | undefined {
	const path = filename.split(/[?#]/, 1)[0] ?? filename;
	return LanguageDescription.matchFilename(languages, path)?.name.toLowerCase();
}

/** Preferred source-file extension, including dynamically loaded languages. */
export function getLanguageFileExtension(language: string): string {
	const name = language.toLowerCase();
	const preferred: Record<string, string> = {
		html: "html",
		javascript: "js",
		typescript: "ts",
		markdown: "md",
		asciidoc: "adoc",
		restructuredtext: "rst",
		latex: "tex",
		stex: "tex",
		python: "py",
		scheme: "scm",
		ocaml: "ml",
		prolog: "pl",
		abc: "abc",
		"tp-turtle": "txt",
		plaintext: "txt",
		text: "txt",
	};
	return (
		preferred[name] ??
		LanguageDescription.matchLanguageName(languages, name, false)
			?.extensions[0] ??
		"txt"
	);
}
