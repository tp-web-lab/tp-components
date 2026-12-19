/**
 * @module utilities/references/references
 * @summary Document scopes, labels and observation for reference components.
 */
/** Selector for generated reference output excluded from subsequent scans. */
export declare const referenceOutput = "[data-tp-reference-output], tp-tooltip";
/** Returns the nearest reference scope, falling back to the document body. */
export declare function referenceScope(element: Element): Element;
/** Returns the element's ID, assigning a unique one if necessary. */
export declare function referenceId(element: Element): string;
/** Derives the display label from numbering metadata, captions or element content. */
export declare function referenceLabel(element: Element): string;
/** Resolves the text of a local or global list link. */
export declare function listEntryLabel(element: Element, list: Element): string;
/** Finds matching authored elements belonging to this reference scope. */
export declare function referenceElements(scope: Element, selector: string): Element[];
/** Subscribes to reference changes in the scope and returns an unsubscribe function. */
export declare function observeReferences(element: Element, refresh: () => void): () => void;
/** Copies displayed content without duplicating anchors or source definitions. */
export declare function referenceContent(element: Element): DocumentFragment;
/** Shared numbering: citation order, with optional explicit positive note numbers. */
export declare function noteNumbers(scope: Element): Map<string, number>;
