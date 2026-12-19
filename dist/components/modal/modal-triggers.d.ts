/**
 * @module components/modal/modal-triggers
 * @summary External triggers for the `<tp-modal>` component.
 */
/**
 * Installs delegated modal triggers on the supplied root.
 *
 * Required attributes:
 * - `data-tp-modal-action="show|hide|toggle"`
 * - `data-tp-modal-target="<CSS selector>"`
 */
export declare function setupTpModalTriggers(root?: ParentNode): void;
/**
 * Removes the delegated trigger listeners from the supplied root.
 */
export declare function teardownTpModalTriggers(root?: ParentNode): void;
