/**
 * @module components/iframe/iframe-controls
 */
/**
 * Installs iframe controls on the supplied root.
 *
 * - Repeated calls on the same root install a single listener.
 * - Accepts a document, shadow root or element containing controls.
 */
export declare function setupTpIframeControls(root?: ParentNode): void;
/**
 * Removes the iframe controls installed on the supplied root.
 *
 * Use during application teardown or between tests.
 */
export declare function teardownTpIframeControls(root?: ParentNode): void;
