import {
	expandLSystem,
	interpretLSystemTurtle,
	parseLSystem,
} from "@tp/tp-utilities/l-system";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { COLORS, SHAPES } from "../word-cloud/palettes.js";
import "../diagram-viewer/diagram-viewer.js";
import "../lsystem-viewer/lsystem-viewer.js";
import "../word-cloud-viewer/word-cloud-viewer.js";
import "../xy-plot-viewer/xy-plot-viewer.js";

beforeEach(() => {
	// jsdom provides no SVG text metrics for word placement.
	Object.defineProperty(SVGElement.prototype, "getBBox", {
		configurable: true,
		value: () => new DOMRect(0, 0, 45, 18),
	});
	vi.stubGlobal(
		"ResizeObserver",
		class {
			observe() {}
			disconnect() {}
			unobserve() {}
		},
	);
	vi.spyOn(window, "getComputedStyle").mockImplementation(
		(element) => (element as HTMLElement).style,
	);
});
afterEach(() => {
	document.body.replaceChildren();
	vi.restoreAllMocks();
	vi.unstubAllGlobals();
	Reflect.deleteProperty(SVGElement.prototype, "getBBox");
});

const cases = [
	[
		"diagram",
		"flowchart LR\nA --> B",
		"flowchart LR\nB --> C",
		"label",
		"Steps",
	],
	[
		"lsystem",
		"axiom: F\nrule: F => FF",
		"axiom: F\nrule: F => F+F",
		"iterations",
		"2",
	],
	["word-cloud", "Sun\nMoon, Stars", "Sky\nRain, Snow", "shape", "heart"],
	[
		"xy-plot",
		"curve A = function(x, x)",
		"curve B = function(x, x^2)",
		"grid",
		"none",
	],
] as const;
for (const [name, initial, edited, option, value] of cases) {
	it(`runs, configures and resets the ${name} viewer`, async () => {
		const v = document.createElement(`tp-${name}-viewer` as const);
		v.setAttribute("show-code", "");
		const script = document.createElement("script");
		script.type = `tp/${name}`;
		script.textContent = initial;
		v.append(script);
		document.body.append(v);
		await vi.waitFor(() => expect(v.getValue()).toBe(initial), {
			timeout: 5000,
		});
		await vi.waitFor(
			() => expect(v.querySelector("tp-code-editor")).toBeTruthy(),
			{ timeout: 5000 },
		);
		v.querySelector("tp-code-editor")?.setValue(edited);
		if (v.localName === "tp-lsystem-viewer") {
			v.querySelector<HTMLElement>('[data-role="language-help"]')?.click();
			const drawer = v.querySelector("tp-drawer[data-language-help]");
			expect(drawer?.getAttribute("label")).toBe("L-system cheat sheet");
			expect(drawer?.hasAttribute("open")).toBe(true);
			expect(v.getValue()).toBe(edited);
			const counts = Array.from(
				v.querySelectorAll("tp-drawer pre code"),
				(block) => {
					const definition = parseLSystem(block.textContent ?? "", {
						strict: true,
					});
					const { sentence } = expandLSystem(definition);
					return interpretLSystemTurtle(sentence, definition).segments.length;
				},
			);
			expect(counts).toEqual([64, 125, 256, 8, 211, 32]);
			drawer?.querySelector<HTMLElement>("[data-tp-drawer-close]")?.click();
			expect(drawer?.hasAttribute("open")).toBe(false);
			if ("showLanguageHelp" in v) v.showLanguageHelp();
			expect(drawer?.hasAttribute("open")).toBe(true);
		}
		await v.run();
		v.setAttribute(option, value);
		const result = v.querySelector(`tp-${name}`);
		expect(result?.getAttribute(option)).toBe(value);
		if (name === "word-cloud")
			expect(result?.querySelector("li")?.textContent).toBe("Sky");
		else expect(result?.getAttribute("value")).toBe(edited);
		v.reset();
		await vi.waitFor(() => expect(v.getValue()).toBe(initial));
		v.readonly = true;
		expect(v.querySelector("tp-code-editor")?.readonly).toBe(true);
	});
}
it("switches engines with the button and method without losing edits", async () => {
	const v = document.createElement("tp-diagram-viewer");
	v.value = "flowchart LR\nStart --> End";
	v.setAttribute("show-code", "");
	document.body.append(v);
	await vi.waitFor(
		() => expect(v.querySelector("tp-code-editor")).toBeTruthy(),
		{ timeout: 5000 },
	);
	const source = "flowchart LR\nStart --> Finish";
	v.querySelector("tp-code-editor")?.setValue(source);
	v.querySelector<HTMLElement>('[data-role="language-help"]')?.click();
	const drawer = v.querySelector("tp-drawer[data-language-help]");
	expect(drawer?.getAttribute("label")).toBe("Diagram cheat sheet");
	expect(drawer?.hasAttribute("open")).toBe(true);
	const examples = Array.from(
		v.querySelectorAll("tp-drawer details pre code"),
		(node) => node.textContent ?? "",
	);
	expect(examples).toHaveLength(40);
	expect(examples).toContainEqual(expect.stringContaining("Animal <|-- Bird"));
	expect(examples.some((source) => source.startsWith("usecase-beta"))).toBe(
		true,
	);
	expect(examples.some((source) => source.startsWith("agentflow-beta"))).toBe(
		true,
	);
	v.querySelector<HTMLElement>('[data-role="engine"]')?.click();
	expect(v.engine).toBe("mermaid");
	expect(v.querySelector("tp-diagram")?.engine).toBe("mermaid");
	expect(v.querySelector("tp-diagram")?.getAttribute("value")).toBe(source);
	v.showLanguageHelp();
	expect(v.querySelector("tp-drawer[open]")).toBe(drawer);
	v.toggleEngine();
	expect(v.engine).toBe("pele");
	expect(v.getValue()).toBe(source);
});
it("reads external, attribute and script sources in order and keeps words literal", async () => {
	vi.stubGlobal(
		"fetch",
		vi.fn(async () => new Response("External")),
	);
	const v = document.createElement("tp-word-cloud-viewer");
	v.innerHTML = '<script type="tp/word-cloud"><em>Literal</em></script>';
	v.src = "/words.txt";
	v.value = "Attribute";
	document.body.append(v);
	await vi.waitFor(() => expect(v.getValue()).toBe("External"));
	v.removeAttribute("src");
	await vi.waitFor(() => expect(v.getValue()).toBe("Attribute"));
	v.removeAttribute("value");
	await vi.waitFor(() =>
		expect(v.querySelector("tp-word-cloud li")?.textContent).toBe(
			"<em>Literal</em>",
		),
	);
	expect(v.querySelector("tp-word-cloud li em")).toBeNull();
});

