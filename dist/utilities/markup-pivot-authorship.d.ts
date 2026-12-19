/**
 * @module utilities/markup/markup-pivot-authorship
 * @summary Preservation of author markup through the intermediate HTML representation.
 */
/** Temporary provenance used only while normalizing a conversion's HTML pivot. */
export declare const PIVOT_AUTHOR = "data-tp-pivot-authored";
/** Hide authored attributes from technical cleanup; restore them before returning HTML. */
export declare function protectPivotAttributes(element: Element, attributes: Record<string, string>): void;
/** Marks an authored raw element so it survives pivot normalization. */
export declare function protectPivotRawElement(element: Element): void;
/** Renderer metadata identifies author attributes without guessing from their values. */
export declare function protectPivotMarkup(root: ParentNode): void;
/** Restores protected author markup after conversion through the HTML pivot. */
export declare function restorePivotMarkup(root: ParentNode): void;
/** Annotate source tags without rewriting literal script/style text or comments. */
export declare function markPivotRawHtml(html: string): string;
