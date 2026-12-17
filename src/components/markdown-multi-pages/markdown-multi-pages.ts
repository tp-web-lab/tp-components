/**
 * @module components/markdown-multi-pages
 * @summary Multi-page Markdown documentation.
 */

import { BookNumbering } from "../../utilities/book-numbering.js";
import { revealSection } from "../../utilities/collapsible-sections.js";
import {
	bindArchiveButton,
	saveDocumentArchive,
} from "../../utilities/document-archive.js";
import { DocumentHistory } from "../../utilities/document-history.js";
import { initialIntegerAttribute } from "../../utilities/initial-layout.js";
import { preserveReadingHistory } from "../../utilities/multi-pages-reading-history.js";
import { fetchSourceFile } from "../../utilities/source-file.js";
import "../global-listof/global-listof.js";
import {
	clearGlobalListCache,
	type GlobalListPage,
	globalListTarget,
} from "../../utilities/global-listof.js";
// tp-docgen:dependencies:start
/**
 * @tp-dependency tp-base
 * @summary Shared base class for tp-* components.
 */
/**
 * @tp-dependency tp-button
 * @summary Button component that supports native button and link rendering.
 */
/**
 * @tp-dependency tp-calculator
 * @summary Provides a scientific calculator with an editable expression and degree/radian modes.
 */
/**
 * @tp-dependency tp-clock
 * @summary Live clock component with digital or analogic display and date tooltip.
 */
/**
 * @tp-dependency tp-color
 * @summary Brand color preset controller scoped to the containing element.
 */
/**
 * @tp-dependency tp-divider
 * @summary Visual separator for menus, dropdowns, toolbars, and layouts.
 */
/**
 * @tp-dependency tp-drawer
 * @summary Drawer overlay component.
 */
/**
 * @tp-dependency tp-fullscreen
 * @summary Fullscreen controller button.
 */
/**
 * @tp-dependency tp-global-listof
 * @summary Lists labelled elements across the pages of a multi-page document, with links to their pages and anchors.
 */
/**
 * @tp-dependency tp-icon
 * @summary SVG icon component with inline, URL, and registry sources.
 */
/**
 * @tp-dependency tp-icon-button
 * @summary Accessible icon button component.
 */
/**
 * @tp-dependency tp-lang
 * @summary Documentation language selector.
 */
/**
 * @tp-dependency tp-markdown
 * @summary Markdown rendering component.
 */
/**
 * @tp-dependency tp-post-it-editor
 * @summary Creates and edits persistent personal annotations attached to document elements.
 */
/**
 * @tp-dependency tp-screen
 * @summary Responsive page preview in selectable device viewports.
 */
/**
 * @tp-dependency tp-source
 * @summary Source repository link button.
 */
/**
 * @tp-dependency tp-splitter
 * @summary Splitter component with two resizable panels.
 */
/**
 * @tp-dependency tp-textfield
 * @summary Single-line and automatically growing multiline text field.
 */
/**
 * @tp-dependency tp-theme
 * @summary Parent-scoped light/dark/auto theme controller with embedded UI.
 */
/**
 * @tp-dependency tp-toolbar
 * @summary Sticky toolbar with start / center / end sections,
 */
/**
 * @tp-dependency tp-tree
 * @summary Generic tree component for interactive hierarchical editing.
 */
/**
 * @credit tp-utilities https://www.npmjs.com/package/@tp/tp-utilities
 * @summary Shared parsers, games and rendering utilities.
 */
// tp-docgen:dependencies:end

import { followFragment } from "../../utilities/fragment-scroll.js";
import "../button/button.js";
import "../icon/icon.js";
import { updateDocumentLogo } from "../toolbar/document-logo.js";
import { updateDocumentNavbar } from "../toolbar/document-navbar.js";
import {
	observeMultiPagesOrientation,
	updateMultiPagesToolbar,
} from "../toolbar/multi-pages-controls.js";
import "../calculator/calculator.js";
import { type TpComponentStyle, TpRenderable } from "../base/base.js";
import { TpDrawer } from "../drawer/drawer.js";
import {
	DocumentSearch,
	indexedHeading,
} from "../markup-multi-pages/document-search.js";
import { observeCurrentSidebarPage } from "../markup-multi-pages/sidebar-current.js";
import sidebarToolsStyle from "../markup-multi-pages/sidebar-tools.css?inline";
import {
	appendSidebarTools,
	type SidebarTools,
} from "../markup-multi-pages/sidebar-tools.js";
import { TpPostItEditor } from "../post-it-editor/post-it-editor.js";
import "../toolbar/toolbar.js";
import "../icon-button/icon-button.js";
import "../clock/clock.js";
import "../color/color.js";
import "../lang/lang.js";
import "../source/source.js";
import "../fullscreen/fullscreen.js";
import "../screen/screen.js";
import "../theme/theme.js";
import "../tree/tree.js";
import { initialSplitterPosition } from "../splitter/splitter.js";
import "../markdown/markdown.js";
import { resolveTextDirection } from "../../utilities/text-direction.js";
import { renderMarkdownToHtml } from "../markdown/markdown.js";
import type { TpTree } from "../tree/tree.js";
import style from "./markdown-multi-pages.css?inline";
import type {
	TpMarkdownMultiPagesPageLink,
	TpMarkdownMultiPagesTheme,
} from "./markdown-multi-pages.types.js";

const STYLE_ID = "tp-markdown-multi-pages-styles";

function escapeHtml(value: string): string {
	return value
		.replaceAll("&", "&amp;")
		.replaceAll("<", "&lt;")
		.replaceAll(">", "&gt;")
		.replaceAll('"', "&quot;")
		.replaceAll("'", "&#39;");
}

