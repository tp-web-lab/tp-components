/**
 * @module utilities/references/references
 * @summary Document scopes, labels and observation for reference components.
 */

import { exerciseTitle } from "./exercise-source.js";

/** Shared document boundaries and observation for references and generated lists. */
const boundary =
	"[data-tp-reference-scope], .tp-markdown-output, .tp-asciidoc-output, .tp-restructuredtext-output, .tp-latex-output, article, main";
/** Selector for generated reference output excluded from subsequent scans. */
export const referenceOutput = "[data-tp-reference-output], tp-tooltip";
let nextId = 0;
/** Returns the nearest reference scope, falling back to the document body. */
export function referenceScope(element: Element): Element {
	return element.closest(boundary) ?? element.ownerDocument.body ?? element;
}
/** Returns the element's ID, assigning a unique one if necessary. */
export function referenceId(element: Element): string {
	if (!element.id) {
		let id: string;
		do {
			id = `tp-reference-${++nextId}`;
		} while (element.ownerDocument.getElementById(id));
		element.id = id;
		element.setAttribute("data-tp-reference-generated-id", "");
	}
	return element.id;
}
/** Derives the display label from numbering metadata, captions or element content. */
export function referenceLabel(element: Element): string {
	const numbered = element.getAttribute("data-tp-numbering-title");
	if (numbered) return numbered;
	for (const name of ["title", "label", "caption", "figcaption"]) {
		const value = element.getAttribute(name)?.trim();
		if (value) return value;
	}
	if (element.localName === "tp-exercise") {
		const list = element.querySelector(":scope > dl");
		const heading =
			element.querySelector(
				":scope > details > summary > [data-tp-exercise-title], :scope > [data-tp-exercise-heading]",
			) ??
			(list && exerciseTitle(list));
		const title = heading?.textContent?.trim().replace(/\s+/g, " ");
		if (title) return title;
	}
	if (element.matches("figcaption, caption"))
		return element.textContent?.trim() ?? "";
	const caption = element
		.querySelector(
			":scope > caption, :scope > figcaption, :scope > figure > figcaption",
		)
		?.textContent?.trim();
	return caption || element.getAttribute("ref")?.trim() || "";
}
/** Resolves the text of a local or global list link. */
export function listEntryLabel(element: Element, list: Element): string {
	if (element.localName === "tp-post-it") {
		const heading = element.getAttribute("heading")?.trim();
		if (heading) return heading;
	}
	if (element.localName === "tp-equanum") {
		const label = element.getAttribute("label")?.trim();
		const number = element.getAttribute("number")?.trim();
		if (label) return number ? `${number} ${label}` : label;
		if (number) {
			const language = list.closest("[lang]")?.getAttribute("lang") ?? "";
			return `${/^fr(?:-|$)/i.test(language) ? "Équation" : "Equation"} (${number})`;
		}
	}
	const label = referenceLabel(element);
	if (!label && element.matches("h1, h2, h3, h4, h5, h6"))
		return element.textContent?.trim().replace(/\s+/g, " ") ?? "";
	return label;
}

/** Finds matching authored elements belonging to this reference scope. */
export function referenceElements(scope: Element, selector: string): Element[] {
	return Array.from(scope.querySelectorAll(selector)).filter(
		(element) =>
			!element.closest(referenceOutput) && referenceScope(element) === scope,
	);
}
const scopes = new WeakMap<
	Element,
	{ observer: MutationObserver; listeners: Set<() => void> }
>();
/** Subscribes to reference changes in the scope and returns an unsubscribe function. */
export function observeReferences(
	element: Element,
	refresh: () => void,
): () => void {
	const scope = referenceScope(element);
	let entry = scopes.get(scope);
	if (!entry) {
		const listeners = new Set<() => void>();
		const observer = new MutationObserver((records) => {
			if (
				records.some((record) => {
					const target =
						record.target instanceof Element
							? record.target
							: record.target.parentElement;
					return target && !target.closest(referenceOutput);
				})
			)
				for (const listener of listeners) listener();
		});
		observer.observe(scope, {
			subtree: true,
			childList: true,
			characterData: true,
			attributes: true,
		});
		entry = { observer, listeners };
		scopes.set(scope, entry);
	}
	entry.listeners.add(refresh);
	return () => {
		entry.listeners.delete(refresh);
		if (!entry.listeners.size) {
			entry.observer.disconnect();
			scopes.delete(scope);
		}
	};
}

