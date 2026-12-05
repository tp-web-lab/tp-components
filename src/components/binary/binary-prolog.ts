/**
 * @module components/binary/binary-prolog
 */

import rules from "./binary.pl?raw";

async function load() {
	const { createPrologEngine } = await import("../prolog/prolog-engine.js");
	const { prolog } = await createPrologEngine(() => {});
	await prolog.load_string(rules, "/binary.pl");
	return prolog;
}
let runtime: ReturnType<typeof load> | undefined;
let pending = Promise.resolve();
/** Queues a goal on the shared binary-puzzle Prolog runtime. */
export function binaryQuery(goal: string) {
	const task = pending.then(async () => {
		runtime ??= load().catch((error) => {
			runtime = undefined;
			throw error;
		});
		const [answer] = await (await runtime).forEach(`once((${goal}))`);
		if (!answer) throw new Error("No Binary solution fits these clues.");
		return answer;
	});
	pending = task.then(
		() => {},
		() => {},
	);
	return task;
}
