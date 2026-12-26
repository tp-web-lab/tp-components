import { afterEach, expect, it, vi } from "vitest";
import { chooseSaveTarget, saveBlob } from "../../utilities/save-file.js";
import "./metronome-viewer.js";

vi.mock("../../utilities/save-file.js", () => ({
	chooseSaveTarget: vi.fn(),
	saveBlob: vi.fn(),
}));

afterEach(() => {
	document.body.replaceChildren();
	vi.restoreAllMocks();
	vi.resetAllMocks();
	vi.unstubAllGlobals();
});

const sheet = "tempo: 96\nsignature: 5/4\nwords:\n  Été: 5\n  Loin d’ici";
async function mount(showCode = true) {
	vi.spyOn(window, "getComputedStyle").mockImplementation(
		(element) => (element as HTMLElement).style,
	);
	vi.stubGlobal(
		"ResizeObserver",
		class {
			observe() {}
			unobserve() {}
			disconnect() {}
		},
	);
	const viewer = document.createElement("tp-metronome-viewer");
	viewer.toggleAttribute("show-code", showCode);
	viewer.value = "tempo: 120";
	document.body.append(viewer);
	await vi.waitFor(
		() => expect(viewer.querySelector("tp-metronome")).toBeTruthy(),
		{ timeout: 5000 },
	);
	if (showCode)
		await vi.waitFor(
			() =>
				expect(viewer.querySelector("tp-code-editor")?.getValue()).toBe(
					"tempo: 120",
				),
			{ timeout: 5000 },
		);
	return viewer;
}

it("links the cheat sheet to the prompt sheet grammar", async () => {
	const viewer = await mount();
	viewer.showLanguageHelp();
	const link = viewer.querySelector<HTMLAnchorElement>(
		'tp-drawer[data-language-help] a[href$="/components/metronome/index.md#prompt-sheet-grammar-ebnf"]',
	);
	expect(link?.textContent).toBe("Prompt sheet grammar (EBNF)");
	expect(link?.target).toBe("_blank");
});

it("displays the song from the source or viewer attribute", async () => {
	const viewer = await mount();
	const source = `song: Été\n${sheet}`;
	await viewer.setValue(source);
	const title = () =>
		viewer.querySelector("[data-tp-metronome-song]")?.textContent;
	expect(title()).toBe("Été");
	viewer.setAttribute("song", "Reprise");
	expect(title()).toBe("Reprise");
	expect(viewer.getValue()).toBe(source);
	viewer.removeAttribute("song");
	expect(title()).toBe("Été");
});

it("offers 10/8 in the preview and reads it from the prompt sheet", async () => {
	const viewer = await mount();
	const options = viewer.querySelectorAll("tp-metronome tp-radio-list li");
	expect(Array.from(options, (item) => item.textContent.trim())).toContain(
		"10/8",
	);
	await viewer.setValue("tempo: 96\nsignature: 10/8");
	expect(viewer.querySelector("tp-metronome")?.signature).toBe("10/8");
});

it("saves the editor before Run and respects cancellation", async () => {
	const viewer = await mount();
	viewer.querySelector("tp-code-editor")?.setValue(sheet);
	vi.mocked(chooseSaveTarget)
		.mockResolvedValueOnce({ filename: "song.song" })
		.mockResolvedValueOnce(null);
	viewer.querySelector<HTMLElement>('tp-icon-button[label="Save as"]')?.click();
	await vi.waitFor(() => expect(saveBlob).toHaveBeenCalledOnce());
	expect(chooseSaveTarget).toHaveBeenCalledWith(
		expect.objectContaining({
			extension: ".song",
			suggestedName: "metronome.song",
			mimeType: "text/plain",
		}),
	);
	const blob = vi.mocked(saveBlob).mock.calls[0]?.[0];
	if (!blob) throw new Error("Missing file");
	const reader = new FileReader();
	reader.readAsText(blob);
	await vi.waitFor(() => expect(reader.result).toBe(sheet));
	viewer.readonly = true;
	await viewer.saveAs();
	expect(chooseSaveTarget).toHaveBeenCalledTimes(2);
	expect(saveBlob).toHaveBeenCalledOnce();
});

it("loads a local sheet into the editor and an idle preview", async () => {
	const viewer = await mount();
	const input = viewer.querySelector<HTMLInputElement>(
		'input[type=file][accept=".song,.txt"]',
	);
	if (!input) throw new Error("Missing file chooser");
	const open = vi.spyOn(input, "click").mockImplementation(() => {});
	viewer.querySelector<HTMLElement>('tp-icon-button[label="Load"]')?.click();
	expect(open).toHaveBeenCalledOnce();
	const file = new File([sheet], "test.SONG");
	Object.defineProperty(file, "text", { value: async () => sheet });
	Object.defineProperty(input, "files", { value: [file] });
	input.dispatchEvent(new Event("change"));
	await vi.waitFor(() =>
		expect(viewer.querySelector("tp-metronome")?.tempo).toBe(96),
	);
	expect(viewer.getValue()).toBe(sheet);
	expect(viewer.querySelector("tp-metronome")?.playing).toBe(false);
	viewer.reset();
	await vi.waitFor(() => expect(viewer.getValue()).toBe("tempo: 120"));
	const legacy = new File([sheet], "legacy.txt");
	Object.defineProperty(legacy, "text", { value: async () => sheet });
	await viewer.load(legacy);
	expect(viewer.getValue()).toBe(sheet);
});

