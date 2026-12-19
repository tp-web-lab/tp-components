/**
 * @module utilities/components/component-script
 * @summary Declarative script names, selectors and source precedence for custom elements.
 */
/** Both declarative script names of the actual host, including derived components. */
export declare function componentScriptTypes(host: Element): string[];
/** Select author scripts in document order, including component-specific formats. */
export declare function componentScriptSelector(host: Element, ...formats: string[]): string;
/** A host-named script inherits the language of its component or file. */
export declare function componentScriptLanguage(host: Element, script: HTMLScriptElement, fallback: string): string;
/** Forward source scripts to the concrete editor embedded by a question. */
export declare function copyComponentScripts(host: Element, editor: Element): void;
/** Choose the declared input. An explicit empty value can clear inline content. */
export declare function selectComponentSource(host: Element): {
    kind: "src" | "value";
    text: string;
} | {
    kind: "inline";
};