it("applies word cloud directives before attributes and preserves empty ranks", async () => {
	const v = document.createElement("tp-word-cloud-viewer");
	v.setAttribute("shape", "triangle");
	v.value =
		"shape = heart\ncolor = rose\nbg-color = transparent\nscale = 1.5\nrotate = 30\n\nMusic\n\nTempo, Rest";
	document.body.append(v);
	await vi.waitFor(() => expect(v.querySelector("tp-word-cloud")).toBeTruthy());
	const cloud = v.querySelector("tp-word-cloud");
	expect(
		["shape", "color", "bg-color", "scale", "rotate"].map((name) =>
			cloud?.getAttribute(name),
		),
	).toEqual(["heart", "rose", "", "1.5", "30"]);
	expect(
		[...v.querySelectorAll("tp-word-cloud li")].map((li) => li.textContent),
	).toEqual(["Music", "", "Tempo, Rest"]);
	v.querySelector<HTMLElement>('[data-role="language-help"]')?.click();
	const drawer = v.querySelector("tp-drawer[data-language-help]");
	expect(drawer?.hasAttribute("open")).toBe(true);
	for (const name of [...COLORS, ...SHAPES])
		expect(drawer?.textContent).toContain(name);
	const example = drawer?.querySelectorAll("pre code")[1]?.textContent ?? "";
	await v.setValue(example);
	expect(v.querySelector("tp-word-cloud")?.getAttribute("scale")).toBe("1.2");
	expect(v.querySelector("tp-word-cloud li")?.textContent).toBe("Music");
	await v.setValue("color = glaz\nbg-color = glaz\n\nOcean");
	expect(
		v.querySelector('tp-word-cloud[color="glaz"][bg-color="glaz"]'),
	).toBeTruthy();
	await v.setValue("Words\nshape = a phrase");
	expect(
		v.querySelector('tp-word-cloud[color="default"][bg-color="default"]'),
	).toBeTruthy();
	expect(v.querySelector("tp-word-cloud")?.getAttribute("shape")).toBe(
		"triangle",
	);
	expect(v.querySelector("tp-word-cloud li:last-child")?.textContent).toBe(
		"shape = a phrase",
	);
});

it("keeps settings, code and preview together through changes and reset", async () => {
	const v = document.createElement("tp-word-cloud-viewer");
	v.value = "Ocean\n\nTide";
	v.setAttribute("show-code", "");
	document.body.append(v);
	await vi.waitFor(
		() => expect(v.querySelector("tp-code-editor")).toBeTruthy(),
		{ timeout: 5000 },
	);
	const panel = v.querySelector<HTMLElement>(".tp-word-cloud-viewer-settings");
	expect(panel?.hidden).toBe(true);
	v.querySelector<HTMLElement>('tp-icon-button[name="settings"]')?.click();
	expect(panel?.hidden).toBe(false);
	const shape = panel?.querySelector("tp-radio-list");
	shape?.selectChoice(3);
	await vi.waitFor(() => expect(v.getValue()).toContain("shape = square"));
	expect(v.getValue()).toMatch(/Ocean\n\nTide$/);
	expect(v.querySelector("tp-word-cloud")?.getAttribute("shape")).toBe(
		"square",
	);
	await v.setValue("shape = heart\n\nSong");
	expect(shape?.value).toBe("7");
	v.reset();
	await vi.waitFor(() => expect(shape?.value).toBe("1"));
	expect(v.getValue()).toBe(v.value);
	v.readonly = true;
	expect(panel?.inert).toBe(true);
	v.showLanguageHelp();
	expect(v.querySelector("tp-drawer[data-language-help][open]")).toBeTruthy();
	expect(panel?.hidden).toBe(false);
	expect(v.getValue()).toBe(v.value);
	v.toggleSettings();
	expect(panel?.hidden).toBe(true);
});
