/** @module utilities/document-target */
type DocumentTarget = HTMLElement & {
	toggleSource?: () => Promise<void>;
	toggleSourceMode?: () => Promise<void>;
	saveArchive?: () => Promise<void>;
};
/** Resolve a document command at activation time, including late-mounted targets. */
export function documentTarget(host: HTMLElement): DocumentTarget {
	const selector = host.getAttribute("for")?.trim();
	if (selector) {
		try {
			const target = host.ownerDocument.querySelector<HTMLElement>(selector);
			if (target) return target;
		} catch {
			return host.ownerDocument.body;
		}
	}
	for (let parent = host.parentElement; parent; parent = parent.parentElement) {
		if (
			parent.localName.endsWith("-multi-pages") ||
			parent.localName.endsWith("-multi-slides") ||
			parent.localName.endsWith("-single-page")
		)
			return parent;
	}
	return host.ownerDocument.body;
}
