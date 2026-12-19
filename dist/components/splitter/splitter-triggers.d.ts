/**
 * @module components/splitter/splitter-triggers
 */
/**
 * Installs delegated splitter triggers on the supplied root.
 *
 * Required attributes:
 * - `data-tp-splitter-action="reset"`
 * - `data-tp-splitter-target="<CSS selector>"`
 */
export declare function setupTpSplitterTriggers(root?: ParentNode): void;
/**
 * Removes the delegated trigger listeners from the supplied root.
 */
export declare function teardownTpSplitterTriggers(root?: ParentNode): void;
