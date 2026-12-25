import type { MetronomeSetting, TpMetronome } from "../metronome/metronome.js";
import { tempoUnits } from "../metronome/prompts.js";

/** Only change the requested header value. The editor may contain unrun changes. */
export function syncSetting(
	source: string,
	name: MetronomeSetting,
	control: TpMetronome,
): string {
	const newline = source.match(/\r\n?|\n/)?.[0] ?? "\n";
	const lines = source.split(newline);
	const settings = new Map<
		string,
		{ index: number; prefix: string; value: string; suffix: string }
	>();
	let end = lines.length;
	for (const [index, line] of lines.entries()) {
		const match = /^(\s*([\w-]+)\s*:\s*)([^#]*?)(\s*(?:#.*)?)$/.exec(line);
		if (!match) continue;
		const [, prefix = "", key = "", value = "", suffix = ""] = match;
		if (key === "words") {
			end = index;
			break;
		}
		settings.set(key, { index, prefix, value, suffix });
	}
	function write(key: string, value: string) {
		const entry = settings.get(key);
		if (entry) lines[entry.index] = entry.prefix + value + entry.suffix;
		else {
			const line = `${key}: ${value}`;
			if (end === lines.length && !lines.at(-1)?.trim()) end--;
			lines.splice(end, 0, line);
		}
	}
	const tempo = settings.get("tempo")?.value;
	const parts = /^(\d+(?:\.\d*)?)(\s*)([a-z]*)$/i.exec(tempo ?? "");
	if (name === "tempo") {
		write(
			"tempo",
			String(control.tempo) + (parts?.[2] ?? "") + (parts?.[3] ?? ""),
		);
	} else if (name === "tempo-unit") {
		const explicit = settings.has("tempo-unit");
		if (explicit) write("tempo-unit", control.tempoUnit);
		const suffix = parts?.[3] ?? "";
		if (suffix || !explicit) {
			const unit = tempoUnits[control.tempoUnit];
			const abbreviation = /^(n|np|c)$/i.test(suffix) ? unit.fr : unit.en;
			const code =
				suffix && suffix === suffix.toUpperCase()
					? abbreviation.toUpperCase()
					: abbreviation;
			write(
				"tempo",
				`${parts?.[1] ?? control.tempo}${suffix ? parts?.[2] : " "}${code}`,
			);
		}
	} else write(name, String(control[name]));
	return lines.join(newline);
}
