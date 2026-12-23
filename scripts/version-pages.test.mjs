import assert from "node:assert/strict";
import { mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { versionPages } from "./version-pages.mjs";

test("Pages versions entry points, preloads and nested module imports on every deployment", async (t) => {
	const root = await mkdtemp(join(tmpdir(), "tp-pages-version-"));
	t.after(() => rm(root, { recursive: true, force: true }));
	const read = (path) => readFile(join(root, path), "utf8");
	await mkdir(join(root, "js"));
	await writeFile(
		join(root, "index.html"),
		`<script src="./js/start.js"></script>
    <link rel="modulepreload" href="./js/start.js">
    <script type="module">import './js/start.js'</script>
    <script src="https://example.org/cdn.js"></script>
    <script src="//example.org/other.js"></script>
    <script type="tp/js">import './sample.js'</script>
    <pre>&lt;script src="example.js"&gt;</pre>`,
	);
	await writeFile(
		join(root, "js/start.js"),
		`import './side.js';
    export { run } from "./action.mjs?mode=1#test";
    import(\`../lazy.js\`); import(variable);
    import "some-package/foo.js"; import "https://example.org/unrelated.js";
    const sample = "import './sample.js'";`,
	);
	for (const key of ["42-1", "42-2", "43-1"]) {
		assert.equal(await versionPages(root, key), 2);
		const html = await read("index.html");
		assert.equal(html.split(`./js/start.js?tpv=${key}`).length, 4);
		assert.ok(html.includes('src="https://example.org/cdn.js"'));
		assert.ok(html.includes('src="//example.org/other.js"'));
		assert.ok(html.includes("import './sample.js'"));
		assert.ok(html.includes('src="example.js"'));
		const js = await read("js/start.js");
		assert.ok(js.includes(`./side.js?tpv=${key}`));
		assert.ok(js.includes(`./action.mjs?mode=1&tpv=${key}#test`));
		assert.ok(js.includes(`../lazy.js?tpv=${key}`));
		assert.equal(js.match(/tpv=/g).length, 3);
		assert.ok(js.includes("import(variable)"));
		assert.equal(await versionPages(root, key), 0);
	}
	await assert.rejects(versionPages(root, "bad&value"), /invalid/);
});

test("the legacy tp-docs component resolver forwards its deployment query once", async (t) => {
	const root = await mkdtemp(join(tmpdir(), "tp-legacy-pages-"));
	t.after(() => rm(root, { recursive: true, force: true }));
	const file = join(root, "component-imports.js");
	await writeFile(
		file,
		"export function getTpComponentModuleUrl() {}\nconst load = url => import(url);",
	);
	const preload = join(root, "tp-loader.js");
	const viewer = join(root, "html-viewer.js");
	await writeFile(
		preload,
		'export const files = `{"tp-icon":["components/icon/icon.js"]}`;',
	);
	await writeFile(viewer, "export const loader = resolve(`tp-loader.js`);");
	assert.equal(await versionPages(root, "42-1"), 3);
	assert.equal(await versionPages(root, "42-2"), 2);
	assert.equal(await versionPages(root, "42-2"), 0);
	assert.ok((await readFile(preload, "utf8")).includes('icon.js?tpv=42-2"'));
	assert.ok(
		(await readFile(viewer, "utf8")).includes("tp-loader.js?tpv=42-2`"),
	);
	assert.match(
		await readFile(file, "utf8"),
		/import\(url \+ new URL\(import.meta.url\).search\)/,
	);
});
