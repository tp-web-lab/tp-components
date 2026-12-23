/** Development-only writer for locally generated narration. */
import { randomUUID } from "node:crypto";
import {
	lstat,
	mkdir,
	readFile,
	rename,
	rm,
	writeFile,
} from "node:fs/promises";
import { join } from "node:path";

const limit = 16 * 1024 * 1024;
function generated(bytes) {
	return (
		bytes.length >= 118 &&
		bytes.toString("ascii", 0, 4) === "RIFF" &&
		bytes.readUInt32LE(4) === bytes.length - 8 &&
		bytes.toString("ascii", 8, 16) === "WAVEfmt " &&
		bytes.readUInt32LE(16) === 16 &&
		bytes.readUInt16LE(20) === 1 &&
		bytes.readUInt16LE(22) === 1 &&
		bytes.readUInt32LE(24) === 24000 &&
		bytes.readUInt16LE(34) === 16 &&
		bytes.toString("ascii", 36, 40) === "data" &&
		bytes.readUInt32LE(40) === bytes.length - 116 &&
		bytes.toString("ascii", bytes.length - 72, bytes.length - 68) === "tpKO" &&
		bytes.readUInt32LE(bytes.length - 68) === 64 &&
		/^[0-9a-f]{64}$/.test(bytes.toString("utf8", bytes.length - 64))
	);
}

export function kokoroWriter(publicDir) {
	const folder = join(publicDir, "notes");
	return async (req, res) => {
		const send = (status) => {
			res.writeHead(status, { "Cache-Control": "no-store" });
			res.end();
		};
		const host = req.headers.host;
		if (
			!["127.0.0.1", "::1", "::ffff:127.0.0.1"].includes(
				req.socket.remoteAddress,
			) ||
			!/^(?:127\.0\.0\.1|localhost|\[::1\])(?::\d+)?$/.test(host) ||
			req.headers.origin !==
				`${req.socket.encrypted ? "https" : "http"}://${host}`
		)
			return send(403);
		if (req.method !== "POST") return send(405);
		const match = /^\/([a-zA-Z0-9][a-zA-Z0-9_-]{0,95}\.wav)$/.exec(req.url);
		if (!match || req.headers["content-type"] !== "audio/wav") return send(400);
		try {
			const chunks = [];
			let length = 0;
			for await (const part of req) {
				length += part.length;
				if (length > limit) return send(413);
				chunks.push(part);
			}
			const wav = Buffer.concat(chunks);
			if (!generated(wav)) return send(422);
			await mkdir(folder, { recursive: true });
			if (!(await lstat(folder)).isDirectory()) return send(403);
			const file = join(folder, match[1]);
			try {
				const previous = await lstat(file);
				if (
					!previous.isFile() ||
					previous.size > limit ||
					!generated(await readFile(file))
				)
					return send(409);
			} catch (error) {
				if (error.code !== "ENOENT") throw error;
			}
			const temp = join(folder, `.${randomUUID()}.tmp`);
			try {
				await writeFile(temp, wav, { flag: "wx" });
				await rename(temp, file);
			} finally {
				await rm(temp, { force: true });
			}
			send(204);
		} catch {
			send(500);
		}
	};
}

export function kokoroNotesPlugin() {
	return {
		name: "tp-kokoro-notes",
		apply: "serve",
		config: () => ({
			define: { "import.meta.env.TP_KOKORO_WRITER": true },
			server: {
				watch: { ignored: ["**/public/notes/*.wav", "**/public/notes/.*.tmp"] },
			},
		}),
		configureServer(server) {
			server.middlewares.use(
				"/api/tp-kokoro",
				kokoroWriter(server.config.publicDir),
			);
		},
	};
}
