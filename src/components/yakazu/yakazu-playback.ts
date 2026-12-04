export const yakazuTechniques = {
	single: "Single candidate",
	search: "Prolog search",
	hidden_single: "Hidden single",
	naked_pair: "Naked pair",
	naked_triple: "Naked triple",
	hidden_pair: "Hidden pair",
	isolated_count: "Isolated-cell counting",
	x_wing: "X-Wing",
};

export type YakazuMove = [
	keyof typeof yakazuTechniques,
	number[],
	"place" | "remove",
	number,
	number,
];
export interface YakazuTrace {
	Initial: number[][];
	Frames: [YakazuMove, number[][]][];
	Status: "solved" | "stalled";
}
export function describeYakazuMove(move: YakazuMove, labels: string[]) {
	const [technique, witnesses, action, cell, digit] = move;
	const support = witnesses.map((i) => labels[i]).join(", ");
	const reasons = {
		search: "Constraint search completes the remaining cells.",
		single: "This cell has only one candidate.",
		hidden_single: `Only this cell can take ${digit} in the run ${support}.`,
		naked_pair: `Two cells (${support}) reserve their two candidates.`,
		naked_triple: `Three cells (${support}) reserve their three candidates.`,
		hidden_pair: `Two digits can occur only in ${support}, reserving both cells.`,
		isolated_count: `The horizontal and vertical run totals for ${digit} constrain the isolated cells ${support}.`,
		x_wing: `The four corners ${support} confine ${digit} to two crossing runs.`,
	};
	return `${yakazuTechniques[technique]}. ${reasons[technique]} ${action === "place" ? "Place" : "Remove"} ${digit} ${action === "place" ? "in" : "from"} ${labels[cell]}.`;
}

// The board keeps its original givens. Overlay only the deductions for this frame.
export function paintYakazuFrame(
	host: HTMLElement,
	puzzle: number[],
	trace: YakazuTrace,
	frame: number,
) {
	const cells = host.querySelectorAll<HTMLElement>(
		".tp-yakazu-cell:not(.black)",
	);
	const domains = frame
		? (trace.Frames[frame - 1]?.[1] ?? trace.Initial)
		: trace.Initial;
	for (const [i, digits] of domains.entries()) {
		if (!puzzle[i]) cells[i]?.classList.remove("initial");
		if (puzzle[i] || !digits.length) continue;
		const notes = document.createElement("div");
		notes.className = "tp-yakazu-notes";
		for (let d = 1; d <= 9; d++) {
			const span = document.createElement("span");
			if (digits.includes(d)) span.textContent = String(d);
			notes.append(span);
		}
		cells[i]?.classList.add("has-notes");
		cells[i]?.prepend(notes);
	}
	const last = trace.Frames[frame - 1];
	if (last) cells[last[0][3]]?.classList.add("current-cell");
}
