/**
 * @module components/toolbar/multi-pages-controls
 */

/** Apply the document allowlist to Tools while leaving controller choices independent. */
export function configureDocumentMenus(
	toolbar: HTMLElement,
	commands: string | null,
) {
	const value = commands?.trim() ?? "";
	const selected = value
		? new Set(value.split(",").map((name) => name.trim().toLowerCase()))
		: null;
	const tools = toolbar.querySelector("tp-tools");
	const controls = toolbar.querySelector("tp-control");
	const aliases: Record<string, string> = {
		calc: "calculator",
		postit: "post-it",
		source: "sources",
	};
	const requested = Array.from(
		selected ?? [],
		(name) => aliases[name] ?? name,
	).join(",");
	if (tools) {
		if (selected) tools.setAttribute("available", requested);
		else tools.removeAttribute("available");
		tools.value = requested;
		tools.hidden = !!selected && !selected.has("tools") && !tools.value;
	}
	if (controls) {
		controls.value = requested;
		controls.hidden =
			!!selected &&
			!selected.has("controls") &&
			!selected.has("control") &&
			!controls.value;
	}
	return selected;
}

/** Select document toolbar commands without rebuilding the current page. */
export function updateMultiPagesToolbar(host: HTMLElement): void {
	const toolbar = host.querySelector("tp-toolbar");
	if (!toolbar) return;
	const selected = configureDocumentMenus(
		toolbar,
		host.getAttribute("toolbar"),
	);
	for (const name of ["home", "menu", "search"]) {
		const button = toolbar.querySelector<HTMLElement>(
			`[data-action="${name}"]`,
		);
		if (button) button.hidden = !!selected && !selected.has(name);
	}
	const descriptions: Record<string, [string, string]> = {
		'[data-action="home"]': [
			"Home",
			"Return to the first page of the documentation from any chapter.",
		],
		'[data-action="menu"]': [
			"Menu",
			"Show or hide the table of contents used to choose a page.",
		],
		"tp-tools[section]": [
			"Tools",
			"Choose which document tools appear on the left.",
		],
		"tp-control[section]": [
			"Controllers",
			"Choose which interface controls appear on the right.",
		],
	};
	for (const [selector, [label, description]] of Object.entries(descriptions)) {
		const control = toolbar.querySelector<HTMLElement>(selector);
		if (!control) continue;
		control.dataset.helpLabel = label;
		control.dataset.helpDescription = description;
		control.dataset.helpGroup =
			control.getAttribute("section") === "start"
				? "Toolbar — left"
				: "Toolbar — right";
	}
}

/** Close the general menu initially in portrait and on each transition to portrait. */
export function observeMultiPagesOrientation(host: HTMLElement): () => void {
	const view = host.ownerDocument.defaultView;
	if (!view) return () => {};
	let portrait = false;
	const update = (): void => {
		const next = view.innerHeight > view.innerWidth;
		if (next && !portrait) host.removeAttribute("menu");
		portrait = next;
	};
	update();
	view.addEventListener("resize", update);
	return () => view.removeEventListener("resize", update);
}
