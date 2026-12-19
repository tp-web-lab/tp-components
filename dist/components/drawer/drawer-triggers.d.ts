/**
 * @module components/drawer/drawer-triggers
 * @summary External triggers for the `<tp-drawer>` component.
 */
/**
 * Installs delegated drawer triggers on the supplied root.
 *
 * Required attributes:
 * - `data-tp-drawer-action="show|hide|toggle"`
 * - `data-tp-drawer-target="<CSS selector>"`
 */
export declare function setupTpDrawerTriggers(root?: ParentNode): void;
/**
 * Removes the delegated trigger listeners from the supplied root.
 */
export declare function teardownTpDrawerTriggers(root?: ParentNode): void;
