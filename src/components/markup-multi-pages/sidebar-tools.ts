/**
 * @module components/markup-multi-pages/sidebar-tools
 */

import "../textfield/textfield.js";
import type { TpTree } from "../tree/tree.js";

/** Commands for adjusting the contents panel and searching its tree. */
export interface SidebarTools {
	/** Fits the navigation pane to its contents or restores its previous width. */
	toggleWidth(): void;
	/** Shows the heading search field or clears and hides it. */
	toggleSearch(): void;
	/** Reveals the preceding matching title, wrapping to the last. */
	previousResult(): void;
	/** Reveals the following matching title, wrapping to the first. */
	nextResult(): void;
}

function measureTreeWidth(tree: TpTree, container: HTMLElement): number {
	// Measure every title, including collapsed descendants, without changing the live tree.
	const clone = tree.cloneNode(true) as TpTree;
	clone.setAttribute("aria-hidden", "true");
	clone.setAttribute("inert", "");
	clone.style.cssText =
		"position:fixed;inset-inline-start:-100000px;visibility:hidden;inline-size:max-content;max-inline-size:none;white-space:nowrap";
	for (const node of clone.querySelectorAll("[id]")) node.removeAttribute("id");
	for (const item of clone.querySelectorAll("li"))
		item.setAttribute("data-expanded", "true");
	container.append(clone);
	clone.expandAll();
	const width = Math.ceil(clone.getBoundingClientRect().width);
	clone.remove();
	return width;
}

