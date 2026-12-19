/**
 * @module utilities/components/component-imports
 * @summary On-demand discovery and loading of TP custom elements.
 */
/** Recognizes autonomous custom element names even when their library is not registered. */
export declare function isCustomElementName(name: string): boolean;
/** Resolves the component entry point relative to the loader, using the matching source or distribution extension. */
export declare function getTpComponentModuleUrl(baseName: string, moduleUrl?: string): string;
/** Loads the module for a TP tag, sharing pending requests for the same component. */
export declare function importTpComponent(tagName: string): Promise<void>;
/** Elements inserted by a program running in another window have different constructors. */
export declare function isElementNode(node: Node): node is Element;
/** Collects distinct importable TP tag names from the root and its descendants. */
export declare function collectTpComponentTags(root: ParentNode): Set<string>;
/** Import only the components requested by this root, leaving the rest of the page alone. */
export declare function importTpComponentsIn(root: ParentNode, importer?: (tag: string) => Promise<void>): Promise<void>;
