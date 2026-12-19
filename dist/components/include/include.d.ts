/**
 * @module components/include
 * @summary Remote markup inclusion with automatic HTML conversion.
 */
import { type TpComponentStyle, TpRenderable } from "../base/base.js";
type TpIncludeFetchMode = "cors" | "no-cors" | "same-origin";
type TpIncludeMode = "auto" | "raw";
/**
 * The custom `<tp-include>` element loads remote markup content and displays it as HTML.
 *
 * Handling:
 * - Recognized markup extensions are converted to HTML before insertion.
 * - Full HTML documents contribute their body; fragments are inserted directly.
 *
 * @summary Loads remote markup content and displays it as HTML.
 * @tagname tp-include
 * @attr {string} src = "" - Source URL; the extension determines its markup language.
 * @attr {boolean} eager = false - Loads content immediately, even offscreen or inside a hidden panel.
 * @attr {string} mode = "auto" - Inclusion mode (`auto` or `raw`).
 * @attr {string} fetch-mode = "cors" - Fetch mode (`cors`, `no-cors`, or `same-origin`).
 * @attr {boolean} allow-scripts = false - Allows included scripts to run.
 * @attr {boolean} allow-styles = false - Keeps included `<style>` and stylesheet links.
 * @attr {boolean} sanitize = false - Sanitizes included HTML with DOMPurify.
 * @attr {string} loading = "" - Text shown while loading.
 * @attr {string} fallback = "" - CSS selector for fallback content displayed on error.
 * @event tp-include-load Emitted after content is loaded and injected.
 * @eventdetail tp-include-load { src: string; fetchMode: "cors" | "no-cors" | "same-origin"; allowScripts: boolean; allowStyles: boolean; sanitize: boolean; scriptsExecuted: boolean }
 * @event tp-include-error Emitted when loading or injecting content fails.
 * @eventdetail tp-include-error { src: string; fetchMode: "cors" | "no-cors" | "same-origin"; allowScripts: boolean; allowStyles: boolean; sanitize: boolean; scriptsExecuted: false; error: string }
 * @example
 * <tp-include src="/docs/components/include/examples/welcome.html" loading="Loading the shared notice…"></tp-include>
 */
export declare class TpInclude extends TpRenderable {
    protected static readonly componentStyle: TpComponentStyle;
    private requestId;
    private inlineHtml;
    private readonly pendingVisibility;
    protected disconnectedCallback(): void;
    static get observedAttributes(): string[];
    /**
     * Location of the HTML file to include.
     */
    get src(): string;
    set src(value: string);
    /** Loads immediately instead of waiting for visibility. @attr eager */
    get eager(): boolean;
    set eager(value: boolean);
    /** Whether the response is interpreted as HTML or displayed as raw text. */
    get mode(): TpIncludeMode;
    set mode(value: TpIncludeMode);
    /**
     * Mode used for `fetch`.
     */
    get fetchMode(): TpIncludeFetchMode;
    set fetchMode(value: TpIncludeFetchMode);
    /**
     * Allows included scripts to run.
     */
    get allowScripts(): boolean;
    set allowScripts(value: boolean);
    /**
     * Allows included styles to remain in the injected content.
     *
     * Si absent, les balises `<style>` et `<link rel="stylesheet">`
     * sont retirées du contenu injecté.
     */
    get allowStyles(): boolean;
    set allowStyles(value: boolean);
    /**
     * Enables sanitizing included HTML with DOMPurify.
     */
    get sanitize(): boolean;
    set sanitize(value: boolean);
    /**
     * Text shown while loading.
     */
    get loading(): string;
    set loading(value: string);
    /**
     * CSS selector for fallback content displayed on error.
     */
    get fallback(): string;
    set fallback(value: string);
    /**
     * @summary Initializes the include component.
     * @internal
     */
    protected connectedCallback(): void;
    /**
     * @summary Reloads content when an observed attribute changes.
     * @internal
     */
    protected attributeChangedCallback(): void;
    /**
     * Explicitly reloads the remote content.
     *
     * @summary Reloads the included content.
     */
    reload(): Promise<void>;
    protected render(): Promise<void>;
    private injectHtml;
    private injectRaw;
    private processStyles;
    private processScripts;
    private renderLoading;
    private renderFallback;
}
export {};
