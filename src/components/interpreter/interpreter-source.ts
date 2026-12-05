/**
 * @module components/interpreter/interpreter-source
 */

import { selectComponentSource } from "../../utilities/component-script.js";
import { getCodeFromFile, getCodeFromScript } from "../../utilities/code.js";

/** Shared source loading for interactive language sessions. */
export async function readInterpreterSource(
	host: HTMLElement,
	language: string,
): Promise<string> {
	const source = selectComponentSource(host);
	if (source.kind === "src")
		return (await getCodeFromFile(source.text, language, host)).value;
	if (source.kind === "value") return source.text;
	return getCodeFromScript(language, host)?.value ?? "";
}