/** Copies displayed content without duplicating anchors or source definitions. */
export function referenceContent(element: Element): DocumentFragment {
	const template = element.ownerDocument.createElement("template");
	let source = element;
	if (
		element.localName === "tp-equanum" &&
		element.getAttribute("target")?.startsWith("#")
	) {
		const id = element.getAttribute("target")?.slice(1);
		const found = [...referenceScope(element).querySelectorAll("[id]")].find(
			(node) => node.id === id,
		);
		if (found) source = found;
	}
	// Clone mathematical source without ever copying MathJax's generated SVG tree.
	const copy = (node: Node): Node | null => {
		if (!(node instanceof Element)) return node.cloneNode(true);
		if (node.matches("[data-tp-equanum-generated], script")) return null;
		if (
			source.localName === "tp-glossary" &&
			node.parentElement === source &&
			node.getAttribute("slot") === "label"
		)
			return null;
		const clone = node.cloneNode(false) as Element;
		if (node.localName === "tp-math") {
			let preview: string | null = null;
			if (node === source && element.localName === "tp-equanum") {
				const encoded = element.getAttribute("data-latex-equation-preview");
				try {
					preview = encoded ? decodeURIComponent(encoded) : null;
				} catch {
					/* Keep the target when metadata is malformed. */
				}
			}
			const value =
				preview ??
				node.getAttribute("value") ??
				node.querySelector("script")?.textContent ??
				node
					.querySelector("[data-tp-math-source]")
					?.getAttribute("data-tp-math-source");
			if (value !== null && value !== undefined) {
				clone.setAttribute("value", value);
				clone.removeAttribute("src");
			}
			for (const attribute of [...clone.attributes])
				if (
					attribute.name.startsWith("data-") ||
					attribute.name === "aria-busy"
				)
					clone.removeAttribute(attribute.name);
		} else {
			for (const child of node.childNodes) {
				const copied = copy(child);
				if (copied) clone.append(copied);
			}
		}
		return clone;
	};
	const nodes = source.localName === "tp-math" ? [source] : source.childNodes;
	for (const node of nodes) {
		const copied = copy(node);
		if (copied) template.content.append(copied);
	}

	for (const script of template.content.querySelectorAll("script"))
		script.remove();
	for (const child of template.content.querySelectorAll("[id], [ref]")) {
		child.removeAttribute("id");
		child.removeAttribute("ref");
	}
	return template.content;
}

/** Shared numbering: citation order, with optional explicit positive note numbers. */
export function noteNumbers(scope: Element): Map<string, number> {
	const definitions = referenceElements(scope, "tp-note[ref]");
	const identifiers = new Set(
		definitions
			.map((e) => e.getAttribute("ref"))
			.filter((id): id is string => Boolean(id)),
	);
	const numbers = new Map<string, number>();
	for (const ref of referenceElements(scope, 'tp-ref[href^="^"]')) {
		if (ref.closest("tp-note, tp-biblio, tp-glossary, tp-index")) continue;
		const id = ref.getAttribute("href")?.slice(1) ?? "";
		if (identifiers.has(id) && !numbers.has(id))
			numbers.set(id, numbers.size + 1);
	}
	for (const id of identifiers)
		if (!numbers.has(id)) numbers.set(id, numbers.size + 1);
	for (const definition of definitions) {
		const value = definition.getAttribute("number")?.trim() ?? "";
		const number = Number(value);
		const id = definition.getAttribute("ref");
		if (id && /^\d+$/.test(value) && Number.isSafeInteger(number) && number > 0)
			numbers.set(id, number);
	}
	return numbers;
}
