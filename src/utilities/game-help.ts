/**
 * @module utilities/games/game-help
 * @summary Classification of game buttons and gestures for the help menu.
 */

/** Separates game commands from gestures while keeping one documentation source. */
export function isGameComponent(tag: string): boolean {
	return /^tp-(binary|checkers|chess|crossword|cryptarithm|kakuro|logigram|loto|mastermind|memory|puzzle|solitaire|sudoku|tangram|wari|yakazu)$/.test(
		tag,
	);
}
const textButtons = new Set([
	"Start",
	"Flip",
	"Play vs random",
	"Random vs random",
	"Stop",
	"Clear",
	"Notes",
	"Game / Note",
	"Play",
	"Palette color",
	"Draw a number",
	"Queen / Rook / Bishop / Knight",
	"Choose capture path",
]);
/** Checks whether a documented label identifies a game button. */
export function isGameButtonLabel(label: string): boolean {
	return (
		label.includes(":tp-icon:") ||
		label.startsWith("Help →") ||
		textButtons.has(label) ||
		label.startsWith("Rotate ")
	);
}
/** Identifies the documented controls shown in the Buttons tab. */
export function isDocumentedButton(tag: string, label: string): boolean {
	return (
		label.includes(":tp-icon:{") ||
		/<!--\s*button\s*-->/.test(label) ||
		(isGameComponent(tag) && isGameButtonLabel(label))
	);
}

/** Keep prose and gesture columns, removing only rows already covered by Buttons. */
export function mouseInstructions(tag: string, source: string): string {
	const sections = source.split(/(?=^#{2,4} )/m);
	return sections
		.map((section) => {
			if (!/^#{2,4} Mouse interactions\s/.test(section)) return section;
			return section.replace(/^\|[^\n]*(?:\n\|[^\n]*)+/gm, (table) => {
				const [header, separator, ...rows] = table.split("\n");
				const gestures = rows.filter((row) => {
					const label = row.split("|")[1]?.trim() ?? "";
					return (
						!isDocumentedButton(tag, label) &&
						!(isGameComponent(tag) && label === "Chronometer")
					);
				});
				return gestures.length
					? [header, separator, ...gestures].join("\n")
					: "No mouse interaction beyond the controls described in Buttons.";
			});
		})
		.join("");
}
