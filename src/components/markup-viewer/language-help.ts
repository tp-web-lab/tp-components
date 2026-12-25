/** @module components/markup-viewer/language-help */
import type { TpDrawer } from "../drawer/drawer.js";
import "../drawer/drawer.js";
import "../icon-button/icon-button.js";

/** Opt a viewer into a non-modal reference alongside its editor. */
export function configureLanguageHelp(
	viewer: HTMLElement,
	title: string,
	show: () => void,
): void {
	const icon = viewer.querySelector(".tp-markup-viewer-language");
	if (!icon) return;
	const button = document.createElement("tp-icon-button");
	button.className = icon.className;
	button.dataset.role = "language-help";
	button.setAttribute("library", "components");
	button.setAttribute("name", icon.getAttribute("name") ?? "");
	button.setAttribute("label", title);
	button.title = title;
	button.style.setProperty(
		"--tp-icon-button-icon-size",
		icon.getAttribute("size") ?? "1em",
	);
	button.addEventListener("click", show);
	icon.replaceWith(button);
}

const references: Record<string, readonly [string, string][]> = {
	"tp-diagram-viewer": [
		["Pele", "https://pele.run"],
		["Mermaid syntax", "https://mermaid.js.org/intro/syntax-reference.html"],
	],
	"tp-abc-music-viewer": [
		["ABC notation 2.2", "https://abcnotation.com/wiki/abc:standard:v2.2"],
	],
	"tp-lsystem-viewer": [
		[
			"The Algorithmic Beauty of Plants",
			"https://algorithmicbotany.org/papers/#abop",
		],
		["L-systems by Paul Bourke", "https://paulbourke.net/fractals/lsys/"],
	],
	"tp-math-viewer": [
		[
			"LaTeXMath in MathJax",
			"https://treeofmath.github.io/tex-commands-in-mathjax/TeXSyntax.htm#Z",
		],
		["AsciiMath syntax", "https://asciimath.org/#syntax"],
	],
};

const grammars: Record<string, [string, string]> = {
	"tp-metronome-viewer": [
		"Prompt sheet grammar (EBNF)",
		"prompt-sheet-grammar-ebnf",
	],
	"tp-turtle-viewer": [
		"Turtle language and grammar",
		"turtle-language-and-grammar",
	],
	"tp-xy-plot-viewer": ["XY plot grammar (EBNF)", "appendix-ebnf-grammar"],
};

function referenceLinks(tag: string): string {
	const base = "https://tp-web-lab.github.io/tp-components/#/components/";
	const viewer = tag.slice(3);
	const grammar = grammars[tag];
	const links: [string, string][] = [
		[`${tag} documentation`, `${base}${viewer}/index.md`],
	];
	if (grammar) {
		const [label, anchor] = grammar;
		links.push([
			label,
			`${base}${viewer.replace(/-viewer$/, "")}/index.md#${anchor}`,
		]);
	}
	links.push(...(references[tag] ?? []));
	return `<section><h3>References</h3><ul>${links.map(([label, url]) => `<li><a href="${url}" target="_blank" rel="noopener noreferrer">${label}</a></li>`).join("")}</ul></section>`;
}

/** Reuse the drawer and its scroll position until the viewer is rebuilt. */
export function showViewerLanguageHelp(
	viewer: HTMLElement,
	content: string,
): void {
	const button = viewer.querySelector<HTMLElement>(
		'[data-role="language-help"]',
	);
	if (!button) return;
	let drawer = viewer.querySelector<TpDrawer>(
		":scope > tp-drawer[data-language-help]",
	);
	if (!drawer) {
		drawer = document.createElement("tp-drawer") as TpDrawer;
		drawer.dataset.languageHelp = "";
		drawer.label = button.title;
		drawer.width = `var(--${viewer.localName}-language-help-width, min(34rem, 100vw))`;
		drawer.setContent(referenceLinks(viewer.localName) + content);
		viewer.append(drawer);
		drawer.addEventListener("tp-drawer-toggle", () => {
			if (!drawer) return;
			if (!drawer.open && drawer.contains(document.activeElement))
				button.focus();
			drawer.inert = !drawer.open;
		});
	}
	drawer.show();
	drawer
		.querySelector<HTMLElement>("tp-icon-button[data-tp-drawer-close]")
		?.focus();
}
