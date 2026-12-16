/**
 * @module utilities/markup/collapsible-sections
 * @summary Groups document headings into native disclosures before mounting a page.
 */

const headings = "h1,h2,h3,h4,h5,h6";

/** Keep the original numbered headings, IDs and content for navigation and the TOC. */
export function collapseSections(root: ParentNode, reader?: Element): void {
	const declaration =
		root.querySelector("template[data-tp-collapsible]") ?? reader;
	const selector = declaration?.getAttribute("data-tp-collapsible")?.trim();
	if (!declaration || !selector) return;
	let selected: Set<Element>;
	try {
		selected = new Set(root.querySelectorAll(selector));
	} catch {
		// An invalid selector must leave the page readable.
		return;
	}
	const expanded = declaration.hasAttribute("open");
	// Select before moving nodes so child combinators and exclusions stay stable.
	const targets = [...root.querySelectorAll(headings)].filter((heading) => {
		if (!selected.has(heading)) return false;
		for (
			let parent = heading.parentElement;
			parent && parent !== root;
			parent = parent.parentElement
		) {
			if (
				parent.localName.includes("-") ||
				parent.matches("details,pre,code,nav")
			)
				return false;
		}
		return true;
	});
	for (const heading of targets) {
		const doc = heading.ownerDocument;
		const panel = doc.createElement("details");
		panel.dataset.tpCollapsibleSection = "";
		panel.open = expanded;
		const summary = doc.createElement("summary");
		heading.before(panel);
		panel.append(summary);
		summary.append(heading);
		// Every same-level or higher heading ends a section, even if excluded.
		while (panel.nextSibling) {
			const next = panel.nextSibling;
			if (next.nodeType === 1) {
				const sibling = next as Element;
				// A chapter appendix can start in a separate section wrapper.
				const boundary = sibling.matches("section")
					? sibling.firstElementChild
					: sibling;
				if (
					boundary?.matches(headings) &&
					boundary.nodeName <= heading.nodeName
				)
					break;
			}
			panel.append(next);
		}
	}
}

/** Reveal all enclosing sections before the reader scrolls to an anchor or search hit. */
export function revealSection(target: Element | null | undefined): void {
	for (let node = target?.parentElement; node; node = node.parentElement) {
		if (node.matches("details[data-tp-collapsible-section]"))
			node.setAttribute("open", "");
	}
}
