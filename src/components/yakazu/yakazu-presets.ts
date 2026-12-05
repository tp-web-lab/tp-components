/**
 * @module components/yakazu/yakazu-presets
 */

/** Difficulty names accepted by the puzzle generator, in ascending order. */
export const levels = ["basic", "intermediate", "advanced", "expert"] as const;
/** Difficulty rating recognized by the puzzle solver and generator. */
export type YakazuLevel = (typeof levels)[number];
// Uniquely solvable puzzles classified by the strongest deduction required.
const presets = {
	basic: [
		"2!5!431!#9#4!",
		"1#1524!6!73!",
		"#1!32!#1!2#2!",
		"2#5!6327!4!1",
		"1!2!6!74!3!8!5#",
		"3!4!2!15!#1!2!#",
		"#1#41!2!5!6!3!",
		"23!1!#2!#312!",
		"1!#2!1#24!3!1!",
	],
	intermediate: [
		"25431#9#4",
		"1#15!2!4!673!",
		"#132!#12#2!",
		"2#563!2741",
		"1!26!7!4!3!85#",
		"34215#12#",
		"#1#4!1!2!563",
		"231!#2#312",
		"1!#21#2!431!",
	],
	advanced: [
		"25431#9!#4!",
		"1#1524!673",
		"#1!3!2#12!#2",
		"2#5632!741!",
		"12!674385#",
		"34!215#1!2!#",
		"#1#4!1!256!3!",
		"231#2#312",
		"1!#2!1#24!31",
	],
	expert: [
		"2!5431#9!#4",
		"1!#15!24!67!3",
		"#132#12#2!",
		"2#5632!7!41",
		"1!2!674385#",
		"34215#12#",
		"#1!#4!1!2!563",
		"231!#2!#312",
		"1!#2!1#243!1",
	],
} as const;
/** Builds a puzzle from a difficulty preset and a board symmetry. */
export function createYakazu(
	level: YakazuLevel,
	symmetry = Math.floor(Math.random() * 8),
): string {
	let rows: string[][] = presets[level].map(
		(row) => row.match(/#|[1-9]!?/g) ?? [],
	);
	if (symmetry & 1) rows = rows.map((row) => [...row].reverse());
	if (symmetry & 2) rows.reverse();
	if (symmetry & 4) rows = rows.map((_, c) => rows.map((row) => row[c] ?? "#"));
	return rows.map((row) => row.join("")).join("\n");
}
