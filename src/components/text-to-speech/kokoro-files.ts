/** @module components/text-to-speech/kokoro-files */
import { kokoroVoices, synthesizeKokoro } from "./kokoro.js";

const filename = /^(?:\/?notes\/)?([a-zA-Z0-9][a-zA-Z0-9_-]{0,95}\.wav)$/;
const version = "kokoro-82m-v1.0-q8-espeak-0.2.0-r1";
const encoder = new TextEncoder();

/** @internal Other audio paths retain ordinary recording playback. */
export function noteFilename(audio: string) {
	return filename.exec(audio)?.[1];
}

/** @internal A RIFF extension preserves the provenance when the file is published. */
export async function stampWave(wave: Blob, key: string) {
	const header = await wave.slice(0, 8).arrayBuffer();
	new DataView(header).setUint32(4, wave.size + 72 - 8, true);
	return new Blob(
		[header, wave.slice(8), "tpKO", new Uint8Array([64, 0, 0, 0]), key],
		{ type: "audio/wav" },
	);
}

async function stamp(wav: Blob) {
	if (wav.size < 116) return "";
	const end = await wav.slice(-72).arrayBuffer();
	const text = new TextDecoder().decode(end);
	return text.startsWith("tpKO") &&
		new DataView(end).getUint32(4, true) === 64 &&
		/^[0-9a-f]{64}$/.test(text.slice(8))
		? text.slice(8)
		: "";
}

async function readFile(url: string, signal: AbortSignal) {
	try {
		const response = await fetch(url, { signal, cache: "no-cache" });
		if (
			!response.ok ||
			response.headers.get("content-type")?.includes("text/html")
		)
			return;
		const wav = await response.blob();
		const header = new TextDecoder().decode(
			await wav.slice(0, 12).arrayBuffer(),
		);
		if (header.startsWith("RIFF") && header.endsWith("WAVE")) return wav;
	} catch {
		signal.throwIfAborted();
	}
}

/** @internal Resolve a Beamer narration from the published WAV, browser cache or local model. */
export async function narrationWave(
	audio: string,
	text: string,
	lang: string,
	voice: string,
	rate: number,
	signal: AbortSignal,
): Promise<Blob> {
	const generate = () => synthesizeKokoro(text, lang, voice, rate, signal);
	if (!globalThis.crypto?.subtle) return generate();
	const actualVoice = voice || kokoroVoices(lang)[0]?.name;
	const input = JSON.stringify([version, text, lang, actualVoice, rate]);
	const hash = await crypto.subtle.digest("SHA-256", encoder.encode(input));
	const key = Array.from(new Uint8Array(hash), (n) =>
		n.toString(16).padStart(2, "0"),
	).join("");
	const named = noteFilename(audio);
	const name = named ?? `kokoro-${key}.wav`;
	const dev = import.meta.env?.TP_KOKORO_WRITER === true;
	const url = new URL(
		`${dev || audio.startsWith("/") ? "/" : ""}notes/${name}`,
		document.baseURI,
	);
	signal.throwIfAborted();
	const published = await readFile(url.href, signal);
	if (published) {
		const existing = await stamp(published);
		if (existing === key || !existing) return published;
	}
	const cacheKey = new URL(`./kokoro-${key}.wav`, url).href;
	let cache: Cache | undefined;
	let wav: Blob | undefined;
	try {
		cache = await globalThis.caches?.open("tp-kokoro-v1");
		const cached = await (await cache?.match(cacheKey))?.blob();
		if (cached && (await stamp(cached)) === key) wav = cached;
	} catch {
		/* Storage may be disabled in an embedded viewer. */
	}
	signal.throwIfAborted();
	if (!wav) {
		wav = await stampWave(await generate(), key);
		signal.throwIfAborted();
		try {
			await cache?.put(cacheKey, new Response(wav));
		} catch {
			/* Local playback still works without cache space. */
		}
	}
	signal.throwIfAborted();
	if (dev) {
		try {
			const saved = await fetch(`/api/tp-kokoro/${name}`, {
				method: "POST",
				body: wav,
				signal,
			});
			if (!saved.ok) throw new Error(String(saved.status));
		} catch (error) {
			signal.throwIfAborted();
			console.warn(
				`Could not save notes/${name}. Use Download WAV instead.`,
				error,
			);
		}
	}
	return wav;
}
