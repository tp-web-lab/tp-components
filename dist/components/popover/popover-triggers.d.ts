/**
 * Installs delegated popover triggers on the supplied root.
 *
 * Required attributes:
 * - `data-tp-popover-action="show|hide|toggle"`
 * - `data-tp-popover-target="<CSS selector>"`
 *
 * Optional attribute:
 * - `data-tp-popover-exclusive`
 */
export declare function setupTpPopoverTriggers(root?: ParentNode): void;
/**
 * Removes the delegated trigger listeners from the supplied root.
 */
export declare function teardownTpPopoverTriggers(root?: ParentNode): void;