it("preserves the source for invalid files and in read-only mode", async () => {
	const viewer = await mount();
	await expect(viewer.load(new File([], "wrong.html"))).rejects.toThrow(".txt");
	viewer.readonly = true;
	const load = viewer.querySelector('tp-icon-button[label="Load"]');
	expect(load?.hasAttribute("disabled")).toBe(true);
	await viewer.load(new File([sheet], "song.txt"));
	expect(viewer.getValue()).toBe("tempo: 120");
	viewer.readonly = false;
	expect(load?.hasAttribute("disabled")).toBe(false);
});

it("previews grouped signatures, shows validation errors and respects an attribute override", async () => {
	const viewer = await mount();
	await viewer.setValue("signature: 5/4 (3+3)");
	expect(
		viewer.querySelector("tp-metronome [role=status]")?.textContent,
	).toContain("signature");
	await viewer.setValue("signature: 5/4 (3+2)\naccentuation: 0.25");
	const preview = () => viewer.querySelector("tp-metronome");
	expect(preview()?.signature).toBe("5/4 (3+2)");
	expect(preview()?.accentuation).toBe(0.25);
	expect(preview()?.querySelector("[role=status]")?.textContent).toBe("");
	viewer.setAttribute("accentuation", "0");
	expect(preview()?.accentuation).toBe(0);
	viewer.removeAttribute("accentuation");
	expect(preview()?.accentuation).toBe(0.25);
	const groups = preview()?.querySelector("tp-textfield");
	const input = groups?.querySelector("input");
	if (!groups || !input) throw Error("Missing groups field");
	const draft = "signature: 5/4 (3+2) # keep\nwords:\nDraft";
	viewer.querySelector("tp-code-editor")?.setValue(draft);
	input.value = "2+2";
	input.dispatchEvent(new Event("input", { bubbles: true }));
	expect(preview()?.signature).toBe("5/4 (3+2)");
	expect(preview()?.querySelector("[role=status]")?.textContent).toContain(
		"Invalid groups",
	);
	expect(viewer.getValue()).toBe(draft);
	input.value = "2 + 3";
	input.dispatchEvent(new Event("input", { bubbles: true }));
	expect(viewer.getValue()).toBe(draft.replace("3+2", "2+3"));
	expect(preview()?.querySelector("[role=status]")?.textContent).toBe("");
	groups.clear();
	expect(viewer.getValue()).toBe(draft.replace(" (3+2)", ""));
	expect(preview()?.signature).toBe("5/4");
});

it("passes the tempo unit to the preview and restores the sheet setting", async () => {
	const viewer = await mount();
	await viewer.setValue("tempo: 60 np\nsignature: 6/8 (3+3)");
	const preview = () => viewer.querySelector("tp-metronome");
	expect(preview()?.tempoUnit).toBe("3/8");
	expect(preview()?.querySelector("tp-numberfield[range]")).toBeTruthy();
	viewer.setAttribute("anticipation", "1");
	expect(preview()?.anticipation).toBe(1);
	viewer.removeAttribute("anticipation");
	expect(preview()?.anticipation).toBe(2);
	viewer.setAttribute("tempo-unit", "1/8");
	expect(preview()?.tempoUnit).toBe("1/8");
	viewer.removeAttribute("tempo-unit");
	expect(preview()?.tempoUnit).toBe("3/8");
});

