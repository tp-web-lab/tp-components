/**
 * @module utilities/testing/game-header-test-helpers
 * @summary Helpers for exercising game commands and help controls.
 */
/** Clicks the game command identified by its data attribute, throwing if it is missing. */
export declare function gameCommand(host: Element, id: string): void;
/** Opens the help menu and returns the item with the requested identifier. */
export declare function gameHelpItem(host: Element, id: string): HTMLElement;
/** Invokes a help action, routing the reset action through the game command. */
export declare function gameHelp(host: Element, id: string): void;
