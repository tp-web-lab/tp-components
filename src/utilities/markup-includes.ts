/**
 * @module utilities/markup/markup-includes
 * @summary Recognition, expansion and serialization of markup include directives.
 */

import type { MarkupLanguage } from "./markup-conversion.js";

/** A source include temporarily replaced during markup conversion. */
export interface MarkupInclude {
	/** Placeholder identifying the include in the intermediate source. */
	marker: string;
	/** Path referenced by the original include. */
	path: string;
}
/** Protect simple, standalone inclusions while converting the surrounding document. */
export function extractMarkupIncludes(
	code: string,
	language: MarkupLanguage,
): {
	/** Intermediate document source containing include placeholders. */
	source: string;
	/** Includes to restore after conversion. */
	includes: MarkupInclude[];
} {
	const includes: MarkupInclude[] = [];
	let fence = "";
	let literal = false;
	let htmlLiteral = "";
	const lines = code.split("\n");
	const source = lines
		.map((line, index) => {
			if (language === "html") {
				htmlLiteral ||= /<(script|pre|style)\b/i.exec(line)?.[1] ?? "";
				if (htmlLiteral) {
					if (new RegExp(`</${htmlLiteral}\\s*>`, "i").test(line))
						htmlLiteral = "";
					return line;
				}
			}
			const delimiter =
				language === "markdown"
					? /^(?:`{3,}|~{3,})/.exec(line)?.[0]
					: language === "asciidoc"
						? /^(?:-{4,}|\.{4,}|\+{4,})/.exec(line)?.[0]
						: undefined;
			if (delimiter) {
				if (!fence) fence = delimiter;
				else if (delimiter[0] === fence[0] && delimiter.length >= fence.length)
					fence = "";
				return line;
			}
			if (fence) return line;
			if (/^\\begin\{(?:verbatim|lstlisting)\}/.test(line)) literal = true;
			if (literal) {
				if (/\\end\{(?:verbatim|lstlisting)\}/.test(line)) literal = false;
				return line;
			}
			const indent = /^[ \t]*/.exec(line)?.[0] ?? "";
			const directive = line.slice(indent.length);
			const path =
				language === "asciidoc"
					? /^include::([^\n[]+)\[\]\s*$/.exec(directive)?.[1]
					: language === "markdown"
						? /^::include\{([^\s{}]+)\}\s*$/.exec(directive)?.[1]
						: language === "latex"
							? /^\\(?:input|include)\{([^{}]+)\}\s*$/.exec(directive)?.[1]
							: language === "restructuredtext" &&
									!/^\s+\S/.test(lines[index + 1]?.slice(indent.length) || "")
								? /^\.\. include::\s+(.+?)\s*$/.exec(directive)?.[1]
								: language === "html"
									? /^<tp-include\s+src="([^"<>]+)"\s*><\/tp-include>\s*$/.exec(
											directive,
										)?.[1]
									: undefined;
			if (
				!path ||
				(language === "markdown" &&
					indent &&
					!/^\s*(?:\d+[.)]|[-+*])\s*$/.test(lines[index - 1] ?? "")) ||
				!/\.(?:html?|md|markdown|adoc|asciidoc|tex|latex|rst)(?:[?#]|$)/i.test(
					path,
				)
			)
				return line;
			let marker = `TPINCLUDE${includes.length}PLACEHOLDER`;
			while (code.includes(marker)) marker += "X";
			includes.push({ marker, path });
			return indent + (language === "html" ? `<p>${marker}</p>` : marker);
		})
		.join("\n");
	return { source, includes };
}

/** Formats an include path as a directive in the target markup language. */
export function markupIncludeDirective(
	path: string,
	language: MarkupLanguage,
): string {
	if (/[\n\r{}"<>]/.test(path))
		throw new Error(`Unsupported include path: ${path}`);
	switch (language) {
		case "asciidoc":
			return `include::${path}[]`;
		case "markdown":
			return `::include{${path}}`;
		case "latex":
			return `\\input{${path}}`;
		case "restructuredtext":
			return `.. include:: ${path}`;
		case "html":
			return `<tp-include src="${path.replaceAll("&", "&amp;")}"></tp-include>`;
	}
}

/** Resolve included files in their own language, then convert to the containing language. */
export async function expandMarkupIncludes(
	code: string,
	language: MarkupLanguage,
	baseURL: string,
	ancestors: readonly string[] = [],
): Promise<string> {
	const { source, includes } = extractMarkupIncludes(code, language);
	if (!includes.length) return code;
	const { convertMarkup, markupLanguageFromPath } = await import(
		"./markup-conversion.js"
	);
	let result = source;
	const packages = new Set<string>();
	const loaded = new Set(
		language === "latex"
			? Array.from(source.matchAll(/^\\usepackage\{([^}]+)\}/gm), (m) =>
					(m[1] ?? "").split(","),
				).flat()
			: [],
	);
	// Converted AsciiDoc blocks must not close an enclosing example block.
	const depth =
		language === "asciidoc"
			? Math.max(
					0,
					...Array.from(code.matchAll(/^={4,}$/gm), (m) => m[0].length),
				)
			: 0;
	for (const [index, include] of includes.entries()) {
		const url = new URL(include.path, baseURL).href;
		if (ancestors.includes(url) || url === baseURL)
			throw new Error(`Circular markup include: ${url}`);
		if (ancestors.length >= 20)
			throw new Error("Markup include nesting exceeds 20 levels");
		const from = markupLanguageFromPath(url);
		const response = await fetch(url);
		if (!response.ok)
			throw new Error(`Unable to include ${url} (${response.status})`);
		const nested = await expandMarkupIncludes(
			await response.text(),
			from,
			url,
			[...ancestors, baseURL],
		);
		const before = source.slice(0, source.indexOf(include.marker)).trimEnd();
		const inList =
			/(?:<li>\s*<p>|\\item|[.*]+ \{blank\}\n\+|(?:^|\n)\s*(?:\d+[.)]|[-*+]))$/.test(
				before,
			);
		let converted = await convertMarkup(nested, from, language, {
			// Markdown list fragments inherit the containing page's resource paths.
			baseURL: from === "markdown" && inList ? baseURL : url,
		});
		if (language === "restructuredtext" && from !== language) {
			// Each separately converted fragment starts numbering its roles at one.
			converted = converted.replace(
				/(\.\. role:: |:)example-([\w-]+)(?=\(|:|\n)/g,
				(_, prefix, role) => `${prefix}example-include-${index}-${role}`,
			);
		}
		if (language === "markdown" || language === "restructuredtext") {
			const prefix = new RegExp(`^([ \\t]*)${include.marker}`, "m").exec(
				result,
			)?.[1];
			if (prefix)
				converted = converted.trimEnd().replace(/\n(?=.)/g, `\n${prefix}`);
		}
		if (from !== language && depth)
			converted = converted.replace(
				/^={4,}$/gm,
				(fence) => "=".repeat(depth) + fence,
			);
		if (language === "latex" && from !== language) {
			// A converted fragment may declare dependencies that belong in the preamble.
			converted = converted.replace(
				/^(?:\\usepackage(?:\[[^\]]*\])?\{[^}]+\}\n)+/,
				(header) => {
					for (const line of header.trim().split("\n")) {
						const names = /^\\usepackage\{([^}]+)\}/.exec(line)?.[1];
						if (!names) {
							if (!source.includes(line)) packages.add(line);
							continue;
						}
						for (const name of names.split(","))
							if (!loaded.has(name)) packages.add(`\\usepackage{${name}}`);
					}
					return "";
				},
			);
		}
		result = result.replace(
			language === "html" ? `<p>${include.marker}</p>` : include.marker,
			() => converted,
		);
	}
	if (!packages.size) return result;
	return result.replace(
		/^(?:\\documentclass[^\n]*\n)?/,
		(start) => `${start}${[...packages].join("\n")}\n`,
	);
}