function wrapAsMarkdownCodeBlock(source: string): string {
	const fenceRuns = source.match(/`{3,}/g) ?? [];
	const longestFence = fenceRuns.reduce(
		(max, run) => Math.max(max, run.length),
		2,
	);
	const fence = "`".repeat(longestFence + 1);
	return `${fence}markdown\n${source}\n${fence}`;
}

/**
 * The custom `<tp-markdown-multi-pages>` element presents Markdown documents with navigation between pages.
 *
 * @summary Presents Markdown documents with navigation between pages.
 * @tagname tp-markdown-multi-pages
 * @cssprop [--tp-markdown-multi-pages-sidebar-level=2] Initial expansion depth of the sidebar tree.
 * @cssprop [--tp-markdown-multi-pages-sidebar-position=20%] Initial sidebar width as a percentage of the document layout.
 * @cssprop [--tp-markdown-multi-pages-brand=tp-default] Legacy brand preset name reflected from the brand attribute.
 * @cssprop [--tp-sidebar-expanded-width=unset] Width measured for the expanded navigation sidebar.
 * @attr {string} repository = "/docs" - Root path containing sidebar.md, cover.md and the linked Markdown pages.
 * @keyboard {Mod+K} Opens the documentation search.
 * @attr {string | null} toolbar = null - Comma-separated controls: home, menu, search, zip, code, calc, postit, clock, lang, color, theme, screen, fullscreen. Absent or empty keeps all controls; none hides commands. Updates immediately.
 * @attr {string | null} data-tp-collapsible = null - Heading selector for collapsible sections on every page. A page template overrides this default.
 * @attr {string | null} numbering = null - Shared JSON numbering rules applied in sidebar order. An empty attribute enables the built-in series.
 * @attr {boolean} menu = false - Opens the navigation sidebar when present; the toolbar Menu button toggles this attribute.
 * @attr {string} label = "" - Title displayed in the center of the document toolbar.
 * @attr {string} git = "" - Repository URL assigned to the toolbar source link when the document shell is created. Set before connecting the component.
 * @attr {TpMarkdownMultiPagesTheme} theme = "" - Legacy light, dark or auto property. Attribute-driven styling is currently inactive; use the toolbar theme control.
 * @attr {string} brand = "tp-default" - Legacy brand preset property, such as tp-default. Attribute-driven styling is currently inactive; use the toolbar color control.
 *  @cssprop [--tp-markdown-multi-pages-sidebar-width=12rem] Width of the overlay navigation sidebar on narrow screens, capped at 85% of its container; desktop sizing is controlled by the splitter.
 * @event tp-markdown-multi-pages-page-list-change Emitted after the sidebar links are refreshed and the global list cache is cleared. Read getGlobalListPages() for the current page list.
 * @example
 * <tp-markdown-multi-pages></tp-markdown-multi-pages>
 */
export class TpMarkdownMultiPages extends TpRenderable {
	protected static override readonly componentStyle: TpComponentStyle = [
		{ id: STYLE_ID, cssText: style },
		{ id: "tp-multi-pages-sidebar-tools", cssText: sidebarToolsStyle },
	];

	private toggleMenuAction: () => void | Promise<void> = () => {};

	private goToCoverAction: () => void | Promise<void> = () => {};

	private navigationHistory?: DocumentHistory;
	private get documentHistory(): DocumentHistory {
		this.navigationHistory ??= new DocumentHistory(this, (href) =>
			this.navigate(href),
		);
		return this.navigationHistory;
	}
	/** Navigates to a fragment in the current document while recording the preceding reading position. */
	public navigateToFragment(fragment: string, origin?: HTMLElement): void {
		this.goToCurrentFragment(fragment, origin);
	}
	public static get observedAttributes(): string[] {
		return [
			"logo",
			"logo-href",
			"toolbar",
			"repository",
			"numbering",
			"data-tp-collapsible",
			/*'theme', 'brand',*/ "label",
			"git",
			"menu",
			"langs",
		];
	}

	private sidebarElement: HTMLElement | null = null;
	private stopSidebarTracking: (() => void) | null = null;
	private contentElement: HTMLElement | null = null;
	private currentHref = "";
	private annotations: TpPostItEditor | null = null;
	private calculatorDrawer: TpDrawer | null = null;
	private currentSource = "";
	private readonly bookNumbering = new BookNumbering(this);
	private navigatingHref = "";
	private sourceMode = false;
	private pageLinks: TpMarkdownMultiPagesPageLink[] = [];
	private pageNavigationElement: HTMLElement | null = null;

	private stopFragmentScroll: (() => void) | null = null;

	private stopReadingHistory: (() => void) | null = null;

	private stopOrientationObserver: (() => void) | null = null;

	protected override connectedCallback(): void {
		super.connectedCallback();
		this.classList.add("tp-markdown-multi-pages-host");
		this.render();
		this.stopOrientationObserver?.();
		this.stopOrientationObserver = observeMultiPagesOrientation(this);
		if (this.contentElement) {
			this.annotations = new TpPostItEditor();
			this.annotations.setAttribute("section", "start");
			this.annotations.setTarget(this.contentElement);
			this.querySelector('[data-action="calculator"]')?.after(this.annotations);
		}
		// this.applyBrand();
		this.stopSidebarTracking?.();
		if (this.sidebarElement)
			this.stopSidebarTracking = observeCurrentSidebarPage(
				this,
				this.sidebarElement,
			);
		this.documentSearch?.dispose();
		const search = this.querySelector<HTMLElement>('[data-action="search"]');
		if (search) {
			this.documentSearch = new DocumentSearch(
				this,
				search,
				() => this.repositoryBasePath,
				() => this.pageLinks.filter((page) => this.isRepositoryHref(page.href)),
				(href) => this.goTo(href),
			);
		}
		updateMultiPagesToolbar(this);
		// this.applyTheme();
		this.stopReadingHistory?.();
		this.stopReadingHistory = preserveReadingHistory(this);
		void this.documentHistory;
		void this.initialize();
		window.addEventListener("hashchange", this.handleHashChange);
	}

	public disconnectedCallback(): void {
		this.documentSearch?.dispose();
		this.stopReadingHistory?.();
		this.stopReadingHistory = null;
		this.stopSidebarTracking?.();
		this.stopSidebarTracking = null;
		this.navigationHistory?.disconnect();
		this.navigationHistory = undefined;
		this.stopFragmentScroll?.();
		this.stopFragmentScroll = null;
		this.stopOrientationObserver?.();
		this.stopOrientationObserver = null;
		this.annotations?.dispose();
		this.annotations = null;
		this.calculatorDrawer = null;
		this.contentElement?.removeEventListener("click", this.handleContentClick);
		window.removeEventListener("hashchange", this.handleHashChange);
	}

	protected attributeChangedCallback(name: string): void {
		if (!this.isConnected) return;

		if (name === "toolbar") {
			updateMultiPagesToolbar(this);
			return;
		}

		if (name === "brand") {
			this.applyBrand();
			return;
		}

		if (name === "theme") {
			this.applyTheme();
			return;
		}

		if (name === "numbering" || name === "data-tp-collapsible") {
			this.bookNumbering.reset();
			clearGlobalListCache(this);
			if (this.sidebarElement)
				void this.bookNumbering.numberSidebar(this.sidebarElement);
			if (this.currentHref) void this.navigate(this.currentHref, true);
			return;
		}
		if (name === "repository") {
			void this.initialize();
		}

		if (name === "logo" || name === "logo-href") {
			updateDocumentLogo(
				this.querySelector("tp-toolbar"),
				this.logo,
				this.logoHref,
			);
		}

		if (name === "label") {
			this.applyLabel();
		}

		if (name === "menu") {
			this.applyMenuState();
		}

		if (name === "langs") {
			this.applyLangs();
		}
	}

	public get repository(): string {
		return this.getAttribute("repository") ?? "/docs";
	}

	public set repository(value: string) {
		this.setAttribute("repository", value);
	}

	public get theme(): TpMarkdownMultiPagesTheme {
		const value = this.getAttribute("theme");
		if (value === "dark" || value === "auto") return value;
		return "light";
	}

	public set theme(value: TpMarkdownMultiPagesTheme) {
		this.setAttribute("theme", value);
	}

	public get brand(): string {
		return this.getAttribute("brand") ?? "tp-default";
	}

	public set brand(value: string) {
		this.setAttribute("brand", value);
	}

	/**
	 * Website opened in the current tab when activating the toolbar logo. Defaults to ./ when omitted or empty.
	 * @attr logo-href
	 */
	public get logoHref(): string {
		return this.getAttribute("logo-href")?.trim() || "./";
	}
	public set logoHref(value: string) {
		this.setAttribute("logo-href", value);
	}

	/**
	 * @summary Icon name from the tp library or SVG URL displayed at the start of the toolbar, in a borderless button with a fixed height of 2em and proportional width. Empty hides the logo.
	 * @attr logo
	 * @default ""
	 */
	public get logo(): string {
		return this.getAttribute("logo") ?? "";
	}

	public set logo(value: string) {
		this.setAttribute("logo", value);
	}

	public get label(): string {
		return this.getAttribute("label") ?? "";
	}

	public set label(value: string) {
		this.setAttribute("label", value);
	}

	public get git(): string {
		return this.getAttribute("git") ?? "";
	}

	public set git(value: string) {
		this.setAttribute("git", value);
	}

	/** Comma-separated language codes. The selector is hidden unless at least two distinct codes are declared. */
	public get langs(): string {
		return this.getAttribute("langs") ?? "";
	}

	public set langs(value: string) {
		this.setAttribute("langs", value);
	}

	public get menu(): boolean {
		return this.hasAttribute("menu");
	}

	public set menu(value: boolean) {
		this.toggleAttribute("menu", value);
	}

	private applyLabel(): void {
		const label = this.label;
		const labelElement = this.querySelector(
			".tp-markdown-multi-pages-toolbar-label",
		);
		if (labelElement) {
			labelElement.textContent = label;
		}
	}

	/** Selects toolbar controls; null restores the full default toolbar. */
	public get toolbar(): string | null {
		return this.getAttribute("toolbar");
	}
	public set toolbar(value: string | null) {
		if (value === null) this.removeAttribute("toolbar");
		else this.setAttribute("toolbar", value);
	}

	private applyLangs(): void {
		const langElement = this.querySelector("tp-lang");
		if (langElement instanceof HTMLElement) {
			const langs = [
				...new Set(
					this.langs
						.split(",")
						.map((lang) => lang.trim().toLowerCase())
						.filter(Boolean),
				),
			];
			langElement.setAttribute("langs", langs.join(","));
			langElement.hidden = langs.length < 2;
		}
		this.applyDocumentLocale();
		updateMultiPagesToolbar(this);
	}

	private applyDocumentLocale(): void {
		const lang = this.resolveCurrentLang();
		const dir = resolveTextDirection(lang);

		for (const element of [this.sidebarElement, this.contentElement]) {
			element?.setAttribute("lang", lang);
			element?.setAttribute("dir", dir);
		}
	}

	private resolveCurrentLang(): string {
		const langs = this.langs
			.split(",")
			.map((lang) => lang.trim().toLowerCase())
			.filter((lang) => lang !== "");
		const defaultLang = langs[0] ?? "en";
		const repositoryLang = this.repository
			.split(/[?#]/, 1)[0]
			?.split("/")
			.filter((segment) => segment !== "")
			.at(-1)
			?.toLowerCase();

		if (
			repositoryLang !== undefined &&
			repositoryLang !== defaultLang &&
			langs.includes(repositoryLang)
		) {
			return repositoryLang;
		}

		return defaultLang;
	}

	private async initialize(): Promise<void> {
		void updateDocumentNavbar(
			this.querySelector("tp-toolbar"),
			[`${this.repositoryBasePath}navbar.md`],
			(root) => this.rewriteSidebarLinks(root),
		);
		this.applyDocumentLocale();
		await this.loadSidebar();

		const initialHref = this.hasParentDocument
			? this.documentHistory.currentHref
			: this.readCurrentHref();
		if (initialHref === null || initialHref === "") {
			await this.navigate(this.coverHref);
			return;
		}

		await this.navigate(initialHref);
	}

	protected override render(): void {
		this.innerHTML = `
      <div class="tp-markdown-multi-pages-root">
        <tp-toolbar class="tp-markdown-multi-pages-toolbar" orientation="horizontal" placement="top">
          <tp-icon-button section="start" color="currentColor" data-action="home" name="home" label="Home"></tp-icon-button>
          <tp-icon-button section="start" color="currentColor" data-action="menu" name="menu" label="Menu"></tp-icon-button>
          <tp-icon-button section="start" color="currentColor" data-action="zip"></tp-icon-button>
          <tp-icon-button section="start" color="currentColor" data-action="code" name="code" label="Code"></tp-icon-button>
          <tp-icon-button section="start" color="currentColor" data-action="calculator" name="calculator" library="components" label="Calculator"></tp-icon-button>
          <tp-source section="start" url="${escapeHtml(this.git)}"></tp-source>
          <span class="tp-markdown-multi-pages-toolbar-label" section="center">${escapeHtml(this.label)}</span>
          <span section="end" data-action="search" class="tp-document-search"></span>
          <tp-clock section="end"></tp-clock>
          <tp-lang hidden section="end" langs="${escapeHtml(this.langs)}"></tp-lang>
          <tp-color section="end" data-role="brand"></tp-color>
          <tp-theme section="end"></tp-theme>
          <tp-screen section="end"></tp-screen>
          <tp-fullscreen section="end"></tp-fullscreen>
        </tp-toolbar>
        <tp-splitter class="tp-markdown-multi-pages" axis="horizontal" position="${initialSplitterPosition(this, "--tp-markdown-multi-pages-sidebar-position", "20%")}" storage-key="tp-markdown-multi-pages-sidebar">
          <dl>
            <dt>start</dt>
            <dd class="tp-markdown-multi-pages-sidebar-panel">
              <aside class="tp-markdown-multi-pages-sidebar" data-role="sidebar"></aside>
            </dd>
            <dt>end</dt>
            <dd class="tp-markdown-multi-pages-content-panel">
              <main class="tp-markdown-multi-pages-content" data-role="content" tabindex="0" aria-label="Document content"></main>
            </dd>
          </dl>
        </tp-splitter>
      </div>
    `;
		updateDocumentLogo(
			this.querySelector("tp-toolbar"),
			this.logo,
			this.logoHref,
		);

		this.querySelector('[data-action="calculator"]')?.addEventListener(
			"click",
			() => this.toggleCalculator(),
		);
		this.sidebarElement = this.querySelector('[data-role="sidebar"]');
		this.contentElement = this.querySelector('[data-role="content"]');
		this.applyLangs();
		this.applyInitialSidebarState();
		this.contentElement?.addEventListener("click", this.handleContentClick);

		this.goToCoverAction = () => {
			this.goTo(this.coverHref);
		};
		this.querySelector('[data-action="home"]')?.addEventListener(
			"click",
			() => {
				void this.goToCover();
			},
		);
		this.toggleMenuAction = () => {
			this.menu = !this.menu;
			this.applyMenuState();
		};
		this.querySelector('[data-action="menu"]')?.addEventListener(
			"click",
			() => {
				void this.toggleMenu();
			},
		);
		const archive = this.querySelector<HTMLElement>('[data-action="zip"]');
		if (archive) bindArchiveButton(archive, this);
		this.querySelector('[data-action="code"]')?.addEventListener(
			"click",
			() => {
				void this.toggleSourceMode();
			},
		);
	}

	/** Saves the whole document, including chapters not yet visited, as a ZIP archive. */
	public async saveArchive(): Promise<void> {
		const sources = this.getGlobalListPages().map((page) => page.href);
		sources.push(this.currentHref, this.sidebarHref, this.coverHref);
		await saveDocumentArchive(this, { sources });
	}

	/** Shows or hides the document calculator. */
	toggleCalculator(): void {
		if (!this.calculatorDrawer) {
			const drawer = new TpDrawer();
			drawer.setAttribute("label", "Calculator");
			drawer.setAttribute("placement", "end");
			drawer.setAttribute("width", "min(52rem, 100vw)");
			drawer.dataset.role = "calculator-drawer";
			drawer.setContent(document.createElement("tp-calculator"));
			this.append(drawer);
			this.calculatorDrawer = drawer;
		}
		if (this.calculatorDrawer.hasAttribute("open"))
			this.calculatorDrawer.hide();
		else this.calculatorDrawer.show();
	}

	private applyInitialSidebarState(): void {
		this.applyMenuState();
	}

	private applyMenuState(): void {
		const layout = this.querySelector(".tp-markdown-multi-pages");
		if (layout === null) return;

		layout.toggleAttribute("sidebar-open", this.menu);
	}

	/** Pages available to global lists, in navigation order, without external links. */
	public getGlobalListPages(): GlobalListPage[] {
		const seen = new Set<string>();
		return this.pageLinks
			.filter((page) => {
				if (!this.isRepositoryHref(page.href) || seen.has(page.href))
					return false;
				seen.add(page.href);
				return true;
			})
			.map(({ href, title }) => ({ href, title }));
	}
	/** Creates a route to a page and its local fragment. */
	public globalListHref(href: string): string {
		return `#/${this.stripRepository(href)}`;
	}

	private async loadSidebar(): Promise<void> {
		if (this.sidebarElement === null) return;

		this.bookNumbering.reset();
		clearGlobalListCache(this);
		const source = await this.fetchText(this.sidebarHref);
		if (source === null) {
			this.sidebarElement.innerHTML = "<p>Sidebar not found.</p>";
			this.pageLinks = [];
			return;
		}

		this.pageLinks = this.extractSidebarPageLinksFromMarkdown(source);
		this.sidebarElement.innerHTML = await renderMarkdownToHtml(
			source,
			"/sidebar.md",
		);
		if (this.pageLinks.length === 0) {
			this.pageLinks = this.extractSidebarPageLinks(this.sidebarElement);
		}
		this.wrapSidebarListWithTree(this.sidebarElement);
		this.rewriteSidebarLinks(this.sidebarElement);
		clearGlobalListCache(this);
		void this.bookNumbering.numberSidebar(this.sidebarElement);
		this.dispatchEvent(
			new CustomEvent("tp-markdown-multi-pages-page-list-change"),
		);
	}

	private wrapSidebarListWithTree(root: HTMLElement): void {
		const topLevelLists = Array.from(root.children).filter((child) => {
			return (
				child instanceof HTMLUListElement || child instanceof HTMLOListElement
			);
		});

		const firstList = topLevelLists[0];
		if (
			!(firstList instanceof HTMLUListElement) &&
			!(firstList instanceof HTMLOListElement)
		)
			return;
		const insertionAnchor = firstList;

		const tree = document.createElement("tp-tree");
		tree.className = "tp-markdown-multi-pages-sidebar-tree";
		tree.setAttribute("guides", "");
		tree.setAttribute(
			"level",
			initialIntegerAttribute(
				this,
				"--tp-markdown-multi-pages-sidebar-level",
				2,
				0,
			),
		);
		this.configureSidebarTree(tree);
		for (const list of topLevelLists) {
			tree.append(list);
		}

		const controls = this.createSidebarTreeControls(tree);
		const insertionPoint =
			insertionAnchor instanceof Element &&
			insertionAnchor.parentElement === root
				? insertionAnchor
				: null;
		root.insertBefore(controls, insertionPoint);
		root.insertBefore(tree, insertionPoint);
	}

	private createSidebarTreeControls(tree: TpTree): HTMLElement {
		const controls = document.createElement("div");
		controls.className = "tp-markdown-multi-pages-sidebar-controls";
		this.sidebarTools = appendSidebarTools(controls, tree);
		return controls;
	}

	private configureSidebarTree(tree: TpTree): void {
		tree.setContextMenuConfig({
			globalActions: [],
			getNodeActions: (target) => {
				if (!target.hasChildren) {
					return [];
				}

				return [
					{
						id: "expand",
						label: "Expand",
						disabled: target.expanded,
					},
					{
						id: "collapse",
						label: "Collapse",
						disabled: !target.expanded,
					},
				];
			},
		});
	}

	private async navigate(href: string, force = false): Promise<void> {
		this.stopFragmentScroll?.();
		this.stopFragmentScroll = null;
		const content = this.contentElement;
		if (content === null) return;

		const { href: documentHref, fragment } = this.splitHrefFragment(
			this.resolveDocumentHref(href),
		);
		if (!force && this.currentHref === documentHref && !this.sourceMode) {
			this.scrollToFragment(fragment);
			return;
		}
		if (this.navigatingHref === documentHref) return;

		this.navigatingHref = documentHref;
		this.annotations?.setPage("");
		try {
			const source = await this.fetchText(documentHref);

			if (source === null) {
				await this.renderNotFoundPage(documentHref);
				return;
			}

			const viewer = await this.bookNumbering.prepare(
				this.createMarkdownViewer(documentHref),
				documentHref,
			);
			if (this.navigatingHref !== documentHref) return;
			this.currentHref = documentHref;
			this.currentSource = source;
			this.sourceMode = false;

			content.replaceChildren(viewer);
			this.annotations?.setPage(
				new URL(documentHref, this.ownerDocument.baseURI).href,
			);
			this.renderPageNavigation(documentHref);
			this.scrollToFragmentAfterRender(fragment);
			this.updateCurrentLink(documentHref);
		} finally {
			if (this.navigatingHref === documentHref) {
				this.navigatingHref = "";
			}
		}
	}

	private async renderNotFoundPage(href: string): Promise<void> {
		const content = this.contentElement;
		if (content === null) return;

		const template = await this.fetchText(this.notFoundHref);
		const source =
			template?.replaceAll("{{ href }}", href) ??
			`# Page not found\n\nThe requested page could not be loaded \`${href}\``;

		this.currentHref = href;
		this.currentSource = source;
		this.sourceMode = false;

		const markdownViewer = document.createElement("tp-markdown");
		const inlineScript = document.createElement("script");
		inlineScript.type = "tp/markdown";
		inlineScript.textContent = source;
		markdownViewer.append(inlineScript);
		content.replaceChildren(markdownViewer);
		this.updateCurrentLink(href);
	}

	/** Switches between the document and its editable source. */
	async toggleSourceMode(): Promise<void> {
		const content = this.contentElement;
		if (content === null || this.currentHref === "") return;

		this.sourceMode = !this.sourceMode;
		this.annotations?.setPage("");

		if (this.sourceMode) {
			if (this.currentSource === "") {
				this.currentSource = (await this.fetchText(this.currentHref)) ?? "";
			}
			const markdownViewer = document.createElement("tp-markdown");
			const inlineScript = document.createElement("script");
			inlineScript.type = "tp/markdown";
			inlineScript.textContent = wrapAsMarkdownCodeBlock(this.currentSource);
			markdownViewer.append(inlineScript);
			content.replaceChildren(markdownViewer);
			return;
		}

		content.replaceChildren(
			await this.bookNumbering.prepare(
				this.createMarkdownViewer(this.currentHref),
				this.currentHref,
			),
		);
		this.annotations?.setPage(
			new URL(this.currentHref, this.ownerDocument.baseURI).href,
		);
		this.renderPageNavigation(this.currentHref);
	}

	/** Applies publication numbering before indexing a page's references. */
	public async numberGlobalListPage(
		href: string,
		root: ParentNode,
	): Promise<void> {
		const apply = await this.bookNumbering.forPage(href);
		apply?.(root);
	}

	private createMarkdownViewer(href: string): HTMLElement {
		const markdownViewer = document.createElement("tp-markdown");
		markdownViewer.setAttribute("src", href);
		return markdownViewer;
	}

	private extractSidebarPageLinks(
		root: ParentNode,
	): TpMarkdownMultiPagesPageLink[] {
		const links: TpMarkdownMultiPagesPageLink[] = [];
		const seen = new Set<string>();

		for (const link of root.querySelectorAll<HTMLAnchorElement>("a[href]")) {
			const href = link.getAttribute("href") ?? "";
			if (!this.shouldHandleDocumentHref(href)) continue;

			const { href: resolvedHref } = this.splitHrefFragment(
				this.resolveDocumentHref(href, this.repositoryBasePath),
			);
			if (seen.has(resolvedHref)) continue;

			const title = link.textContent?.replace(/\s+/g, " ").trim() ?? "";
			if (title === "") continue;

			seen.add(resolvedHref);
			links.push({
				href: resolvedHref,
				level: this.readSidebarLinkLevel(link),
				title,
			});
		}

		return links;
	}

	private extractSidebarPageLinksFromMarkdown(
		source: string,
	): TpMarkdownMultiPagesPageLink[] {
		const links: TpMarkdownMultiPagesPageLink[] = [];
		const seen = new Set<string>();
		const linkPattern = /\[([^\]]+)\]\(([^)]+)\)/g;

		for (const line of source.split(/\r?\n/)) {
			for (const match of line.matchAll(linkPattern)) {
				const rawTitle = match[1] ?? "";
				const rawHref = match[2] ?? "";
				if (!this.shouldHandleDocumentHref(rawHref)) continue;

				const { href: resolvedHref } = this.splitHrefFragment(
					this.resolveDocumentHref(rawHref, this.repositoryBasePath),
				);
				if (seen.has(resolvedHref)) continue;

				const title = this.cleanSidebarMarkdownLabel(rawTitle);
				if (title === "") continue;

				seen.add(resolvedHref);
				links.push({
					href: resolvedHref,
					level: this.readSidebarMarkdownLevel(line),
					title,
				});
			}
		}

		return links;
	}

	private cleanSidebarMarkdownLabel(label: string): string {
		return label
			.replace(/[*_~`]/g, "")
			.replace(/<[^>]+>/g, "")
			.replace(/\s+/g, " ")
			.trim();
	}

	private readSidebarMarkdownLevel(line: string): number {
		const indent = line.match(/^\s*/)?.[0].length ?? 0;
		return Math.floor(indent / 2) + 1;
	}

	private readSidebarLinkLevel(link: HTMLAnchorElement): number {
		let level = 0;
		let current: Element | null = link;

		while (current !== null && current !== this.sidebarElement) {
			if (
				current instanceof HTMLUListElement ||
				current instanceof HTMLOListElement
			) {
				level += 1;
			}
			current = current.parentElement;
		}

		return Math.max(level, 1);
	}

	private renderPageNavigation(href: string): void {
		this.pageNavigationElement?.remove();
		this.pageNavigationElement = null;

		const navigation = this.createPageNavigation(href);
		if (navigation === null) {
			return;
		}

		this.pageNavigationElement = navigation;

		const markdown = this.contentElement?.querySelector("tp-markdown");
		if (!(markdown instanceof HTMLElement)) {
			this.contentElement?.append(navigation);
			return;
		}

		if (markdown.hasAttribute("data-tp-markdown-rendered")) {
			this.appendPageNavigationToMarkdown(markdown, navigation);
			return;
		}

		markdown.addEventListener(
			"tp-markdown-rendered",
			() => {
				this.appendPageNavigationToMarkdown(markdown, navigation);
			},
			{ once: true },
		);
	}

	private appendPageNavigationToMarkdown(
		markdown: HTMLElement,
		navigation: HTMLElement,
	): void {
		const output = markdown.querySelector<HTMLElement>(
			":scope > .tp-markdown-output",
		);
		if (output instanceof HTMLElement) {
			output.append(navigation);
			return;
		}

		markdown.append(navigation);
	}

	private createPageNavigation(href: string): HTMLElement | null {
		const { href: currentPageHref } = this.splitHrefFragment(
			this.resolveDocumentHref(href),
		);
		const index = this.pageLinks.findIndex(
			(link) => link.href === currentPageHref,
		);
		if (index === -1) {
			return null;
		}

		const previous = this.pageLinks[index - 1] ?? null;
		const current = this.pageLinks[index] ?? null;
		const next = this.pageLinks[index + 1] ?? null;
		if (current === null || (previous === null && next === null)) {
			return null;
		}

		const toolbar = document.createElement("tp-toolbar");
		toolbar.className = "tp-markdown-multi-pages-page-nav tp-toolbar-embedded";
		toolbar.setAttribute("placement", "bottom");
		toolbar.setAttribute("role", "navigation");
		toolbar.setAttribute("aria-label", "Page navigation");
		toolbar.dataset.helpGroup = "Bottom of page";
		toolbar.dataset.helpOwner = this.localName;

		if (previous)
			toolbar.append(this.createPageNavigationLink(previous, "previous"));
		toolbar.append(this.createPageNavigationTopButton(current));
		if (next) toolbar.append(this.createPageNavigationLink(next, "next"));

		return toolbar;
	}

	private createPageNavigationTopButton(
		page: TpMarkdownMultiPagesPageLink,
	): HTMLElement {
		const button = document.createElement("tp-button");
		button.setAttribute("section", "center");
		button.setAttribute("type", "button");
		button.setAttribute("outlined", "");
		button.setAttribute("variant", "brand");
		button.className = "tp-markdown-multi-pages-page-nav-link";
		button.dataset.direction = "top";
		button.dataset.helpLabel = "Top of page";
		button.dataset.helpDescription = "Scroll to the top of the current page.";
		button.addEventListener("click", () => {
			this.scrollToTop();
		});

		button.setAttribute("aria-label", `Top of page: ${page.title}`);
		const icon = document.createElement("tp-icon");
		icon.setAttribute("name", "top");
		icon.setAttribute("aria-hidden", "true");
		button.append(icon, ` ${page.title}`);
		return button;
	}

	private createPageNavigationLink(
		page: TpMarkdownMultiPagesPageLink,
		direction: "previous" | "next",
	): HTMLElement {
		const link = document.createElement("tp-button");
		link.setAttribute("section", direction === "previous" ? "start" : "end");
		link.setAttribute("outlined", "");
		link.setAttribute("variant", "brand");
		link.setAttribute("href", `#/${this.stripRepository(page.href)}`);
		link.className = "tp-markdown-multi-pages-page-nav-link";
		link.dataset.direction = direction;
		link.dataset.helpLabel =
			direction === "previous" ? "Previous page" : "Next page";
		link.dataset.helpDescription =
			direction === "previous"
				? "Open the previous page."
				: "Open the next page.";

		const icon = document.createElement("tp-icon");
		icon.setAttribute("name", direction);
		icon.setAttribute("aria-hidden", "true");
		if (direction === "previous") link.append(icon, ` ${page.title}`);
		else link.append(`${page.title} `, icon);
		return link;
	}

	private rewriteSidebarLinks(root: ParentNode): void {
		for (const link of root.querySelectorAll<HTMLElement>(
			"a[href], tp-button[href], tp-icon-button[href]",
		)) {
			if (link.matches("a") && link.closest("tp-button, tp-icon-button"))
				continue;
			const href = link.getAttribute("href") ?? "";
			if (href === "" || !this.shouldHandleDocumentHref(href)) continue;
			const resolved = this.resolveDocumentHref(href, this.repositoryBasePath);
			link.setAttribute("href", `#/${this.stripRepository(resolved)}`);

			link.addEventListener("click", (event) => {
				if (
					event.defaultPrevented ||
					event.button !== 0 ||
					event.ctrlKey ||
					event.metaKey ||
					event.shiftKey ||
					event.altKey ||
					link.hasAttribute("download") ||
					(link.getAttribute("target") &&
						link.getAttribute("target") !== "_self")
				)
					return;
				event.preventDefault();
				this.goTo(resolved, this.repositoryBasePath);
			});
		}
	}

	private updateCurrentLink(href: string): void {
		const normalized = this.resolveDocumentHref(href);
		for (const link of this.querySelectorAll<HTMLAnchorElement>(
			".tp-markdown-multi-pages-sidebar a[href]",
		)) {
			const linkHref = this.resolveDocumentHref(
				link.getAttribute("href") ?? "",
			);
			if (linkHref === normalized) {
				link.setAttribute("aria-current", "page");
			} else {
				link.removeAttribute("aria-current");
			}
		}
	}

	private goTo(href: string, baseHref = this.currentHref): void {
		const resolved = this.resolveDocumentHref(href, baseHref);
		const hash = `#/${this.stripRepository(resolved)}`;
		this.documentHistory.go(
			resolved,
			this.currentHref || this.coverHref,
			this.hasParentDocument ? undefined : hash,
		);
	}

	private goToCurrentFragment(fragment: string, origin?: HTMLElement): void {
		const current = this.currentHref || this.coverHref;
		const { href } = this.splitHrefFragment(current);
		const resolved = `${href}${fragment}`;
		this.documentHistory.go(
			resolved,
			current,
			this.hasParentDocument
				? undefined
				: `#/${this.stripRepository(href)}${fragment}`,
			origin,
		);
	}

	private handleHashChange = (): void => {
		if (this.navigationHistory?.consumeHashChange()) return;
		if (this.hasParentDocument) return;
		const href = this.readCurrentHref();
		if (href === null || href === "") {
			void this.navigate(this.coverHref);
			return;
		}
		void this.navigate(href);
	};

	private handleContentClick = (event: MouseEvent): void => {
		if (
			event.defaultPrevented ||
			event.button !== 0 ||
			event.metaKey ||
			event.ctrlKey ||
			event.shiftKey ||
			event.altKey
		) {
			return;
		}

		const target = event.target;
		if (!(target instanceof Element)) return;

		const link = target.closest<HTMLAnchorElement>("a[href]");
		if (
			link === null ||
			this.contentElement === null ||
			!this.contentElement.contains(link)
		) {
			return;
		}

		const owner = link.closest(
			".tp-markdown-multi-pages-host, .tp-markup-multi-pages-host",
		);
		if (owner && owner !== this) return;
		const href = link.getAttribute("href") ?? "";
		if (this.isHashOnlyHref(href)) {
			event.preventDefault();
			this.goToCurrentFragment(href);
			return;
		}

		if (!this.shouldHandleDocumentLink(link, href)) return;

		event.preventDefault();
		this.goTo(href, this.currentHref);
	};

	/** Embedded guides navigate locally instead of consuming their parent's route. */
	private get hasParentDocument(): boolean {
		return !!this.parentElement?.closest(
			".tp-markdown-multi-pages-host, .tp-markup-multi-pages-host",
		);
	}

	private readCurrentHref(): string | null {
		if (this.hasParentDocument) return null;
		if (!window.location.hash.startsWith("#/")) return null;
		return this.normalizeHref(window.location.hash.slice(2));
	}

	private resolveDocumentHref(
		href: string,
		baseHref = this.repositoryBasePath,
	): string {
		const markdownHref = href.replace(/\.html(?=($|[#?]))/i, ".md");
		const relativeHref = this.resolveRelativeHref(markdownHref, baseHref);
		const { href: relativePath, fragment } =
			this.splitHrefFragment(relativeHref);
		const normalizedHref = this.normalizeHref(relativePath);
		const repository = this.normalizeHref(this.repositoryBasePath);

		if (markdownHref.startsWith("/") && !this.isRepositoryHref(markdownHref)) {
			return relativeHref;
		}

		if (normalizedHref === repository)
			return `${this.repositoryBasePath}${fragment}`;
		if (normalizedHref.startsWith(`${repository}/`))
			return `/${normalizedHref}${fragment}`;

		return `${this.repositoryBasePath}${normalizedHref}${fragment}`;
	}

	private stripRepository(href: string): string {
		const { href: path, fragment } = this.splitHrefFragment(href);
		const normalizedHref = this.normalizeHref(path);
		const repository = this.normalizeHref(this.repositoryBasePath);

		if (normalizedHref === repository) return fragment === "" ? "" : fragment;
		if (normalizedHref.startsWith(`${repository}/`)) {
			return `${normalizedHref.slice(repository.length + 1)}${fragment}`;
		}
		return `${normalizedHref}${fragment}`;
	}

	private normalizeHref(href: string): string {
		return href
			.replace(/^#\//, "")
			.replace(/^\.\//, "")
			.replace(/^\/+/, "")
			.replace(/\/+$/, "");
	}

	private async fetchText(href: string): Promise<string | null> {
		try {
			const response = await fetchSourceFile(href, { cache: "no-store" });
			if (!response.ok) return null;
			const source = await response.text();
			if (this.isHtmlFallbackResponse(href, response, source)) return null;
			return source;
		} catch {
			return null;
		}
	}

	private isHtmlFallbackResponse(
		href: string,
		response: Response,
		source: string,
	): boolean {
		const path = href.split(/[?#]/, 1)[0] ?? href;
		if (!path.toLowerCase().endsWith(".md")) return false;

		const contentType = response.headers?.get("content-type") ?? "";
		if (!contentType.toLowerCase().includes("text/html")) return false;

		return /<(?:!doctype\s+html|html|head|body)\b/i.test(source);
	}

	private isExternalHref(href: string): boolean {
		return (
			/^(?:[a-z][a-z\d+.-]*:)?\/\//i.test(href) ||
			/^[a-z][a-z\d+.-]*:/i.test(href)
		);
	}

	private shouldHandleDocumentLink(
		link: HTMLAnchorElement,
		href: string,
	): boolean {
		if (!this.shouldHandleDocumentHref(href)) return false;

		if (link.hasAttribute("download")) return false;

		const target = link.getAttribute("target");
		return target === null || target === "" || target === "_self";
	}

	private shouldHandleDocumentHref(href: string): boolean {
		if (href === "" || this.isHashOnlyHref(href) || this.isExternalHref(href)) {
			return false;
		}

		return !href.startsWith("/") || this.isRepositoryHref(href);
	}

	private isHashOnlyHref(href: string): boolean {
		return href.startsWith("#") && !href.startsWith("#/");
	}

	private resolveRelativeHref(href: string, baseHref: string): string {
		if (
			href.startsWith("/") ||
			href.startsWith("#/") ||
			this.isHashOnlyHref(href) ||
			this.isExternalHref(href)
		) {
			return href;
		}

		const basePath = baseHref.split(/[?#]/, 1)[0] ?? this.repositoryBasePath;
		const url = new URL(href, `https://tp.local${basePath}`);

		return `${url.pathname}${url.search}${url.hash}`;
	}

	private splitHrefFragment(href: string): { href: string; fragment: string } {
		const index = href.indexOf("#", href.startsWith("#/") ? 2 : 0);
		if (index === -1) {
			return { href, fragment: "" };
		}

		return {
			href: href.slice(0, index),
			fragment: href.slice(index),
		};
	}

	private scrollToFragmentAfterRender(fragment: string): void {
		if (fragment === "") return;

		const markdown = this.contentElement?.querySelector("tp-markdown");
		if (!(markdown instanceof HTMLElement)) {
			this.scrollToFragment(fragment);
			return;
		}

		markdown.addEventListener(
			"tp-markdown-rendered",
			() => {
				this.scrollToFragment(fragment);
			},
			{ once: true },
		);
	}

	private scrollToFragment(fragment: string): void {
		if (fragment === "") return;

		const id = decodeURIComponent(fragment.slice(1));
		const target =
			indexedHeading(this.contentElement, id) ??
			globalListTarget(this.contentElement, id) ??
			this.contentElement?.querySelector<HTMLElement>(
				`#${this.escapeCssIdentifier(id)}`,
			);
		revealSection(target);
		this.stopFragmentScroll?.();
		target?.scrollIntoView?.({ block: "start" });
		this.stopFragmentScroll =
			target && this.contentElement
				? followFragment(this.contentElement, target)
				: null;
	}

	private escapeCssIdentifier(value: string): string {
		return typeof CSS !== "undefined" && typeof CSS.escape === "function"
			? CSS.escape(value)
			: value.replace(/[^a-zA-Z0-9_-]/g, "\\$&");
	}

	private isRepositoryHref(href: string): boolean {
		const normalizedHref = this.normalizeHref(href);
		const repository = this.normalizeHref(this.repositoryBasePath);

		return (
			normalizedHref === repository ||
			normalizedHref.startsWith(`${repository}/`)
		);
	}

	private applyTheme(): void {
		const theme = this.theme;

		if (this.getAttribute("theme") !== theme) {
			this.setAttribute("theme", theme);
		}

		const root = this.querySelector<HTMLElement>(".tp-markdown-multi-pages");
		if (root !== null) {
			root.dataset.theme = theme;
		}
	}

	private applyBrand(): void {
		this.style.setProperty("--tp-markdown-multi-pages-brand", this.brand);
		const input = this.querySelector<HTMLInputElement>('[data-role="brand"]');
		if (input !== null) {
			input.value = this.brand;
		}
	}

	private get repositoryBasePath(): string {
		const normalizedRepository = this.normalizeHref(this.repository);
		return normalizedRepository === "" ? "/" : `/${normalizedRepository}/`;
	}

	private get sidebarHref(): string {
		return `${this.repositoryBasePath}sidebar.md`;
	}

	private get coverHref(): string {
		return `${this.repositoryBasePath}cover.md`;
	}

	private get notFoundHref(): string {
		return `${this.repositoryBasePath}page-not-found.md`;
	}

	/** Navigates to the introduction using the document history. */
	async goToCover(): Promise<void> {
		await this.goToCoverAction();
	}

	private documentSearch?: DocumentSearch;

	/** Opens or closes the toolbar search for pages and sections (Ctrl/Cmd+K). */
	public toggleDocumentSearch(): void {
		this.documentSearch?.toggle();
	}

	private sidebarTools: SidebarTools | undefined;
	/** Widens the table of contents or restores its previous width. */
	public toggleSidebarWidth(): void {
		this.sidebarTools?.toggleWidth();
	}
	/** Shows or hides the table-of-contents search field, clearing the query when hidden. */
	public toggleSidebarSearch(): void {
		this.sidebarTools?.toggleSearch();
	}

	/** Reveals the previous title matching the sidebar search, wrapping to the last. */
	public previousSidebarSearchResult(): void {
		this.sidebarTools?.previousResult();
	}

	/** Reveals the next title matching the sidebar search, wrapping to the first. */
	public nextSidebarSearchResult(): void {
		this.sidebarTools?.nextResult();
	}

	/** Scrolls the current page to its beginning. */
	public scrollToTop(): void {
		this.contentElement?.scrollTo({ top: 0, behavior: "smooth" });
	}

	/** Shows or hides the navigation sidebar. */
	async toggleMenu(): Promise<void> {
		await this.toggleMenuAction();
	}

	/** Opens the preceding page in the navigation order. */
	previousPage(): void {
		const { href } = this.splitHrefFragment(
			this.resolveDocumentHref(this.currentHref),
		);
		const index = this.pageLinks.findIndex((link) => link.href === href);
		const page = index > 0 ? this.pageLinks[index - 1] : undefined;
		if (page) this.goTo(page.href);
	}

	/** Opens the following page in the navigation order. */
	nextPage(): void {
		const { href } = this.splitHrefFragment(
			this.resolveDocumentHref(this.currentHref),
		);
		const index = this.pageLinks.findIndex((link) => link.href === href);
		const page = index >= 0 ? this.pageLinks[index + 1] : undefined;
		if (page) this.goTo(page.href);
	}
}

if (!customElements.get("tp-markdown-multi-pages")) {
	customElements.define("tp-markdown-multi-pages", TpMarkdownMultiPages);
}
