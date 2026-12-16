/** @module utilities/markup/exercise-source */
import { renderMarkupSource } from "./render-markup-source.js";
import { fetchSourceFile } from "./source-file.js";

/** Reads an exercise without connecting its interactive components. */
export async function loadExerciseDefinition(
	url: URL,
	signal?: AbortSignal,
): Promise<HTMLDListElement> {
	const extension = url.pathname.split(".").pop()?.toLowerCase() ?? "";
	if (
		![
			"html",
			"htm",
			"md",
			"markdown",
			"tex",
			"latex",
			"rst",
			"rest",
			"adoc",
			"asciidoc",
		].includes(extension)
	)
		throw new Error(
			"Expected an HTML, Markdown, LaTeX, reStructuredText or AsciiDoc file.",
		);
	const response = await fetchSourceFile(url.href, { signal });
	if (!response.ok) throw new Error(`HTTP ${response.status}`);
	const source = await response.text();
	signal?.throwIfAborted();
	const base = new URL(response.url || url.href);
	const html = await renderMarkupSource(source, base, extension);
	signal?.throwIfAborted();
	const template = document.createElement("template");
	template.innerHTML = html;
	const list = template.content.querySelector("dl");
	if (!list) throw new Error("Exercise source must contain a definition list.");
	list.setAttribute("data-tp-source", base.href);
	for (const element of list.querySelectorAll(
		"img[src], video[src], audio[src], source[src], a[href], video[poster]",
	)) {
		for (const name of ["src", "href", "poster"]) {
			const value = element.getAttribute(name);
			if (value && !value.startsWith("#"))
				element.setAttribute(name, new URL(value, base).href);
		}
	}
	return list;
}

const prepared = new WeakMap<
	Element,
	{ url: string; list: HTMLDListElement; title: Element; heading: Element }
>();

/** Reuses the definition read before publication numbering. */
export function preparedExercise(
	host: Element,
	url: URL,
): HTMLDListElement | undefined {
	const definition = prepared.get(host);
	prepared.delete(host);
	if (!definition) return;
	definition.title.append(...definition.heading.childNodes);
	definition.heading.remove();
	return definition.url === url.href ? definition.list : undefined;
}

/** Expose only exercise titles to page numbering and reference indexing. */
export async function prepareExerciseTitles(
	root: ParentNode,
	base: string,
	visible = false,
): Promise<void> {
	await Promise.all(
		Array.from(root.querySelectorAll("tp-exercise[src]"), async (host) => {
			const src = host.getAttribute("src")?.trim();
			if (!src) return;
			try {
				const url = new URL(src, base);
				const list = await loadExerciseDefinition(url);
				const title = exerciseTitle(list);
				if (!title) return;
				const heading = host.ownerDocument.createElement("span");
				heading.setAttribute("data-tp-exercise-heading", "");
				heading.append(...title.childNodes);
				if (visible) {
					prepared.set(host, { url: url.href, list, title, heading });
				}
				host.prepend(heading);
			} catch {
				// A missing exercise is reported by the component when its page opens.
			}
		}),
	);
}

/** Finds the exercise title without matching a nested question's title. */
export function exerciseTitle(list: Element): Element | undefined {
	const term = Array.from(list.children).find(
		(child) =>
			child.localName === "dt" &&
			child.textContent?.trim().toLowerCase() === "title",
	);
	const value = term?.nextElementSibling;
	return value?.localName === "dd" ? value : undefined;
}
