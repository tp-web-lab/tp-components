import assert from "node:assert/strict";
import { mkdtemp, readFile, rm, symlink, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { Readable } from "node:stream";
import { test } from "vitest";
import { kokoroWriter } from "./kokoro-notes.mjs";

test("local writer only replaces tagged Kokoro WAVs in public/notes", async (t) => {
	const root = await mkdtemp(join(tmpdir(), "tp-voice-"));
	t.onTestFinished(() => rm(root, { recursive: true, force: true }));
	const write = kokoroWriter(root);
	const host = "127.0.0.1:4173";
	async function post(name, bytes, origin = `http://${host}`) {
		const req = Object.assign(Readable.from([bytes]), {
			url: `/${name}`,
			method: "POST",
			headers: { host, origin, "content-type": "audio/wav" },
			socket: { remoteAddress: "127.0.0.1" },
		});
		let code;
		await write(req, {
			writeHead(status) {
				code = status;
			},
			end() {},
		});
		return code;
	}
	const wav = Buffer.alloc(120);
	wav.write("RIFF");
	wav.writeUInt32LE(112, 4);
	wav.write("WAVEfmt ", 8);
	wav.writeUInt32LE(16, 16);
	wav.writeUInt16LE(1, 20);
	wav.writeUInt16LE(1, 22);
	wav.writeUInt32LE(24000, 24);
	wav.writeUInt32LE(48000, 28);
	wav.writeUInt16LE(2, 32);
	wav.writeUInt16LE(16, 34);
	wav.write("data", 36);
	wav.writeUInt32LE(4, 40);
	wav.write("tpKO", 48);
	wav.writeUInt32LE(64, 52);
	wav.write("a".repeat(64), 56);
	assert.equal(await post("square.wav", wav, "https://other.invalid"), 403);
	assert.equal(await post("../square.wav", wav), 400);
	assert.equal(await post("square.wav", wav.subarray(0, 44)), 422);
	assert.equal(await post("square.wav", wav), 204);
	wav.write("b".repeat(64), 56);
	assert.equal(await post("square.wav", wav), 204);
	const file = join(root, "notes", "square.wav");
	assert.deepEqual(await readFile(file), wav);
	await writeFile(file, "personal");
	assert.equal(await post("square.wav", wav), 409);
	assert.equal(await readFile(file, "utf8"), "personal");
	await symlink(file, join(root, "notes", "other.wav"));
	assert.equal(await post("other.wav", wav), 409);
});
