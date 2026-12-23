/** @module components/text-to-speech/kokoro */
const cdn = "https://cdn.jsdelivr.net/npm/";
const ortBase = `${cdn}onnxruntime-web@1.22.0/dist/`;
const phonemeBase = `${cdn}espeak-phonemizer@0.2.0/dist`;
const modelBase =
	"https://huggingface.co/onnx-community/Kokoro-82M-v1.0-ONNX/resolve/main/";

/** @internal Voice IDs correspond to the style files distributed with Kokoro. */
export function kokoroVoices(language: string) {
	const family = language.toLowerCase().split("-")[0];
	if (family === "fr") return [{ name: "ff_siwis", lang: "fr-FR" }];
	if (family !== "en") return [];
	const us = ["af_heart", "am_michael"].map((name) => ({
		name,
		lang: "en-US",
	}));
	const gb = ["bf_alice", "bm_george"].map((name) => ({ name, lang: "en-GB" }));
	return language.toLowerCase() === "en-gb" ? [...gb, ...us] : [...us, ...gb];
}

async function resource(url: string) {
	const response = await fetch(url);
	if (!response.ok)
		throw new Error(`Cannot download Kokoro resources (${response.status}).`);
	return response;
}

type Runtime = {
	env: { wasm: { numThreads: number; wasmPaths: string; proxy: boolean } };
	Tensor: new (
		type: string,
		data: BigInt64Array | Float32Array,
		dims: number[],
	) => unknown;
	InferenceSession: {
		create(data: ArrayBuffer): Promise<{
			run(
				input: Record<string, unknown>,
			): Promise<{ waveform: { data: Float32Array } }>;
		}>;
	};
};
type Phonemizer = {
	initialize(path: string): Promise<void>;
	setVoice(name: string): Promise<void>;
	getPhonemes(text: string): Array<{ phonemes: string; terminator: string }>;
};

async function load() {
	const ort: Runtime = await import(
		/* @vite-ignore */ `${ortBase}ort.wasm.min.mjs`
	);
	const ipa: Phonemizer = await import(
		/* @vite-ignore */ `${phonemeBase}/espeak.mjs`
	);
	ort.env.wasm.numThreads = 1;
	ort.env.wasm.wasmPaths = ortBase;
	ort.env.wasm.proxy = typeof Worker !== "undefined";
	const [session, tokenizer] = await Promise.all([
		resource(`${modelBase}onnx/model_quantized.onnx`)
			.then((r) => r.arrayBuffer())
			.then((bytes) => ort.InferenceSession.create(bytes)),
		resource(`${modelBase}tokenizer.json`).then((r) => r.json()),
		ipa.initialize(phonemeBase),
	]);
	const vocab: Record<string, number> = tokenizer.model.vocab;
	return { ort, ipa, session, vocab };
}

let ready: ReturnType<typeof load> | undefined;
const styles = new Map<string, Float32Array>();
let queue = Promise.resolve();

async function generate(
	text: string,
	language: string,
	voice: string,
	speed: number,
	signal: AbortSignal,
) {
	signal.throwIfAborted();
	const voices = kokoroVoices(language);
	const selected = voice ? voices.find((v) => v.name === voice) : voices[0];
	if (!selected)
		throw new Error("Choose a Kokoro voice matching English or French.");
	if (text.length > 1000)
		throw new Error("Use up to 1,000 characters for this Kokoro preview.");
	ready ??= load().catch((error) => {
		ready = undefined;
		throw error;
	});
	const { ort, ipa, session, vocab } = await ready;
	signal.throwIfAborted();
	let stylesForVoice = styles.get(selected.name);
	if (!stylesForVoice) {
		const response = await resource(
			`${cdn}kokoro-js@1.2.1/voices/${selected.name}.bin`,
		);
		stylesForVoice = new Float32Array(await response.arrayBuffer());
		styles.set(selected.name, stylesForVoice);
	}
	await ipa.setVoice(
		selected.lang === "fr-FR"
			? "fr"
			: selected.lang === "en-GB"
				? "en-gb-x-rp"
				: "en-us",
	);
	const chunks: Float32Array[] = [];
	for (const { phonemes, terminator } of ipa.getPhonemes(text)) {
		const phones = (phonemes + terminator)
			.replace(/\([a-z-]+\)/g, "")
			.replace(/ʲ/g, "j");
		const tokens = Array.from(phones, (c) => vocab[c]).filter(
			(n): n is number => n !== undefined,
		);
		for (let i = 0; i < tokens.length; i += 510) {
			signal.throwIfAborted();
			const part = tokens.slice(i, i + 510);
			const offset = Math.min(part.length, 509) * 256;
			const result = await session.run({
				input_ids: new ort.Tensor(
					"int64",
					BigInt64Array.from([0, ...part, 0], BigInt),
					[1, part.length + 2],
				),
				style: new ort.Tensor(
					"float32",
					stylesForVoice.slice(offset, offset + 256),
					[1, 256],
				),
				speed: new ort.Tensor("float32", new Float32Array([speed]), [1]),
			});
			chunks.push(result.waveform.data);
		}
	}
	signal.throwIfAborted();
	if (!chunks.length) throw new Error("No pronounceable text.");
	return wave(chunks);
}

/** @internal Serialize access to the shared phonemizer and WASM session. */
export function synthesizeKokoro(
	text: string,
	language: string,
	voice: string,
	speed: number,
	signal: AbortSignal,
) {
	const next = queue.then(() => generate(text, language, voice, speed, signal));
	queue = next.then(
		() => {},
		() => {},
	);
	return next;
}

// Kokoro emits mono 24 kHz samples. Use the same WAV for playback and export.
export function wave(chunks: Float32Array[]) {
	const size = chunks.reduce((n, chunk) => n + chunk.length * 2, 0);
	const bytes = new Uint8Array(44 + size);
	const view = new DataView(bytes.buffer);
	const encoder = new TextEncoder();
	bytes.set(encoder.encode("RIFF"), 0);
	bytes.set(encoder.encode("WAVEfmt "), 8);
	bytes.set(encoder.encode("data"), 36);
	view.setUint32(4, size + 36, true);
	view.setUint32(16, 16, true);
	view.setUint16(20, 1, true);
	view.setUint16(22, 1, true);
	view.setUint32(24, 24000, true);
	view.setUint32(28, 48000, true);
	view.setUint16(32, 2, true);
	view.setUint16(34, 16, true);
	view.setUint32(40, size, true);
	let index = 44;
	for (const chunk of chunks)
		for (const sample of chunk) {
			view.setInt16(index, Math.max(-1, Math.min(1, sample)) * 32767, true);
			index += 2;
		}
	return new Blob([bytes], { type: "audio/wav" });
}
