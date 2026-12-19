/**
 * @module utilities/markup/markup-includes
 * @summary Recognition, expansion and serialization of markup include directives.
 */
import type { MarkupLanguage } from "./markup-conversion.js";
/** A source include temporarily replaced during markup conversion. */
export interface MarkupInclude {
    /** Placeholder identifying the include in the intermediate source. */
    marker: string;
    /** Path referenced by the original include. */
    path: string;
}
/** Protect simple, standalone inclusions while converting the surrounding document. */
export declare function extractMarkupIncludes(code: string, language: MarkupLanguage): {
    /** Intermediate document source containing include placeholders. */
    source: string;
    /** Includes to restore after conversion. */
    includes: MarkupInclude[];
};
/** Formats an include path as a directive in the target markup language. */
export declare function markupIncludeDirective(path: string, language: MarkupLanguage): string;
/** Resolve included files in their own language, then convert to the containing language. */
export declare function expandMarkupIncludes(code: string, language: MarkupLanguage, baseURL: string, ancestors?: readonly string[]): Promise<string>;
