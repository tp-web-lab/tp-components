/**
 * @module components/dropdown/dropdown-triggers
 * @summary External triggers for the `<tp-dropdown>` component.
 */
/**
 * Installs delegated dropdown triggers on the supplied root.
 *
 * Required attributes:
 * - `data-tp-dropdown-action="show|hide|toggle"`
 * - `data-tp-dropdown-target="<CSS selector>"`
 *
 * Optional attribute:
 * - `data-tp-dropdown-exclusive`
 */
export declare function setupTpDropdownTriggers(root?: ParentNode): void;
/**
 * Removes the delegated trigger listeners from the supplied root.
 */
export declare function teardownTpDropdownTriggers(root?: ParentNode): void;