/** Shared navigation tools for both multi-page implementations. */
export function appendSidebarTools(
	controls: HTMLElement,
	tree: TpTree,
	localNav?: HTMLElement,
): SidebarTools {
	controls.dataset.helpGroup = "Table of contents";
	const button = (
		name: string,
		label: string,
		target: HTMLElement = controls,
	) => {
		const element = document.createElement("tp-icon-button");
		element.name = name;
		element.setAttribute("label", label);
		element.setAttribute("title", label);
		target.append(element);
		return element;
	};
	const expandButton = button("arrow-expand-vertical", "Expand all");
	expandButton.dataset.helpDescription =
		"Reveal every nested heading in the table of contents.";
	expandButton.addEventListener("click", () => tree.expandAll());
	const collapseButton = button("arrow-collapse-vertical", "Collapse all");
	collapseButton.dataset.helpDescription =
		"Fold every branch to show only the top-level entries.";
	collapseButton.addEventListener("click", () => tree.collapseAll());
	let originalPosition: string | null = null;
	const widthButton = button(
		"arrow-expand-horizontal",
		"Widen table of contents",
	);
	widthButton.dataset.helpDescription =
		"Widen the sidebar to read long titles; click again to restore its previous width.";
	widthButton.setAttribute("aria-pressed", "false");
	const toggleSplitterWidth = () => {
		const sidebar = tree.closest<HTMLElement>('[data-role="sidebar"]');
		const splitter = sidebar?.closest("tp-splitter");
		if (!sidebar || !splitter) return false;
		if (originalPosition !== null) {
			splitter.position = originalPosition;
			originalPosition = null;
			sidebar.removeAttribute("data-tp-sidebar-wide");
			sidebar.style.removeProperty("--tp-sidebar-expanded-width");
		} else {
			originalPosition = splitter.position;
			const needed = measureTreeWidth(tree, sidebar) + 48;
			const total = splitter.getBoundingClientRect().width;
			const current = sidebar.getBoundingClientRect().width;
			if (total > 0)
				splitter.position = `${Math.min(90, (Math.max(current, needed) / total) * 100)}%`;
			sidebar.style.setProperty("--tp-sidebar-expanded-width", `${needed}px`);
			sidebar.setAttribute("data-tp-sidebar-wide", "");
		}
		return originalPosition !== null;
	};
	const toggleLocalWidth = (nav: HTMLElement) => {
		const wide = nav.toggleAttribute("data-tp-sidebar-wide");
		if (wide) {
			nav.style.setProperty(
				"--tp-sidebar-expanded-width",
				`${measureTreeWidth(tree, nav)}px`,
			);
		} else {
			nav.style.removeProperty("--tp-sidebar-expanded-width");
		}
		return wide;
	};
	const toggleWidth = () => {
		const expanded = localNav
			? toggleLocalWidth(localNav)
			: toggleSplitterWidth();
		widthButton.name = expanded
			? "arrow-collapse-horizontal"
			: "arrow-expand-horizontal";
		const label = expanded
			? "Restore table of contents width"
			: "Widen table of contents";
		widthButton.setAttribute("label", label);
		widthButton.setAttribute("title", label);
		widthButton.setAttribute("aria-pressed", String(expanded));
	};
	widthButton.addEventListener("click", toggleWidth);
	const searchButton = button("search", "Search table of contents");
	searchButton.dataset.helpDescription =
		"Show or hide a title search field. Matches are highlighted in the table of contents without changing the current page.";
	controls.prepend(searchButton);
	searchButton.setAttribute("aria-expanded", "false");
	const search = document.createElement("div");
	search.setAttribute("data-tp-sidebar-search", "");
	search.hidden = true;
	const field = document.createElement("tp-textfield");
	field.setAttribute("label", "Search table of contents");
	field.setAttribute("clearable", "");
	const status = document.createElement("span");
	status.setAttribute("role", "status");
	search.append(field, status);
	controls.append(search);
	const normalize = (value: string) =>
		value.normalize("NFD").replace(/\p{M}/gu, "").toLocaleLowerCase().trim();
	let matches: HTMLElement[] = [];
	let active = -1;
	const expandParents = (row: HTMLElement) => {
		let parent = row.closest("li")?.parentElement?.closest("li");
		while (parent && tree.contains(parent)) {
			tree.expandNode(parent);
			parent = parent.parentElement?.closest("li");
		}
	};
	let current: HTMLElement | undefined;
	const actions = document.createElement("span");
	actions.dataset.tpSidebarActions = "";
	actions.hidden = true;
	const reveal = () => {
		const match = matches[active];
		if (!localNav) {
			current?.removeAttribute("data-tp-sidebar-current");
			current = match;
			current?.setAttribute("data-tp-sidebar-current", "");
			actions.hidden = matches.length < 2;
			if (matches.length > 1)
				status.textContent = `Result ${active + 1} of ${matches.length}`;
		}
		const sidebar =
			localNav ?? tree.closest<HTMLElement>('[data-role="sidebar"]');
		if (!match || !sidebar) return;
		expandParents(match);
		// Scroll only the navigation panel and leave room for its sticky search controls.
		const top =
			sidebar.scrollTop +
			match.getBoundingClientRect().top -
			sidebar.getBoundingClientRect().top -
			controls.getBoundingClientRect().height -
			12;
		sidebar.scrollTop = Math.max(0, top);
	};
	const move = (step: number) => {
		if (!matches.length) return;
		active = (active + step + matches.length) % matches.length;
		reveal();
	};
	const previousResult = () => move(-1);
	const nextResult = () => move(1);
	if (!localNav) {
		const results = document.createElement("div");
		results.dataset.tpSidebarResults = "";
		results.append(status, actions);
		search.append(results);
		button("arrow-up", "Previous result", actions).addEventListener(
			"click",
			previousResult,
		);
		button("arrow-down", "Next result", actions).addEventListener(
			"click",
			nextResult,
		);
	}
	const update = () => {
		const query = normalize(field.value);
		matches = [];
		for (const row of tree.querySelectorAll<HTMLElement>(
			"[data-tp-tree-row]",
		)) {
			const copy = row.cloneNode(true) as HTMLElement;
			copy.querySelector("[data-tp-tree-toggle]")?.remove();
			const matched =
				query !== "" && normalize(copy.textContent ?? "").includes(query);
			row.toggleAttribute("data-tp-sidebar-match", matched);
			if (!matched) continue;
			matches.push(row);
			expandParents(row);
		}
		active = matches.length ? 0 : -1;
		status.textContent = query
			? `${matches.length} result${matches.length === 1 ? "" : "s"}`
			: "";
		status.toggleAttribute(
			"data-tp-sidebar-no-results",
			query !== "" && matches.length === 0,
		);
		reveal();
	};
	field.addEventListener("input", update);
	const toggleSearch = () => {
		search.hidden = !search.hidden;
		searchButton.setAttribute("aria-expanded", String(!search.hidden));
		if (search.hidden) {
			field.value = "";
			update();
		} else field.querySelector("input")?.focus();
	};
	searchButton.addEventListener("click", toggleSearch);
	field.addEventListener("keydown", (event) => {
		if (event.key === "Escape") {
			event.preventDefault();
			search.hidden = true;
			field.value = "";
			update();
			searchButton.setAttribute("aria-expanded", "false");
			searchButton.querySelector("button")?.focus();
		} else if (event.key === "Enter" && matches.length) {
			event.preventDefault();
			nextResult();
		}
	});
	return { toggleWidth, toggleSearch, previousResult, nextResult };
}
