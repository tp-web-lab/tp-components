/**
 * @module components/markdown-multi-pages
 * @summary Multi-page Markdown documentation.
 */
import "../global-listof/global-listof.js";
import { type GlobalListPage } from "../../utilities/global-listof.js";
import "../button/button.js";
import "../icon/icon.js";
import "../calculator/calculator.js";
import { type TpComponentStyle, TpRenderable } from "../base/base.js";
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
import "../markdown/markdown.js";
import type { TpMarkdownMultiPagesTheme } from "./markdown-multi-pages.types.js";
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
export declare class TpMarkdownMultiPages extends TpRenderable {
    protected static readonly componentStyle: TpComponentStyle;
    private toggleMenuAction;
    private goToCoverAction;
    private navigationHistory?;
    private get documentHistory();
    /** Navigates to a fragment in the current document while recording the preceding reading position. */
    navigateToFragment(fragment: string, origin?: HTMLElement): void;
    static get observedAttributes(): string[];
    private sidebarElement;
    private stopSidebarTracking;
    private contentElement;
    private currentHref;
    private annotations;
    private calculatorDrawer;
    private currentSource;
    private readonly bookNumbering;
    private navigatingHref;
    private sourceMode;
    private pageLinks;
    private pageNavigationElement;
    private stopFragmentScroll;
    private stopReadingHistory;
    private stopOrientationObserver;
    protected connectedCallback(): void;
    disconnectedCallback(): void;
    protected attributeChangedCallback(name: string): void;
    get repository(): string;
    set repository(value: string);
    get theme(): TpMarkdownMultiPagesTheme;
    set theme(value: TpMarkdownMultiPagesTheme);
    get brand(): string;
    set brand(value: string);
    /**
     * Website opened in the current tab when activating the toolbar logo. Defaults to ./ when omitted or empty.
     * @attr logo-href
     */
    get logoHref(): string;
    set logoHref(value: string);
    /**
     * @summary Icon name from the tp library or SVG URL displayed at the start of the toolbar, in a borderless button with a fixed height of 2em and proportional width. Empty hides the logo.
     * @attr logo
     * @default ""
     */
    get logo(): string;
    set logo(value: string);
    get label(): string;
    set label(value: string);
    get git(): string;
    set git(value: string);
    /** Comma-separated language codes. The selector is hidden unless at least two distinct codes are declared. */
    get langs(): string;
    set langs(value: string);
    get menu(): boolean;
    set menu(value: boolean);
    private applyLabel;
    /** Selects toolbar controls; null restores the full default toolbar. */
    get toolbar(): string | null;
    set toolbar(value: string | null);
    private applyLangs;
    private applyDocumentLocale;
    private resolveCurrentLang;
    private initialize;
    protected render(): void;
    /** Saves the whole document, including chapters not yet visited, as a ZIP archive. */
    saveArchive(): Promise<void>;
    /** Shows or hides the document calculator. */
    toggleCalculator(): void;
    private applyInitialSidebarState;
    private applyMenuState;
    /** Pages available to global lists, in navigation order, without external links. */
    getGlobalListPages(): GlobalListPage[];
    /** Creates a route to a page and its local fragment. */
    globalListHref(href: string): string;
    private loadSidebar;
    private wrapSidebarListWithTree;
    private createSidebarTreeControls;
    private configureSidebarTree;
    private navigate;
    private renderNotFoundPage;
    /** Switches between the document and its editable source. */
    toggleSourceMode(): Promise<void>;
    /** Applies publication numbering before indexing a page's references. */
    numberGlobalListPage(href: string, root: ParentNode): Promise<void>;
    private createMarkdownViewer;
    private extractSidebarPageLinks;
    private extractSidebarPageLinksFromMarkdown;
    private cleanSidebarMarkdownLabel;
    private readSidebarMarkdownLevel;
    private readSidebarLinkLevel;
    private renderPageNavigation;
    private appendPageNavigationToMarkdown;
    private createPageNavigation;
    private createPageNavigationTopButton;
    private createPageNavigationLink;
    private rewriteSidebarLinks;
    private updateCurrentLink;
    private goTo;
    private goToCurrentFragment;
    private handleHashChange;
    private handleContentClick;
    /** Embedded guides navigate locally instead of consuming their parent's route. */
    private get hasParentDocument();
    private readCurrentHref;
    private resolveDocumentHref;
    private stripRepository;
    private normalizeHref;
    private fetchText;
    private isHtmlFallbackResponse;
    private isExternalHref;
    private shouldHandleDocumentLink;
    private shouldHandleDocumentHref;
    private isHashOnlyHref;
    private resolveRelativeHref;
    private splitHrefFragment;
    private scrollToFragmentAfterRender;
    private scrollToFragment;
    private escapeCssIdentifier;
    private isRepositoryHref;
    private applyTheme;
    private applyBrand;
    private get repositoryBasePath();
    private get sidebarHref();
    private get coverHref();
    private get notFoundHref();
    /** Navigates to the introduction using the document history. */
    goToCover(): Promise<void>;
    private documentSearch?;
    /** Opens or closes the toolbar search for pages and sections (Ctrl/Cmd+K). */
    toggleDocumentSearch(): void;
    private sidebarTools;
    /** Widens the table of contents or restores its previous width. */
    toggleSidebarWidth(): void;
    /** Shows or hides the table-of-contents search field, clearing the query when hidden. */
    toggleSidebarSearch(): void;
    /** Reveals the previous title matching the sidebar search, wrapping to the last. */
    previousSidebarSearchResult(): void;
    /** Reveals the next title matching the sidebar search, wrapping to the first. */
    nextSidebarSearchResult(): void;
    /** Scrolls the current page to its beginning. */
    scrollToTop(): void;
    /** Shows or hides the navigation sidebar. */
    toggleMenu(): Promise<void>;
    /** Opens the preceding page in the navigation order. */
    previousPage(): void;
    /** Opens the following page in the navigation order. */
    nextPage(): void;
}
