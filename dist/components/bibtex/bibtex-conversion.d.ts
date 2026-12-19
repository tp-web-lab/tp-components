/**
 * @module components/bibtex/bibtex-conversion
 */
import { type BibtexEntry } from "@tp/tp-latex";
export { type BibtexEntry, parseBibtex } from "@tp/tp-latex";
/** Input representation accepted by the bibliography converter. */
export type BibtexInput = "bibtex" | "clsjson";
/** Output representation generated from bibliography entries. */
export type BibtexFormat = "tp-biblio" | "latex";
/** Convert common TeX text commands without executing arbitrary LaTeX or HTML. */
export declare function bibtexText(value: string): string;
/** Produce readable bibliography source. No output is inserted or executed. */
export declare function bibtexToCode(source: string, format?: BibtexFormat, input?: BibtexInput): string;
/** Read CSL-JSON reference records. Plain text fields are escaped for the TeX output. */
export declare function parseCslJson(source: string): BibtexEntry[];
