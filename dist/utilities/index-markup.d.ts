/**
 * @module utilities/references/index-markup
 * @summary Translation of index markup into declarative reference elements.
 */
/** Convert the semantic imakeidx pivot into declarative reference components. */
export declare function indexComponents(root: HTMLElement): void;
/** Remove rendered controls while retaining the authored label of a reference. */
export declare function cleanReferenceMarkup(root: ParentNode): void;
/** Strip live reference previews before HTML parsing can move their block content out of prose. */
export declare function referenceSourceHtml(html: string): string;
