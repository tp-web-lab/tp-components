import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { documentArchive } from "./document-archive.mjs";

test("the archive supports both the original Vite callback and file inventories", t => {
	const publicDir = mkdtempSync(join(tmpdir(), "tp-archive-"));
	t.after(() => rmSync(publicDir, { recursive: true, force: true }));
	mkdirSync(join(publicDir, "docs"));
	writeFileSync(join(publicDir, "docs", "chapter.rst"), "");
	writeFileSync(join(publicDir, "book.css"), "");
	const inventory = options => {
		const plugin = documentArchive(options);
		plugin.configResolved({ publicDir });
		return () => plugin.transformIndexHtml()[0].attrs.content;
	};
	assert.equal(inventory()(), "docs/chapter.rst");
	const oldConfig = inventory(() => ["original/book.pdf"]);
	assert.equal(oldConfig(), "book.css docs/chapter.rst original/book.pdf");
	assert.equal(inventory({
		include: ["docs", "book.css"],
		extraFiles: ["original/book.pdf"],
	})(), oldConfig());
	let file = "one.html";
	const dynamic = inventory({ extraFiles: () => [file] });
	assert.equal(dynamic(), "docs/chapter.rst one.html");
	file = "two.html";
	assert.equal(dynamic(), "docs/chapter.rst two.html");
});
