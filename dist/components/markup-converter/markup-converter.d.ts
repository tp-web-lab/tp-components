/** @module components/markup-converter */
/**
 * @tp-dependency tp-asciidoc-viewer
 * @summary Interactive AsciiDoc viewer with editable source and parser outputs.
 */
/**
 * @tp-dependency tp-base
 * @summary Shared base class for tp-* components.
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
 * @tp-dependency tp-dropdown
 * @summary Dropdown menu component.
 */
/**
 * @tp-dependency tp-fullscreen
 * @summary Fullscreen controller button.
 */
/**
 * @tp-dependency tp-html-viewer
 * @summary Interactive HTML viewer with editable source, live rendering, and DOM inspection.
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
 * @tp-dependency tp-latex-viewer
 * @summary Editable LaTeX documents with rendered HTML and generated source views.
 */
/**
 * @tp-dependency tp-markdown-viewer
 * @summary Interactive Markdown viewer with editable source and parser outputs.
 */
/**
 * @tp-dependency tp-menu
 * @summary Accessible menu component.
 */
/**
 * @tp-dependency tp-restructuredtext-viewer
 * @summary Interactive reStructuredText viewer with editable source and parser outputs.
 */
/**
 * @tp-dependency tp-tabs
 * @summary Accessible tabs component with keyboard and reorder support.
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
 * @credit tp-latex https://www.npmjs.com/package/@tp/tp-latex
 * @summary LaTeX.js conversion and patched TikZJax assets.
 */
/**
 * @credit tp-restructuredtext https://www.npmjs.com/package/@tp/tp-restructuredtext
 * @summary reStructuredText parsing and rendering.
 */
/**
 * @credit tp-utilities https://www.npmjs.com/package/@tp/tp-utilities
 * @summary Shared parsers, games and rendering utilities.
 */
import { type TpComponentStyle, TpRenderable } from "../base/base.js";
import "../tabs/tabs.js";
import "../menu/menu.js";
import "../icon/icon.js";
import "../icon-button/icon-button.js";
import "../divider/divider.js";
import "../toolbar/toolbar.js";
import "../color/color.js";
import "../theme/theme.js";
import "../fullscreen/fullscreen.js";
import "../restructuredtext-viewer/restructuredtext-viewer.js";
/**
 * The custom `<tp-markup-converter>` element provides bidirectional document conversion between HTML, [tp-asciidoc](http://127.0.0.1:4323/), [tp-latex](http://127.0.0.1:4325/), [tp-markdown](http://127.0.0.1:4322/) and [tp-restructuredtext](http://127.0.0.1:4324/), with editable code and rendered previews.
 *
 * @summary Provides bidirectional document conversion between HTML, [tp-asciidoc](http://127.0.0.1:4323/), [tp-latex](http://127.0.0.1:4325/), [tp-markdown](http://127.0.0.1:4322/) and [tp-restructuredtext](http://127.0.0.1:4324/), with editable code and rendered previews.
 * @tagname tp-markup-converter
 * @accessibility Labels the example selector, marks conversions busy and uses a status region for feedback.
 * @accessibilityresponsibility Name each example clearly and check that converted documents retain headings and text alternatives.
 * @cssprop [--tp-markup-converter-menu-icon-size=1.25em] Size of format and action icons.
 * @cssprop [--tp-markup-converter-title-icon-size=1.5em] Size of the converter title icon.
 * @cssprop --tp-toolbar-section-gap Spacing between controls in the toolbar section.
 * @cssprop --tp-toolbar-divider-size Length of the toolbar divider.
 * @attr {string} value = "" - Source text; takes precedence over inline script content.
 * @attr {"html" | "asciidoc" | "latex" | "markdown" | "restructuredtext"} language = "markdown" - Source language; aliases adoc, tex, md and rst are accepted.
 * @attr {string} src = "" - One or more comma-separated source URLs. Each file extension determines its language; src takes precedence over value.
 * @attr {boolean} lite = false - Shows only the five language tabs and their frame.
 * @attr {boolean} show-code = false - Initially displays code and rendered output together in every language viewer.
 * @event tp-markup-converter-change Emitted after a source document has been loaded and converted.
 * @eventdetail tp-markup-converter-change { language: string; value: string }
 * @event tp-markup-converter-error Emitted when loading, conversion or saving fails.
 * @eventdetail tp-markup-converter-error { message: string }
 * @see tp-prose-editor - Edit rich documents before converting them.
 * @see tp-table-editor - Build and convert tables interactively.
 * @example
 * <tp-markup-converter><script type="tp/markdown">
 * # Workshop
 *
 * A **practical** introduction to markup.
 *
 * | Formula | Image |
 * | :--- | :--- |
 * | :tp-math:`E = mc^2`{mode="latexmath"} | ![Canoe](/medias/image/canoe.svg){width=160} |
 * [Science and illustration]
 * </script></tp-markup-converter>
 */
export declare class TpMarkupConverter extends TpRenderable {
    protected static readonly componentStyle: TpComponentStyle;
    static get observedAttributes(): string[];
    private static sequence;
    private inlineSource;
    private inlineLanguage;
    private examples;
    private selectedExample;
    private readonly exampleDescriptions;
    private initialized;
    private revision;
    private request?;
    private ready;
    private outputs;
    private originalOutputs;
    private originalLanguage;
    private originalBase;
    private loadedLanguage;
    private loadError;
    private filename;
    private sourceBase;
    private batch;
    get value(): string;
    set value(value: string);
    get language(): string;
    set language(value: string);
    get src(): string;
    set src(value: string);
    protected connectedCallback(): void;
    protected attributeChangedCallback(name: string): void;
    protected disconnectedCallback(): void;
    /** Returns the source for a target language after the current conversion finishes. */
    getMarkup(language?: string): Promise<string>;
    /** Replaces the source and selects its language tab. */
    setSource(value: string, language: string): void;
    private reflectSource;
    private fail;
    private readExamples;
    private load;
    private addExampleSelector;
    private sourceLabel;
    protected render(selectedTab?: number): void;
    /** Opens the source-file chooser with the requested markup format filter. */
    openImport(language: string): void;
    /** Restores the initially loaded source and updates all conversions. */
    resetDocument(): void;
    /** Converts edited code into all five formats without replacing the active editor. */
    convert(language: string): Promise<void>;
    private syncEditors;
    /** Loads a markup file as the new source document. */
    importFile(file: File): Promise<void>;
    /** Saves the current conversion in the requested language. */
    save(language: string): Promise<void>;
}
declare global {
    interface HTMLElementTagNameMap {
        "tp-markup-converter": TpMarkupConverter;
    }
}
export type { MarkupConversionOptions } from "../../utilities/markup-conversion.js";
/** Programmatic conversion independent of the component UI. */
export { convertMarkup as convert, convertMarkupFile as convertFile, } from "../../utilities/markup-conversion.js";
