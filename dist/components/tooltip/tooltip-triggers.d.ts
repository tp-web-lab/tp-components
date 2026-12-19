/**
 * Installs delegated tooltip triggers on the supplied root.
 *
 * Required attributes:
 * - `data-tp-tooltip-action="show|hide|toggle"`
 * - `data-tp-tooltip-target="<CSS selector>"`
 */
export declare function setupTpTooltipTriggers(root?: ParentNode): void;
/**
 * Removes the delegated trigger listeners from the supplied root.
 */
export declare function teardownTpTooltipTriggers(root?: ParentNode): void;
