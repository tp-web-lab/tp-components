import { afterEach, expect, it, vi } from "vitest";
import * as kokoro from "./kokoro.js";
import "./text-to-speech.js";

afterEach(() => {
	document.body.replaceChildren();
	vi.restoreAllMocks();
	vi.unstubAllGlobals();
});

it("encodes 24 kHz mono samples with a valid WAV data chunk", async () => {
	const wav = kokoro.wave([new Float32Array([0, 1]), new Float32Array([-1])]);
	const bytes = await new Promise<ArrayBuffer>((resolve, reject) => {
		const reader = new FileReader();
		reader.onload = () => resolve(reader.result as ArrayBuffer);
		reader.onerror = reject;
		reader.readAsArrayBuffer(wav);
	});
	const view = new DataView(bytes);
	expect(new TextDecoder().decode(bytes.slice(36, 40))).toBe("data");
	expect(view.getUint32(40, true)).toBe(6);
	expect(view.getUint32(24, true)).toBe(24000);
	expect(view.getInt16(48, true)).toBe(-32767);
});

it("selects compatible voices and rejects unknown languages before loading", async () => {
	expect(kokoro.kokoroVoices("fr-FR").map((v) => v.name)).toEqual(["ff_siwis"]);
	expect(kokoro.kokoroVoices("en-GB")[0]?.lang).toBe("en-GB");
	expect(kokoro.kokoroVoices("en-US")[0]?.lang).toBe("en-US");
	await expect(
		kokoro.synthesizeKokoro("Hallo", "de", "", 1, new AbortController().signal),
	).rejects.toThrow("English or French");
});

it("stops a pending synthesis without playing stale results", async () => {
	const synth = vi
		.spyOn(kokoro, "synthesizeKokoro")
		.mockResolvedValue(new Blob());
	const play = vi.spyOn(HTMLMediaElement.prototype, "play").mockResolvedValue();
	const speech = document.createElement("tp-text-to-speech");
	speech.engine = "kokoro";
	speech.lang = "fr-FR";
	speech.setAttribute("value", "Bonjour");
	document.body.append(speech);
	await vi.waitFor(() =>
		expect(speech.hasAttribute("data-tp-speech-ready")).toBe(true),
	);
	const reading = speech.speak();
	speech.stop();
	await reading;
	expect(synth.mock.calls[0]?.[4].aborted).toBe(true);
	expect(play).not.toHaveBeenCalled();
	expect(speech.querySelector("a")).toBeNull();
});
