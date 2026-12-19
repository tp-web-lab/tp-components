/**
 * @module components/markup-multi-pages
 * @summary Multi-page documentation with support for multiple markup languages.
 */
import "../global-listof/global-listof.js";
import { type GlobalListPage } from "../../utilities/global-listof.js";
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
import "../button/button.js";
import "../icon/icon.js";
import { type TpComponentStyle, TpRenderable } from "../base/base.js";
import "../toolbar/toolbar.js";
import "../calculator/calculator.js";
import "../icon-button/icon-button.js";
import "../clock/clock.js";
import "../color/color.js";
import "../lang/lang.js";
import "../source/source.js";
import "../fullscreen/fullscreen.js";
import "../screen/screen.js";
import "../theme/theme.js";
import "../tree/tree.js";
import type { TpMarkupMultiPagesTheme } from "./markup-multi-pages.types.js";
export type TpMarkupMultiPagesLanguage = "html" | "markdown" | "asciidoc" | "restructuredtext" | "latex";
/**
 * The custom `<tp-markup-multi-pages>` element presents documents in multiple markup languages with navigation between pages.
 *
 * @summary Presents documents in multiple markup languages with navigation between pages.
 * @tagname tp-markup-multi-pages
 * @cssprop [--tp-markup-multi-pages-sidebar-level=2] Initial expansion depth of the sidebar tree.
 * @cssprop [--tp-markup-multi-pages-sidebar-position=20%] Initial sidebar width as a percentage of the document layout.
 * @cssprop [--tp-markup-multi-pages-brand=tp-default] Legacy brand preset name reflected from the brand attribute.
 * @cssprop [--tp-sidebar-expanded-width=unset] Width measured for the expanded navigation sidebar.
 * @attr {string} repository = "/docs" - Root path containing the sidebar, cover and linked documents. The component selects the corresponding HTML, Markdown, AsciiDoc or reStructuredText files.
 * @keyboard {Mod+K} Opens the documentation search.
 * @attr {string | null} toolbar = null - Comma-separated controls: home, menu, search, zip, code, calc, postit, clock, lang, color, theme, screen, fullscreen. Absent or empty keeps all controls; none hides commands. Updates immediately.
 * @attr {string | null} data-tp-collapsible = null - Heading selector for collapsible sections on every page. A page template overrides this default.
 * @attr {string | null} numbering = null - Shared JSON numbering rules applied in sidebar order. An empty attribute enables the built-in series.
 * @attr {boolean} menu = false - Opens the navigation sidebar when present; the toolbar Menu button toggles this attribute.
 * @attr {string} label = "" - Title displayed in the center of the document toolbar.
 * @attr {string} git = "" - Repository URL assigned to the toolbar source link when the document shell is created. Set before connecting the component.
 * @attr {TpMarkupMultiPagesTheme} theme = "" - Legacy light, dark or auto property. Attribute-driven styling is currently inactive; use the toolbar theme control.
 * @attr {string} brand = "tp-default" - Legacy brand preset property, such as tp-default. Attribute-driven styling is currently inactive; use the toolbar color control.
 *  @cssprop [--tp-markup-multi-pages-sidebar-width=12rem] Width of the overlay navigation sidebar on narrow screens, capped at 85% of its container; desktop sizing is controlled by the splitter.
 * @event tp-markup-multi-pages-page-list-change Emitted after the sidebar links are refreshed and the global list cache is cleared. Read getGlobalListPages() for the current page list.
 * @example
 * <tp-markup-multi-pages repository="/docs/components/markup-multi-pages/docs"></tp-markup-multi-pages>
 */
export declare class TpMarkupMultiPages extends TpRenderable {
    protected static readonly componentStyle: TpComponentStyle;
    private toggleMenuAction;
    private navigationHistory?;
    private get documentHistory();
    /** Navigates to a fragment in the current document while recording the preceding reading position. */
    navigateToFragment(fragment: string, origin?: HTMLElement): void;
    static get observedAttributes(): string[];
    private sidebarElement;
    private stopSidebarTracking;
    private contentElement;
    private currentHref;
    /** Shared page-scoped personal annotation editor. */
    private annotations;
    private calculatorDrawer;
    private currentSource;
    private archiveSidebar;
    private readonly bookNumbering;
    private navigatingHref;
    private readonly sourceDrawer;
    private previewToken;
    private pageLinks;
    private pageNavigationElement;
    private shellRendered;
    /** Language imposed by a format-specific subclass, or automatic detection. */
    protected get fixedLanguage(): TpMarkupMultiPagesLanguage | null;
    private stopReadingHistory;
    private stopOrientationObserver;
    protected connectedCallback(): void;
    disconnectedCallback(): void;
    protected attributeChangedCallback(name: string): void;
    get repository(): string;
    set repository(value: string);
    get theme(): TpMarkupMultiPagesTheme;
    set theme(value: TpMarkupMultiPagesTheme);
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
    /** Shows or hides the current page’s source editor. */
    toggleSourceMode(): Promise<void>;
    /** Renders the current draft without closing the source drawer. */
    playSource(): Promise<void>;
    /** Restores both the original source and the published page. */
    resetSource(): Promise<void>;
    private refreshSource;
    private pageLanguage;
    /** Returns the actual source used for a page in the global document index. */
    globalListSourceHref(href: string): string;
    /** Applies the same publication counters to global references and the visible page. */
    numberGlobalListPage(href: string, root: ParentNode): Promise<void>;
    private prepareBookPage;
    /** Define HTML components while detached so their raw authoring content never flashes. */
    private prepareHtmlViewer;
    private createMarkupViewer;
    private createInlineMarkupViewer;
    private renderSourceToHtml;
    private ensureLanguageRenderer;
    private updateDocumentMetadata;
    private setDocumentMeta;
    private extractDocumentTitle;
    private cleanDocumentTitle;
    private extractDocumentDescription;
    /** Build metadata maps original document URLs to pre-rendered HTML. */
    private getRenderedHref;
    private detectLanguage;
    private getViewerTagName;
    private getInlineScriptType;
    private getRenderedAttribute;
    private getRenderedEvent;
    private getOutputSelector;
    private extractSidebarPageLinks;
    private extractSidebarPageLinksFromMarkdown;
    private cleanSidebarMarkdownLabel;
    private readSidebarMarkdownLevel;
    private readSidebarLinkLevel;
    private renderPageNavigation;
    private appendPageNavigationToMultiPages;
    private createPageNavigation;
    private createPageNavigationTopButton;
    private createPageNavigationLink;
    private rewriteSidebarLinks;
    private updateCurrentLink;
    private goTo;
    private goToCurrentFragment;
    private handleHashChange;
    private navigateToCover;
    /** Navigates to the introduction using the document history. */
    goToCover(): Promise<void>;
    private handleContentClick;
    /** Embedded guides navigate locally instead of consuming their parent's route. */
    private get hasParentDocument();
    private readCurrentHref;
    private resolveDocumentHref;
    private stripRepository;
    private normalizeHref;
    private fetchText;
    private isHtmlFallbackResponse;
    private isLikelyApplicationShell;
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
    private get coverHref();
    private get notFoundHref();
    private get preferredExtension();
    private createDefaultNotFoundSource;
    private fetchSpecialPage;
    private resolveSpecialPageHref;
    private getSpecialPageHrefs;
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
