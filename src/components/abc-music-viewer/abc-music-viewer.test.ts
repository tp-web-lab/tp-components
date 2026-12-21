import { readFileSync } from "node:fs";
import abcjs from "abcjs";
import { afterEach, expect, it, vi } from "vitest";
import "./abc-music-viewer.js";

const abc = "X:1\nT:Scale\nK:C\nC D E F|";
const edited = abc.replace("Scale", "Edited");
afterEach(() => {
	document.body.replaceChildren();
	vi.unstubAllGlobals();
});
function setup(attrs: Record<string, string> = {}) {
	const v = document.createElement("tp-abc-music-viewer");
	for (const [k, x] of Object.entries(attrs)) v.setAttribute(k, x);
	v.innerHTML = `<script type="tp/abc">${abc}</script>`;
	document.body.append(v);
	return v;
}
it("renders the script, updates the score and resets", async () => {
	const v = setup();
	await vi.waitFor(() =>
		expect(v.querySelector("tp-abc-music svg")).toBeTruthy(),
	);
	expect(v.getValue()).toBe(abc);
	await v.setValue(edited);
	expect(v.querySelector("tp-abc-music")?.value).toBe(edited);
	v.reset();
	await vi.waitFor(() =>
		expect(v.querySelector("tp-abc-music")?.value).toBe(abc),
	);
});
it("uses value before script and forwards compact playback options", async () => {
	const v = setup({ value: edited, lite: "", play: "", cursor: "" });
	await vi.waitFor(() =>
		expect(
			v
				.querySelector("tp-abc-music[play][lite][cursor]")
				?.getAttribute("value"),
		).toBe(edited),
	);
	v.showLanguageHelp();
	const tunes = Array.from(
		v.querySelectorAll("tp-drawer[open] pre code"),
		(block) => block.textContent ?? "",
	);
	expect(tunes).toHaveLength(6);
	const book = abcjs.parseOnly(tunes.join("\n\n"));
	expect(book).toHaveLength(tunes.length);
	for (const tune of book) {
		expect(tune.warnings ?? []).toEqual([]);
		expect(tune.lines.length).toBeGreaterThan(0);
	}
	v.transpose = 2;
	expect(v.querySelector("tp-abc-music")?.transpose).toBe(2);
	v.removeAttribute("value");
	await vi.waitFor(() =>
		expect(v.querySelector("tp-abc-music")?.value).toBe(abc),
	);
});
it("loads external ABC before value and preserves tune books", async () => {
	const book = `${abc}\n\n${edited.replace("X:1", "X:32")}`;
	vi.stubGlobal(
		"fetch",
		vi.fn(async () => new Response(book)),
	);
	const v = setup({ src: "/viewer-book.abc", value: edited, "tune-id": "32" });
	await vi.waitFor(() =>
		expect(v.querySelector("tp-abc-music")?.tunes.length).toBe(2),
	);
	expect(v.getValue()).toBe(book);
	expect(v.querySelector("tp-abc-music")?.tuneId).toBe("32");
});
it("routes score exports to the visible tune in the viewer", async () => {
	const viewer = setup();
	const score = await vi.waitFor(() => {
		const score = viewer.querySelector("tp-abc-music");
		expect(score?.querySelector("tp-save-image")).toBeTruthy();
		expect(score?.querySelector("tp-save-audio")).toBeTruthy();
		if (!score) throw new Error("Missing ABC score");
		return score;
	});
	const saveMidi = vi.spyOn(score, "saveMidi").mockResolvedValue();
	const saveImage = vi.spyOn(score, "saveImage").mockResolvedValue();
	const saveAudio = vi.spyOn(score, "saveAudio").mockResolvedValue(true);
	const midiButton = score.querySelector(
		'tp-icon-button[name="midi"][library="languages"]',
	);
	expect(midiButton?.getAttribute("label")).toBe("Save MIDI");
	(midiButton as HTMLElement).click();
	expect(saveMidi).toHaveBeenCalledOnce();
	saveMidi.mockClear();
	await viewer.saveImage("png");
	await viewer.saveMidi();
	expect(await viewer.saveAudio()).toBe(true);
	expect(saveImage).toHaveBeenCalledWith("png");
	expect(saveMidi).toHaveBeenCalledOnce();
	expect(saveAudio).toHaveBeenCalledOnce();
});
it("runs edited ABC and switches between score and generated HTML", async () => {
	const v = setup();
	await vi.waitFor(() => expect(v.querySelector("tp-abc-music")).toBeTruthy());
	await v.toggleCode();
	const editor = await vi.waitFor(() => {
		const e = v.querySelector(
			"tp-code-editor",
		) as import("../code-editor/code-editor.js").TpCodeEditor;
		expect(e).toBeTruthy();
		return e;
	});
	editor.setValue(edited);
	const score = v.querySelector("tp-abc-music");
	v.querySelector<HTMLElement>('[data-role="language-help"]')?.click();
	const drawer = v.querySelector("tp-drawer[data-language-help]");
	expect(drawer?.getAttribute("label")).toBe("ABC music cheat sheet");
	expect(drawer?.hasAttribute("open")).toBe(true);
	expect(v.getValue()).toBe(edited);
	expect(v.querySelector("tp-abc-music")).toBe(score);
	drawer?.querySelector<HTMLElement>("[data-tp-drawer-close]")?.click();
	expect(drawer?.hasAttribute("open")).toBe(false);
	await v.run();
	expect(v.querySelector("tp-abc-music")?.value).toBe(edited);
	await v.selectOutputMode("html");
	expect(v.querySelector('[data-role="output"] tp-code-editor')).toBeTruthy();
	await v.selectOutputMode("render");
	expect(v.querySelector("tp-abc-music")?.value).toBe(edited);
});

it("keeps the score examples in order and renders each declarative viewer example", async () => {
	const file = (name: string) =>
		readFileSync(
			`public/docs/components/${name}/examples/examples.html`,
			"utf8",
		);
	const html = file("abc-music-viewer");
	const content = (source: string) =>
		source
			.split("\n")
			.filter((line) => !line.trimStart().startsWith("import "))
			.join("\n")
			.replace(/\n\n(?= {4}<div role="example")/g, "\n");
	expect(content(html).replaceAll("tp-abc-music-viewer", "tp-abc-music")).toBe(
		content(file("abc-music")),
	);
	vi.stubGlobal(
		"fetch",
		async (url: string) =>
			new Response(
				readFileSync(
					`public${new URL(url, document.baseURI).pathname}`,
					"utf8",
				),
			),
	);
	const host = document.createElement("div");
	host.innerHTML = html;
	const template = host.querySelector("template");
	if (!template) throw new Error("Missing ABC examples template");
	const examples = template.content.querySelectorAll("tp-abc-music-viewer");
	expect(examples.length).toBeGreaterThan(0);
	for (const viewer of examples) {
		document.body.replaceChildren(viewer);
		await vi.waitFor(() =>
			expect(viewer.querySelector("tp-abc-music .abcjs-note")).toBeTruthy(),
		);
	}
});
