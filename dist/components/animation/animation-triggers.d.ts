/**
 * @module components/animation/animation-triggers
 */
/**
 * Installs delegated animation triggers on the supplied root.
 *
 * Required attributes:
 * - `data-tp-animation-action="play-in|play-out|pause|cancel|restart"`
 * - `data-tp-animation-target="<CSS selector>"`
 */
export declare function setupTpAnimationTriggers(root?: ParentNode): void;
/** Removes the delegated animation trigger listener from the given root. */
export declare function teardownTpAnimationTriggers(root?: ParentNode): void;
