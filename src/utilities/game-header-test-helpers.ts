/**
 * @module utilities/testing/game-header-test-helpers
 * @summary Helpers for exercising game commands and help controls.
 */

/** Clicks the game command identified by its data attribute, throwing if it is missing. */
export function gameCommand(host: Element, id: string): void {
	const b = host.querySelector<HTMLElement>(`[data-game-command="${id}"]`);
	if (!b) throw new Error(`Missing game command: ${id}`);
	b.click();
}
/** Opens the help menu and returns the item with the requested identifier. */
export function gameHelpItem(host: Element, id: string): HTMLElement {
	if (host.querySelector(".tp-game-help")?.hasAttribute("open"))
		gameCommand(host, "help");
	gameCommand(host, "help");
	const item = Array.from(
		host.querySelectorAll<HTMLElement>("[data-game-help]"),
	).find((el) => el.dataset.gameHelp === id);
	if (!item) throw new Error(`Missing game help: ${id}`);
	return item;
}
/** Invokes a help action, routing the reset action through the game command. */
export function gameHelp(host: Element, id: string): void {
	if (id === "reset-game") gameCommand(host, "reset");
	else gameHelpItem(host, id).click();
}