it("updates the draft from the toolbar without replacing the live preview", async () => {
	const viewer = await mount();
	await viewer.setValue("tempo: 120 n\nsignature: 5/4 (3+2)\nwords:\nOriginal");
	const metronome = viewer.querySelector("tp-metronome");
	const editor = viewer.querySelector("tp-code-editor");
	if (!metronome || !editor) throw Error("Missing preview or editor");
	editor.setValue(
		"  tempo : 120 n  # keep\nsignature: 5/4 (3+2)\nwords:\nDraft\ntempo: 5\n: 5",
	);
	const number =
		metronome.querySelector<HTMLInputElement>("input[type=number]");
	const range = metronome.querySelector<HTMLInputElement>("input[type=range]");
	const [unit, signature, anticipation] =
		metronome.querySelectorAll("tp-radio-list");
	if (!number || !range || !unit || !signature || !anticipation)
		throw Error("Missing controls");
	number.value = "85";
	number.dispatchEvent(new Event("input", { bubbles: true }));
	expect(editor.getValue()).toContain("  tempo : 85 n  # keep");
	unit.selectChoice(2);
	expect(editor.getValue()).toContain("  tempo : 85 np  # keep");
	range.value = "0.7";
	range.dispatchEvent(new Event("input", { bubbles: true }));
	signature.selectChoice(6);
	anticipation.selectChoice(1);
	expect(viewer.querySelector("tp-metronome")).toBe(metronome);
	expect(editor.getValue()).toBe(
		"  tempo : 85 np  # keep\nsignature: 4/4\naccentuation: 0.7\nanticipation: 1\nwords:\nDraft\ntempo: 5\n: 5",
	);
	editor.setValue("start: 10 # keep\nfade: 500\nwords:\nDraft\ngap: 5");
	const editTiming = (label: string, value: string) => {
		const input = metronome.querySelector<HTMLInputElement>(
			`tp-numberfield[label="${label}"] input`,
		);
		if (!input) throw Error(`Missing ${label} field`);
		input.value = value;
		input.dispatchEvent(new Event("input", { bubbles: true }));
		input.dispatchEvent(new Event("change", { bubbles: true }));
		return input.value;
	};
	editTiming("Start", "0");
	editTiming("Increment", "7");
	editTiming("Fade", "125.5");
	editTiming("Gap", "0");
	expect(editTiming("Increment", "0")).toBe("7");
	expect(editTiming("Gap", "-1")).toBe("0");
	expect(editor.getValue()).toBe(
		"start: 0 # keep\nfade: 125.5\nincrement: 7\ngap: 0\nwords:\nDraft\ngap: 5",
	);
	expect(viewer.querySelector("tp-metronome")).toBe(metronome);
	editor.setValue("anticipation: 1 # keep\nwords:\nDraft");
	anticipation.selectChoice(2);
	expect(editor.getValue()).toBe("anticipation: 2 # keep\nwords:\nDraft");
	viewer.reset();
	await vi.waitFor(() => expect(viewer.getValue()).toBe("tempo: 120"));
});

it("keeps the separate unit setting and respects read-only mode", async () => {
	const viewer = await mount();
	await viewer.setValue("tempo: 90\ntempo-unit: 1/4 # unit\nwords:\nHello");
	const unit = viewer.querySelector(
		"tp-metronome tp-radio-list",
	) as HTMLElementTagNameMap["tp-radio-list"];
	unit.selectChoice(3);
	expect(viewer.getValue()).toBe(
		"tempo: 90\ntempo-unit: 1/8 # unit\nwords:\nHello",
	);
	viewer.readonly = true;
	unit.selectChoice(2);
	expect(viewer.getValue()).toContain("tempo-unit: 1/8");
});

it("keeps toolbar edits made before opening Code", async () => {
	const viewer = await mount(false);
	expect(viewer.querySelector("tp-code-editor")).toBeNull();
	const unit = viewer.querySelector("tp-radio-list");
	unit?.selectChoice(2);
	expect(viewer.getValue()).toBe("tempo: 120 dq");
	viewer.querySelector<HTMLElement>('[data-role="toggle-source"]')?.click();
	await vi.waitFor(() =>
		expect(viewer.querySelector("tp-code-editor")?.getValue()).toBe(
			"tempo: 120 dq",
		),
	);
});

it("updates the existing loop setting without losing comments or pending edits", async () => {
	const viewer = await mount();
	await viewer.setValue("loop: true\nwords:\nOriginal");
	const editor = viewer.querySelector("tp-code-editor");
	const preview = viewer.querySelector("tp-metronome");
	const button = preview?.querySelector<HTMLButtonElement>(
		'tp-icon-button[name="loop"] button',
	);
	if (!button || !editor) throw Error("Missing Loop control or source editor");
	const draft = "loop : true  # repeat\nwords:\nDraft\nloop: 5";
	editor.setValue(draft);
	preview?.showSettings("loop");
	expect(editor.getValue()).toBe(draft);
	expect(preview?.loop).toBe(true);
	expect(button.closest("[hidden]")).toBeNull();
	button.click();
	expect(editor.getValue()).toBe(draft.replace("true", "false"));
	expect(preview?.loop).toBe(false);
	button.click();
	expect(editor.getValue()).toBe(draft);
	expect(viewer.querySelector("tp-metronome")).toBe(preview);
});

it("inserts loop before words once and leaves read-only source untouched", async () => {
	const viewer = await mount();
	await viewer.setValue("tempo: 120 n\nwords:\nHello");
	const button = viewer.querySelector<HTMLButtonElement>(
		'tp-icon-button[name="loop"] button',
	);
	if (!button) throw Error("Missing Loop control");
	button.click();
	expect(viewer.getValue()).toBe("tempo: 120 n\nloop: true\nwords:\nHello");
	button.click();
	const source = "tempo: 120 n\nloop: false\nwords:\nHello";
	expect(viewer.getValue()).toBe(source);
	viewer.readonly = true;
	button.click();
	expect(viewer.querySelector("tp-metronome")?.loop).toBe(true);
	expect(viewer.getValue()).toBe(source);
});
