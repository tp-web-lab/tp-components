// @vitest-environment node
import { afterEach, expect, it, vi } from "vitest";
import * as kokoro from "./kokoro.js";
import { narrationWave, noteFilename } from "./kokoro-files.js";

afterEach(() => {
	vi.restoreAllMocks();
	vi.unstubAllGlobals();
});

it("reuses a published WAV, invalidates a changed note or voice and preserves human audio", async () => {
	vi.stubGlobal("document", { baseURI: "http://localhost:4173/" });
	let disk: Blob | undefined;
	const synth = vi
		.spyOn(kokoro, "synthesizeKokoro")
		.mockImplementation(async () =>
			kokoro.wave([new Float32Array([0, 1, -1])]),
		);
	const request = vi.fn(async (_path: string, init: RequestInit) => {
		if (init.method === "POST") return new Response(null, { status: 204 });
		return disk ? new Response(disk) : new Response(null, { status: 404 });
	});
	vi.stubGlobal("fetch", request);
	const render = (text: string, voice = "bf_alice", audio = "notes/test.wav") =>
		narrationWave(audio, text, "en-GB", voice, 1, new AbortController().signal);
	disk = await render("First");
	expect(synth).toHaveBeenCalledOnce();
	expect(await (await render("First")).arrayBuffer()).toEqual(
		await disk.arrayBuffer(),
	);
	expect(synth).toHaveBeenCalledOnce();
	disk = await render("Updated");
	expect(synth).toHaveBeenCalledTimes(2);
	disk = await render("Updated", "bm_george");
	expect(synth).toHaveBeenCalledTimes(3);
	disk = kokoro.wave([new Float32Array([1, 0])]);
	expect((await render("Personal")).size).toBe(disk.size);
	expect(synth).toHaveBeenCalledTimes(3);
	disk = undefined;
	request.mockClear();
	await render("Unnamed", "bf_alice", "");
	expect(request.mock.calls[0]?.[0]).toMatch(
		/\/notes\/kokoro-[a-f0-9]{64}\.wav$/,
	);
	expect(noteFilename("../unsafe.wav")).toBeUndefined();
	expect(noteFilename("https://example.org/a.wav")).toBeUndefined();
});

it("restores a missing named file from the browser cache without loading Kokoro again", async () => {
	vi.stubGlobal("document", { baseURI: "http://localhost:4173/" });
	const blobs = new Map<string, Response>();
	vi.stubGlobal("caches", {
		open: async () => ({
			match: async (key: string) => blobs.get(key)?.clone(),
			put: async (key: string, response: Response) => blobs.set(key, response),
		}),
	});
	const synth = vi
		.spyOn(kokoro, "synthesizeKokoro")
		.mockImplementation(async () => kokoro.wave([new Float32Array([0, 1])]));
	const post = vi.fn();
	vi.stubGlobal("fetch", async (path: string, init: RequestInit) => {
		if (init.method === "POST") {
			post(path);
			return new Response(null, { status: 204 });
		}
		return new Response(null, { status: 404 });
	});
	const read = (name: string) =>
		narrationWave(
			name,
			"Look.",
			"en-GB",
			"bf_alice",
			1,
			new AbortController().signal,
		);
	await read("notes/a.wav");
	await read("notes/b.wav");
	expect(synth).toHaveBeenCalledOnce();
	expect(blobs.size).toBe(1);
	if (import.meta.env.TP_KOKORO_WRITER === true)
		expect(post).toHaveBeenCalledWith("/api/tp-kokoro/b.wav");
	else expect(post).not.toHaveBeenCalled();
});
