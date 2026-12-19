/**
 * @module components/markup-single-page
 * @summary Single-page renderer selecting HTML, Markdown, AsciiDoc or reStructuredText.
 */
import { type TpComponentStyle, TpRenderable } from "../base/base.js";
export type TpMarkupSinglePageLanguage = "html" | "markdown" | "asciidoc" | "restructuredtext" | "latex";
/**
 * The custom `<tp-markup-single-page>` element renders one Markdown, AsciiDoc, reStructuredText, LaTeX or HTML document.
 *
 * @summary Renders one Markdown, AsciiDoc, reStructuredText, LaTeX or HTML document.
 * @tagname tp-markup-single-page
 * @attr {string} src = "" - Source file. The extension selects the renderer.
 * @attr {string | null} toolbar = null - Optional comma-separated controls: zip, code, calc, postit, clock, lang, color, theme, screen, fullscreen. Empty enables all; absent hides the toolbar.
 * @attr {string} git = "" - Repository URL. Adds a source link before Code when the toolbar is enabled.
 * @attr {string} label = "" - Text displayed in the center of the optional toolbar.
 * @attr {string} langs = "en" - Candidate document languages. The first uses the source directory; others use language subdirectories.
 * @event tp-markup-single-page-rendered Emitted after the selected renderer completes.
 * @eventdetail tp-markup-single-page-rendered { language: "html" | "markdown" | "asciidoc" | "restructuredtext" | "latex"; src: string }
 * @example
 * <tp-markup-single-page>
 *   <script type="tp/markdown">
 * ## A short guide
 *
 * This document is rendered as a single page.
 *
 * ### Getting started
 *
 * - Read the introduction
 * - Try a component
 *   </script>
 * </tp-markup-single-page>
 */
export declare class TpMarkupSinglePage extends TpRenderable {
    protected static readonly componentStyle: TpComponentStyle;
    static get observedAttributes(): string[];
    private readonly outputElement;
    private renderToken;
    private toolbarToken;
    private toolbarElement;
    private calculatorDrawer;
    private readonly sourceDrawer;
    private pageUrl;
    private languageToken;
    private languageSources;
    private currentDocumentLanguage;
    get langs(): string;
    set langs(value: string);
    /** Current document language, independent of its markup syntax. */
    get documentLanguage(): string;
    /** Select a translation discovered for this document. */
    setDocumentLanguage(language: string): void;
    private inlineSourceSnapshot;
    /** Personal annotations share the rendered document's storage scope. */
    private annotations;
    /** Language imposed by a format-specific subclass, or automatic detection. */
    protected get fixedLanguage(): TpMarkupSinglePageLanguage | null;
    protected connectedCallback(): void;
    /** Removes annotation listeners and floating notes when detached. */
    disconnectedCallback(): void;
    protected attributeChangedCallback(name: string): void;
    /** Null removes the toolbar; an empty string enables every control. */
    get toolbar(): string | null;
    set toolbar(value: string | null);
    get git(): string;
    set git(value: string);
    private updateGit;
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
    private updateLabel;
    private disposeToolbar;
    private renderToolbar;
    private updateNavbar;
    /** Resolve the authored source for the currently selected generated page. */
    private getOriginalSource;
    private updateLanguages;
    /** Shows or hides the document calculator. */
    toggleCalculator(): void;
    /** Saves the document, draft sources and local resources as a ZIP archive. */
    saveArchive(): Promise<void>;
    /** Shows or hides the document source. */
    toggleSource(): Promise<void>;
    get src(): string;
    set src(value: string);
    /** Renders the current draft without closing the source drawer. */
    playSource(): Promise<void>;
    /** Restores both the original source and the published page. */
    resetSource(): Promise<void>;
    protected render(): Promise<void>;
    private renderPage;
    private renderExternalSource;
    private renderInlineSource;
    private renderMarkupElement;
    private finishRender;
    private readInlineSource;
}
declare global {
    interface HTMLElementTagNameMap {
        "tp-markup-single-page": TpMarkupSinglePage;
    }
}
