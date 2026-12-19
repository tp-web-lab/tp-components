/**
 * @module utilities/markup/markup-native-presentation
 * @summary Native markup output for lists, images and figures.
 */
import type { MarkupLanguage } from "./markup-conversion.js";
/** Preserve explicit enumitem presentation on a native list, including nested lists. */
export declare function nativeList(list: Element, language: MarkupLanguage, convert: (html: string, lang: MarkupLanguage) => string): string | undefined;
/** Only consume transformations with an exact native TP option equivalent. */
export declare function nativeImageOptions(image: HTMLImageElement): Record<string, string> | undefined;
/** Serializes an image using the target format's native syntax when supported. */
export declare function nativeImage(image: HTMLImageElement, language: MarkupLanguage): string | undefined;
/** These components need block bodies even when surrounded by prose. */
export declare function isBlockComponent(node: Element): boolean;
export declare function isFigureBlock(node: Node): node is Element;
/** Flatten phrasing runs into temporary paragraphs; metadata restores their original placement. */
export declare function figureBlocks(parent: Element): {
    html: string;
    unwrap: boolean;
    caption: boolean;
}[];
/** Builds the native figure representation for the target markup language. */
export declare function generalFigure(figure: Element, language: MarkupLanguage, convert: (html: string, lang: MarkupLanguage) => string): string;
/** Compound image figures retain native content and explicit caption grouping. */
export declare function nativeComplexFigure(figure: Element, language: MarkupLanguage, convert: (html: string, lang: MarkupLanguage) => string): string | undefined;
