/**
 * @module components/markup-viewer/shared-example
 */
/** Restores the selection for a viewer initialized after its sibling. */
export declare function sharedViewerExample(viewer: Element, labels: string[]): string | undefined;
/** Updates initialized siblings and remembers the label for lazily loaded tabs. */
export declare function shareViewerExample(viewer: Element, select: HTMLSelectElement): void;
