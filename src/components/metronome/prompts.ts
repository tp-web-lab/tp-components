/** Ordered prompts allow repeated words and an optional beat count per line. */
export type PromptSheet = {
	song?: string;
	tempo?: number;
	tempoUnit?: TempoUnit;
	signature?: Meter;
	accentuation?: number;
	start?: number;
	increment?: number;
	fade?: number;
	gap?: number;
	loop?: boolean;
	words: { text: string; increment?: number }[];
};

export type Meter = {
	signature: string;
	beats: number;
	denominator: number;
	groupStarts?: Set<number>;
};

/** Duration of one BPM pulse in whole notes. */
export const tempoUnits = {
	"1/4": {
		icon: "music-note-quarter",
		en: "q",
		fr: "n",
		label: "Quarter",
		duration: 1 / 4,
	},
	"3/8": {
		icon: "music-note-quarter-dotted",
		en: "dq",
		fr: "np",
		label: "Dotted quarter",
		duration: 3 / 8,
	},
	"1/8": {
		icon: "music-note-eighth",
		en: "e",
		fr: "c",
		label: "Eighth",
		duration: 1 / 8,
	},
} as const;
export type TempoUnit = keyof typeof tempoUnits;
const tempoSuffixes = new Map<string, TempoUnit>();
for (const unit of Object.keys(tempoUnits) as TempoUnit[]) {
	const { en, fr } = tempoUnits[unit];
	tempoSuffixes.set(en, unit);
	tempoSuffixes.set(fr, unit);
}
export function isTempoUnit(value: string | null): value is TempoUnit {
	return value !== null && Object.hasOwn(tempoUnits, value);
}

/** One-based group starts, e.g. beats 1 and 4 for 5/4 (3+2). */
export function parseSignature(signature: string): Meter | undefined {
	const match =
		/^([1-9]\d?)\/(1|2|4|8|16|32|64)(?:\s*\(\s*([1-9]\d?(?:\s*\+\s*[1-9]\d?)*)\s*\))?$/.exec(
			signature,
		);
	if (!match) return undefined;
	const beats = Number(match[1]);
	const denominator = Number(match[2]);
	if (!match[3]) return { signature, beats, denominator };
	const groupStarts = new Set<number>();
	let sum = 0;
	for (const size of match[3].split("+")) {
		groupStarts.add(sum + 1);
		sum += Number(size);
		if (sum > beats) return undefined;
	}
	return sum === beats
		? { signature, beats, denominator, groupStarts }
		: undefined;
}

export function parseAccentuation(value: string | null): number | undefined {
	if (!value?.trim()) return undefined;
	const gain = Number(value);
	return gain >= 0 && gain <= 1 ? gain : undefined;
}

export function positiveInteger(value: string | null): number | undefined {
	const n = Number(value);
	return Number.isSafeInteger(n) && n > 0 ? n : undefined;
}

/** Number of blank beats between successive prompts. */
export function gapBeats(value: string | null): number | undefined {
	if (!value?.trim()) return undefined;
	const beats = Number(value);
	return Number.isSafeInteger(beats) && beats >= 0 ? beats : undefined;
}

/** A zero duration switches prompts instantly. */
export function fadeMilliseconds(value: string | null): number | undefined {
	if (!value?.trim()) return undefined;
	const ms = Number(value);
	return Number.isFinite(ms) && ms >= 0 ? ms : undefined;
}

/** Parse the line-oriented format without treating repeated phrases as mapping keys. */
export function parsePrompts(source: string): PromptSheet {
	const sheet: PromptSheet = { words: [] };
	let words = false;
	for (const [index, raw] of source.split(/\r\n?|\n/).entries()) {
		const line = raw.replace(/#.*/, "").trim();
		if (!line) continue;
		const invalid = (name: string) =>
			new Error(`Invalid ${name} on line ${index + 1}.`);
		if (words) {
			const match = /^(.*?):\s*([+-]?\d+(?:\.\d+)?)$/.exec(line);
			const text = line === ":" ? "" : (match?.[1] ?? line).trim();
			const increment = positiveInteger(match?.[2] ?? null);
			if (match && !increment) throw invalid("prompt increment");
			sheet.words.push({ text, increment });
			continue;
		}
		const separator = line.indexOf(":");
		if (separator < 0) throw invalid("setting");
		const key = line.slice(0, separator).trim();
		const value = line.slice(separator + 1).trim();
		if (key !== "song" && value.includes(":")) throw invalid("setting");
		switch (key) {
			case "song":
				sheet.song = value;
				break;
			case "words":
				if (value) throw invalid("words header");
				words = true;
				break;
			case "tempo": {
				const match = /^(\d+(?:\.\d*)?)\s*([a-z]+)?$/i.exec(value);
				if (!match) throw invalid(key);
				const tempo = Number(match[1]);
				if (match[2]) {
					const unit = tempoSuffixes.get(match[2].toLowerCase());
					if (!unit) throw invalid("tempo unit");
					sheet.tempoUnit = unit;
				}
				if (!(tempo >= 1 && tempo <= 600)) throw invalid(key);
				sheet.tempo = tempo;
				break;
			}
			case "tempo-unit":
				if (!isTempoUnit(value)) throw invalid(key);
				sheet.tempoUnit = value;
				break;
			case "signature":
				sheet.signature = parseSignature(value);
				if (!sheet.signature)
					throw new Error(
						`Invalid signature on line ${index + 1}. Group sizes must be positive integers adding up to the numerator, as in 5/4 (3+2).`,
					);
				break;
			case "accentuation":
				sheet.accentuation = parseAccentuation(value);
				if (sheet.accentuation === undefined)
					throw new Error(
						`Invalid accentuation on line ${index + 1}. Enter a number from 0 to 1.`,
					);
				break;
			case "loop":
				if (!/^(true|false)$/i.test(value)) throw invalid(key);
				sheet.loop = value.toLowerCase() === "true";
				break;
			case "gap": {
				const gap = gapBeats(value);
				if (gap === undefined) throw invalid(key);
				sheet.gap = gap;
				break;
			}
			case "fade": {
				const fade = fadeMilliseconds(value);
				if (fade === undefined) throw invalid(key);
				sheet.fade = fade;
				break;
			}
			case "start":
			case "increment": {
				const count = positiveInteger(value);
				if (!count) throw invalid(key);
				sheet[key] = count;
				break;
			}
			default:
				throw invalid("setting");
		}
	}
	return sheet;
}
