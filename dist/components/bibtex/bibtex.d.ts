/** @module components/bibtex
 * @summary BibTeX conversion to bibliography source code.
 */
/**
 * @tp-dependency tp-base
 * @summary Shared base class for tp-* components.
 */
/**
 * @tp-dependency tp-code-editor
 * @summary CodeMirror-based code editor component.
 */
/**
 * @credit tp-latex https://www.npmjs.com/package/@tp/tp-latex
 * @summary LaTeX.js conversion and patched TikZJax assets.
 */
/**
 * @credit tp-utilities https://www.npmjs.com/package/@tp/tp-utilities
 * @summary Shared parsers, games and rendering utilities.
 */
import { type TpComponentStyle, TpRenderable } from "../base/base.js";
import "../code-editor/code-editor.js";
import { type BibtexFormat, type BibtexInput } from "./bibtex-conversion.js";
export { type BibtexEntry, type BibtexFormat, type BibtexInput, bibtexToCode, parseBibtex, } from "./bibtex-conversion.js";
/**
 * The custom `<tp-bibtex>` element converts BibTeX or CSL-JSON entries into tp-biblio or standard LaTeX bibliography source code.
 *
 * @summary Converts BibTeX or CSL-JSON entries into tp-biblio or standard LaTeX bibliography source code.
 * @tagname tp-bibtex
 * @accessibility Marks the component busy during loading and presents the generated bibliography source in a read-only editor.
 * @accessibilityresponsibility Supply descriptive publication titles and usable links for references.
 * @attr {string} src = "" - URL of a bibliography file; takes priority over the inline script.
 * @attr {"bibtex" | "clsjson"} in = "bibtex" - Input format: bibtex or clsjson (CSL-JSON).
 * @attr {"tp-biblio" | "latex"} out = "tp-biblio" - Output format: tp-biblio or latex.
 * @event tp-bibtex-load Emitted after conversion with the generated code and format.
 * @eventdetail tp-bibtex-load { code: string; in: string; out: string }
 * @event tp-bibtex-error Emitted when fetching or parsing fails, with an error message.
 * @eventdetail tp-bibtex-error { error: string }
 * @example
 * <tp-bibtex src="/docs/components/bibtex/examples/books.bib"></tp-bibtex>
 */
export declare class TpBibtex extends TpRenderable {
    protected static readonly componentStyle: TpComponentStyle;
    private editor?;
    private status?;
    private code;
    private controller?;
    private revision;
    private observer;
    static get observedAttributes(): string[];
    /** URL of the BibTeX source. */
    get src(): string;
    set src(value: string);
    /** Bibliography input format. */
    get in(): BibtexInput;
    set in(value: BibtexInput);
    /** Generated source format. */
    get out(): BibtexFormat;
    set out(value: BibtexFormat);
    protected connectedCallback(): void;
    protected disconnectedCallback(): void;
    protected attributeChangedCallback(_name: string, old: string | null, value: string | null): void;
    /** Return the latest successfully generated source, or an empty string while loading or after an error. */
    getCode(): string;
    /** Reload the source and update the code. Await this before calling getCode for a remote source. Fetch/parse errors are displayed and emitted through tp-bibtex-error. */
    refresh(): Promise<void>;
    protected render(): Promise<void>;
}
declare global {
    interface HTMLElementTagNameMap {
        "tp-bibtex": TpBibtex;
    }
}
