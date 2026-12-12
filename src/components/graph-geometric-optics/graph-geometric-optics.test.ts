import { afterEach, describe, expect, it } from "vitest";
import type { TpGraphDocument } from "../graph-editor/graph-editor.js";
import {
	analyzeGeometricOptics,
	TpGraphGeometricOptics,
	type TpOpticsMatrix,
} from "./graph-geometric-optics.js";

const BENCH: TpGraphDocument = {
	version: 1,
	title: "Converging lens",
	data: { axisY: 240 },
	nodes: [
		{
			id: "object",
			type: "optics-source",
			x: 100,
			y: 240,
			label: "Object",
			data: { height: 60 },
		},
		{
			id: "lens",
			type: "optics-converging-lens",
			x: 300,
			y: 240,
			label: "L1",
			data: { focalLength: 100 },
		},
		{ id: "screen", type: "optics-screen", x: 500, y: 240, label: "Screen" },
	],
	edges: [],
};

describe("<tp-graph-geometric-optics>", () => {
	afterEach(() => document.body.replaceChildren());

	it("places and edits a multiline comment on an empty bench", async () => {
		const editor = new TpGraphGeometricOptics();
		document.body.append(editor);
		await new Promise<void>((resolve) =>
			requestAnimationFrame(() => resolve()),
		);
		editor.querySelector<HTMLElement>('[data-optics-tool="comment"]')?.click();
		editor.querySelector(".tp-graph-canvas")?.dispatchEvent(
			new MouseEvent("pointerdown", {
				bubbles: true,
				clientX: 80,
				clientY: 120,
			}),
		);
		const input = editor.querySelector<HTMLTextAreaElement>(
			"textarea.tp-graph-label-editor",
		);
		if (!input) throw new Error("Missing comment editor");
		input.value = "Incident ray\nReflected ray";
		input.dispatchEvent(
			new KeyboardEvent("keydown", { key: "Enter", ctrlKey: true }),
		);
		const [note] = editor.value.nodes;
		expect(note).toMatchObject({
			type: "comment",
			x: 80,
			y: 120,
			label: input.value,
		});
		expect(editor.exportSvg()).toContain("Reflected ray");
		const restored = new TpGraphGeometricOptics();
		restored.importJson(editor.exportJson());
		expect(restored.value.nodes).toEqual(editor.value.nodes);
		editor.undo();
		expect(editor.value.nodes).toEqual([]);
	});

	it("shades the lower-index side behind the bench and exports it", async () => {
		const editor = new TpGraphGeometricOptics();
		document.body.append(editor);
		await new Promise<void>((resolve) =>
			requestAnimationFrame(() => resolve()),
		);
		const xCoordinates = () =>
			editor
				.querySelector(".tp-optics-interface-background polygon")
				?.getAttribute("points")
				?.split(" ")
				.map((p) => Number(p.split(",")[0]));
		const face = editor.addNode("optics-plane-interface", { x: 400, y: 240 });
		expect(new Set(xCoordinates())).toEqual(new Set([0, 400]));
		const setup = (leftIndex: number, rightIndex: number) =>
			editor.setGraph({
				...BENCH,
				nodes: [...BENCH.nodes, { ...face, data: { leftIndex, rightIndex } }],
			});
		setup(1.5, 1);
		expect(new Set(xCoordinates())).toEqual(new Set([400, 1000]));
		expect(
			editor
				.querySelector(".tp-graph-scene")
				?.firstElementChild?.classList.contains(
					"tp-optics-interface-background",
				),
		).toBe(true);
		expect(editor.exportSvg()).toContain("tp-optics-interface-background");
		setup(1.5, 1.5);
		expect(editor.querySelector(".tp-optics-interface-background")).toBeNull();
	});
	it("clips rays and their hit areas to the bench when the optical axis is shifted", async () => {
		const editor = new TpGraphGeometricOptics();
		editor.value = {
			version: 1,
			data: { axisY: 210 },
			nodes: [
				{
					id: "S",
					type: "optics-point-source",
					x: 100,
					y: 210,
					data: { rayCount: 1, orientationAngle: 90 },
				},
			],
			edges: [],
		};
		document.body.append(editor);
		await new Promise<void>((resolve) =>
			requestAnimationFrame(() => resolve()),
		);
		const overlay = editor.querySelector(".tp-optics-overlay");
		const clip = overlay?.querySelector("clipPath");
		const rect = clip?.querySelector("rect");
		expect(
			["x", "y", "width", "height"].map((key) => rect?.getAttribute(key)),
		).toEqual(["0", "-40", "1000", "500"]);
		for (const selector of [".tp-optics-ray", ".tp-optics-ray-target"]) {
			expect(overlay?.querySelector(selector)?.getAttribute("clip-path")).toBe(
				`url(#${clip?.id})`,
			);
		}
		expect(
			overlay?.querySelector(".tp-optics-ray")?.getAttribute("points"),
		).toBe("100,210 100,-40");
		expect(editor.exportSvg()).toContain(`clip-path="url(#${clip?.id})"`);
	});

	it("clips image exports to the bench and to the selected part of the bench", async () => {
		const editor = new TpGraphGeometricOptics();
		editor.value = {
			...BENCH,
			title: "",
			data: { axisY: 210 },
			nodes: [
				...BENCH.nodes,
				{
					id: "mirror",
					type: "optics-concave-mirror",
					x: 90,
					y: 30,
					data: { shape: "concave", radius: 400 },
				},
			],
		};
		document.body.append(editor);
		await new Promise<void>((resolve) =>
			requestAnimationFrame(() => resolve()),
		);
		expect(editor.exportSvg()).toContain('viewBox="0 0 1000 500"');
		expect(editor.exportSvg()).toContain('transform="translate(0 40)"');
		await editor.toggleAreaSelection();
		editor.querySelector(".tp-graph-canvas")?.dispatchEvent(
			new MouseEvent("pointerdown", {
				bubbles: true,
				clientX: 120,
				clientY: 60,
			}),
		);
		for (const type of ["pointermove", "pointerup"]) {
			editor.dispatchEvent(
				new MouseEvent(type, { bubbles: true, clientX: -20, clientY: -80 }),
			);
		}
		expect(
			editor.querySelector('[data-node-id="mirror"].is-selected'),
		).not.toBeNull();
		const crop = editor.exportSvg();
		const exported = new DOMParser().parseFromString(crop, "image/svg+xml");
		const mirror = exported.querySelector<SVGElement>(
			'[data-node-id="mirror"] .tp-optics-mirror',
		);
		expect(mirror?.getAttribute("fill-opacity")).toBe("0");
		expect(
			exported
				.querySelector('[data-node-id="mirror"] .tp-optics-mirror-backing')
				?.getAttribute("fill-opacity"),
		).toBe("0");
		expect(crop).toContain('viewBox="0 0 120 100"');
		expect(crop).toContain('transform="translate(0 40)"');
		editor.selectMany([]);
		expect(editor.exportSvg()).toContain('viewBox="0 0 1000 500"');
	});

	it("loads the source and mirror when upgrading an existing bench", async () => {
		const tag = "tp-test-lazy-optics";
		const bench = document.createElement(tag);
		bench.innerHTML = `<script type="tp/graph">{
			"version": 1, "data": {"axisY": 240}, "edges": [], "nodes": [
				{"id":"S","type":"optics-point-source","x":160,"y":240,"data":{"rayCount":1,"orientationAngle":20}},
				{"id":"M","type":"optics-mirror","x":320,"y":240,"data":{"height":260}}
			]
		}</script>`;
		document.body.append(bench);
		customElements.define(tag, class extends TpGraphGeometricOptics {});
		await new Promise<void>((resolve) =>
			requestAnimationFrame(() => resolve()),
		);
		expect(
			bench.querySelector('[data-node-id="S"] .tp-optics-point-source'),
		).not.toBeNull();
		expect(
			bench.querySelector('[data-node-id="M"] .tp-optics-mirror'),
		).not.toBeNull();
		expect(bench.querySelector(".tp-optics-overlay polyline")).not.toBeNull();
		bench.remove();
	});

	it("traces both exits of a movable water drop and recombines wavelengths at normal incidence", async () => {
		const editor = new TpGraphGeometricOptics();
		const bench = {
			version: 1 as const,
			title: "Water drop",
			data: { axisY: 240 },
			edges: [],
			nodes: [
				{
					id: "S",
					type: "optics-point-source",
					x: 115,
					y: 150,
					data: { rayCount: 1 },
				},
				{
					id: "G",
					type: "optics-water-drop",
					x: 470,
					y: 250,
					data: { radius: 115 },
				},
			],
		};
		editor.value = bench;
		document.body.append(editor);
		const render = () =>
			new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));
		await render();
		const rays = () =>
			Array.from(
				editor.querySelectorAll(".tp-optics-overlay polyline"),
				(ray) =>
					(ray.getAttribute("points") ?? "")
						.split(" ")
						.map((pair) => pair.split(",").map(Number)),
			);
		expect(rays()).toHaveLength(11);
		editor.toggleAngleMeasurement();
		editor.selectAngleImpact("Ray 1 · G 530 nm back · G");
		const reading = () =>
			editor.querySelector(".tp-optics-angle-reading")?.textContent;
		expect(reading()).toContain("i′ =");
		expect(reading()).toContain("r =");
		const [, direct, reflected] = rays();
		expect(direct![2]![0]).toBeGreaterThan(direct![1]![0]!);
		expect(reflected![2]![0]).toBeLessThan(reflected![1]![0]!);
		expect(reflected![2]).not.toEqual(rays().at(-1)![2]);
		bench.nodes[1]!.y = 150;
		editor.value = bench;
		await render();
		for (const point of rays().flat()) expect(point[1]).toBeCloseTo(150);
		expect(reading()).toContain("i = 0°");
		expect(reading()).toContain("r = 0°");
		bench.nodes[1]!.y = 350;
		editor.value = bench;
		await render();
		expect(rays()).toEqual([
			[
				[115, 150],
				[1000, 150],
			],
		]);
		expect(reading()).toBeUndefined();
		editor.remove();
	});
	it.each([
		"optics-plane-interface",
		"optics-curved-interface",
		"optics-concave-interface",
	])("passes rays through %s before and after a water drop", async (type) => {
		const editor = new TpGraphGeometricOptics();
		editor.value = {
			version: 1,
			title: "Interfaces and water",
			data: { axisY: 240 },
			edges: [],
			nodes: [
				{
					id: "S",
					type: "optics-point-source",
					x: 100,
					y: 245,
					data: { rayCount: 1, orientationAngle: 2 },
				},
				{
					id: "I",
					type,
					x: 280,
					y: 240,
					data: { height: 240, radius: 180, leftIndex: 1, rightIndex: 1.1 },
				},
				{
					id: "G",
					type: "optics-water-drop",
					x: 470,
					y: 240,
					data: { radius: 100 },
				},
				{
					id: "J",
					type: "optics-plane-interface",
					x: 650,
					y: 240,
					data: { height: 480, leftIndex: 1.1, rightIndex: 1 },
				},
			],
		};
		document.body.append(editor);
		await new Promise<void>((resolve) =>
			requestAnimationFrame(() => resolve()),
		);
		const paths = [
			...editor.querySelectorAll(".tp-optics-overlay polyline"),
		].map((ray) =>
			(ray.getAttribute("points") ?? "")
				.split(" ")
				.map((pair) => pair.split(",").map(Number)),
		);
		expect(paths).toHaveLength(11);
		expect(paths[0]).toHaveLength(3);
		const slope = (a: number[], b: number[]) =>
			(b[1]! - a[1]!) / (b[0]! - a[0]!);
		const [start, surface, entry] = paths[0]!;
		expect(slope(start!, surface!)).not.toBeCloseTo(slope(surface!, entry!), 4);
		expect(paths[1]![2]![0]).toBeCloseTo(650);
		expect(paths[2]).toHaveLength(4);
		expect(editor.querySelector(".tp-optics-snell")?.textContent).toContain(
			"1.100",
		);
		editor.remove();
	});
	it("computes the image and total ABCD matrix of a thin converging lens", () => {
		const result = analyzeGeometricOptics(BENCH);
		expect(
			result.matrix.map((value) =>
				Number(value.toFixed(6)),
			) as unknown as TpOpticsMatrix,
		).toEqual([-1, 0, -0.01, -1]);
		expect(result.imageX).toBe(500);
		expect(result.magnification).toBe(-1);
		expect(result.imageKind).toBe("real");
		expect(result.orientation).toBe("inverted");
	});
	it("renders the optical bench, principal rays, and matrix results", async () => {
		const editor = new TpGraphGeometricOptics();
		editor.value = BENCH;
		document.body.append(editor);
		await new Promise<void>((resolve) =>
			window.requestAnimationFrame(() => resolve()),
		);
		const gridVisible = () =>
			editor.querySelector(".tp-graph-canvas")?.hasAttribute("data-grid");
		const clickGrid = () =>
			editor
				.querySelector<HTMLButtonElement>('[data-action="toggle-grid"] button')
				?.click();
		expect(gridVisible()).toBe(false);
		clickGrid();
		expect(gridVisible()).toBe(true);
		clickGrid();
		expect(gridVisible()).toBe(false);
		expect(editor.querySelectorAll(".tp-optics-ray")).toHaveLength(3);
		const lensLayer = editor.querySelector(
			'[data-node-id="lens"]',
		) as SVGElement;
		const overlayLayer = editor.querySelector(
			".tp-optics-overlay",
		) as SVGElement;
		const objectLayer = editor.querySelector(
			'[data-node-id="object"]',
		) as SVGElement;
		expect(
			lensLayer.compareDocumentPosition(overlayLayer) &
				Node.DOCUMENT_POSITION_FOLLOWING,
		).not.toBe(0);
		expect(
			overlayLayer.compareDocumentPosition(objectLayer) &
				Node.DOCUMENT_POSITION_FOLLOWING,
		).not.toBe(0);
		expect(editor.querySelectorAll(".tp-optics-focus")).toHaveLength(2);
		expect(
			editor.querySelectorAll('[data-optics-axis="x"] .tp-optics-axis-tick'),
		).toHaveLength(41);
		expect(
			editor.querySelectorAll(
				'[data-optics-axis="x"] .tp-optics-axis-tick.is-major',
			),
		).toHaveLength(21);
		expect(editor.querySelector(".tp-optics-axis-label")?.textContent).toBe(
			"0",
		);
		expect(
			editor.querySelectorAll(".tp-optics-axis-label").item(20).textContent,
		).toBe("1000");
		const yAxis = editor.querySelector('[data-optics-axis="y"]');
		expect(yAxis?.querySelector("line")?.getAttribute("x1")).toBe("0");
		const fifty = [...(yAxis?.querySelectorAll("text") ?? [])].find(
			(label) => label.textContent === "50",
		);
		expect(Number(fifty?.getAttribute("y"))).toBeLessThan(240);
		const minimap = editor.querySelector<SVGSVGElement>(
			".tp-graph-minimap svg",
		);
		expect(
			Number(minimap?.dataset.minimapMinX) +
				Number(minimap?.dataset.minimapWidth),
		).toBeGreaterThanOrEqual(1040);
		expect(editor.querySelector(".tp-optics-results")?.textContent).toContain(
			"Magnification",
		);
		expect(editor.querySelector('[data-optics-action="trace"]')).toBeNull();
		expect(
			editor.querySelector(".tp-optics-analysis-summary")?.textContent,
		).toContain("Object");
		expect(
			editor.querySelector(".tp-optics-analysis-summary")?.textContent,
		).toContain("Height60.00");
		expect(
			editor.querySelector(".tp-optics-lens-details")?.textContent,
		).toContain("Focal length100.00");
		expect(
			editor.querySelector(
				'.tp-graph-toolbar tp-divider[orientation="vertical"] + tp-color',
			),
		).not.toBeNull();
		const codePanel = editor.querySelector<HTMLElement>(
			":scope > .tp-graph-interface + .tp-graph-code",
		);
		expect(
			codePanel?.nextElementSibling?.classList.contains("tp-graph-results"),
		).toBe(true);
		await editor.toggleJson();
		expect(codePanel?.hidden).toBe(false);
		await editor.toggleJson();
		expect(codePanel?.hidden).toBe(true);
		const analysis = editor.querySelector<HTMLElement>(
			":scope > .tp-graph-results",
		);
		const analysisButton = () =>
			editor.querySelector<HTMLButtonElement>(
				'.tp-graph-toolbar [data-action="toggle-json"] + [data-action="toggle-analysis"] button',
			);
		expect(analysis?.hidden).toBe(true);
		expect(analysisButton()?.getAttribute("aria-controls")).toBe(analysis?.id);
		analysisButton()?.click();
		expect(analysis?.hidden).toBe(false);
		editor.resetZoom();
		expect(analysis?.hidden).toBe(false);
		expect(analysisButton()?.getAttribute("aria-expanded")).toBe("true");
		editor.toggleAnalysis();
		expect(analysis?.hidden).toBe(true);
		expect(analysisButton()?.getAttribute("aria-expanded")).toBe("false");
		const fullscreen = editor.querySelector(".tp-graph-toolbar tp-fullscreen");
		const target = document.querySelector(fullscreen!.getAttribute("anchor")!);
		expect(target).toBe(editor.querySelector(".tp-graph-interface"));
		expect(target?.contains(editor.querySelector(".tp-graph-canvas"))).toBe(
			true,
		);
		expect(target?.contains(editor.querySelector(".tp-graph-results"))).toBe(
			false,
		);
		Object.defineProperty(document, "fullscreenElement", {
			configurable: true,
			value: target,
		});
		try {
			const canvas = editor.querySelector<SVGSVGElement>(".tp-graph-canvas")!;
			canvas.getBoundingClientRect = () => new DOMRect(0, 0, 1800, 1000);
			editor.resetZoom();
			expect(
				editor.querySelector(".tp-graph-scene")?.getAttribute("transform"),
			).toContain("scale(1.768)");
			expect(editor.querySelector(".tp-graph-interface")).toBe(target);
		} finally {
			Reflect.deleteProperty(document, "fullscreenElement");
		}
		editor.resetZoom();
		expect(
			editor.querySelector(".tp-graph-scene")?.getAttribute("transform"),
		).toContain("scale(1)");
		const palette = editor.querySelector<HTMLElement>(".tp-graph-palette");
		const toggle = editor.querySelector<HTMLElement>(
			'[data-action="toggle-palette"]',
		);
		expect(palette?.hidden).toBe(true);
		expect(toggle?.getAttribute("name")).toBe("menu-close");
		expect(toggle?.nextElementSibling?.getAttribute("data-action")).toBe(
			"undo",
		);
		toggle?.querySelector("button")?.click();
		expect(editor.palette).toBe(true);
		expect(palette?.hidden).toBe(false);
		expect(toggle?.getAttribute("name")).toBe("menu-open");
		expect(toggle?.querySelector("button")?.getAttribute("aria-expanded")).toBe(
			"true",
		);
		editor.togglePalette();
		expect(editor.hasAttribute("palette")).toBe(false);
		editor.setAttribute("palette", "");
		expect(palette?.hidden).toBe(false);
		expect(editor.querySelectorAll("[data-shape]")).toHaveLength(18);
		expect(
			editor.querySelectorAll('[data-palette-id^="optics-"]'),
		).toHaveLength(6);
		expect(
			editor.querySelectorAll(
				'[data-palette-id="optics-sources"] [data-shape]',
			),
		).toHaveLength(2);
		expect(
			editor.querySelectorAll('[data-palette-id="optics-lenses"] [data-shape]'),
		).toHaveLength(4);
		expect(
			editor.querySelectorAll(
				'[data-palette-id="optics-interfaces"] [data-shape]',
			),
		).toHaveLength(3);
		expect(
			editor.querySelectorAll('[data-palette-id="optics-media"] [data-shape]'),
		).toHaveLength(3);
		expect(
			editor.querySelectorAll(
				'[data-palette-id="optics-mirrors"] [data-shape]',
			),
		).toHaveLength(3);
		expect(
			editor.querySelector('[data-palette-id="optics-interfaces"]')
				?.previousElementSibling?.textContent,
		).toBe("Interfaces");
		expect(
			editor.querySelector('[data-palette-id="optics-media"]')
				?.previousElementSibling?.textContent,
		).toBe("Media");
		expect(
			editor
				.querySelector('[data-shape="optics-source"] .tp-optics-object-preview')
				?.getAttribute("transform"),
		).toBe("translate(0 30)");
		expect(
			editor
				.querySelector('[data-shape="optics-mirror"] .tp-optics-mirror')
				?.getAttribute("points"),
		).toBe("0,-200 0,200");
		expect(
			editor
				.querySelector(
					'[data-shape="optics-mirror"] .tp-optics-mirror-backing.is-preview',
				)
				?.getAttribute("points"),
		).toBe("16,-200 16,200");
		expect(
			editor
				.querySelector(
					'[data-shape="optics-mirror"] .tp-optics-mirror-backing.is-preview',
				)
				?.getAttribute("style"),
		).toBe("stroke:#000");
		expect(
			editor
				.querySelector('[data-shape="optics-convex-mirror"] .tp-optics-mirror')
				?.getAttribute("points")
				?.startsWith("-"),
		).toBe(false);
		expect(
			editor
				.querySelector('[data-shape="optics-concave-mirror"] .tp-optics-mirror')
				?.getAttribute("points")
				?.startsWith("-"),
		).toBe(true);
		expect(
			editor
				.querySelector(
					'[data-shape="optics-concave-interface"] .tp-optics-curved-interface',
				)
				?.getAttribute("points")
				?.startsWith("-"),
		).toBe(true);
		expect(
			editor
				.querySelector('[data-shape="optics-screen"] .tp-optics-screen')
				?.getAttribute("width"),
		).toBe("22");
		expect(
			editor
				.querySelector('[data-node-id="lens"] .tp-optics-lens')
				?.getAttribute("d"),
		).toContain("M0 -200V200");
		expect(
			editor
				.querySelector('[data-shape="optics-diverging-lens"] .tp-optics-lens')
				?.getAttribute("d"),
		).toContain("M-8 -210L0 -200L8 -210");
		expect(
			editor
				.querySelector('[data-node-id="screen"] rect.tp-optics-screen')
				?.getAttribute("width"),
		).toBe("10");
		expect(
			editor
				.querySelector('[data-node-id="screen"] rect.tp-optics-screen')
				?.getAttribute("height"),
		).toBe("400");
	});
	it("models a thick biconvex lens as two spherical refractions separated by glass", async () => {
		const graph = structuredClone(BENCH);
		graph.nodes.splice(1, 1, {
			id: "thick-lens",
			type: "optics-biconvex-lens",
			x: 300,
			y: 240,
			label: "L1",
			data: {
				refractiveIndex: 1.5,
				thickness: 80,
				radius1: 240,
				radius2: -240,
				height: 240,
			},
		});
		const result = analyzeGeometricOptics(graph);
		expect(result.stages.some((stage) => stage.label.includes("front"))).toBe(
			true,
		);
		expect(result.stages.some((stage) => stage.label.includes("glass"))).toBe(
			true,
		);
		expect(result.stages.some((stage) => stage.label.includes("back"))).toBe(
			true,
		);
		const editor = new TpGraphGeometricOptics();
		editor.value = graph;
		document.body.append(editor);
		await new Promise<void>((resolve) =>
			window.requestAnimationFrame(() => resolve()),
		);
		expect(
			editor.querySelector(
				'[data-node-id="thick-lens"] .tp-optics-spherical-lens',
			),
		).not.toBeNull();
		expect(editor.querySelectorAll(".tp-optics-ray")).toHaveLength(3);
		expect(
			editor.querySelector(".tp-optics-lens-details")?.textContent,
		).toContain("Biconvex spherical");
		editor.toggleAngleMeasurement();
		for (const side of ["front", "back"]) {
			editor.selectAngleImpact(`Ray 1 · thick-lens-${side}`);
			expect(
				editor.querySelector(".tp-optics-angle-reading")?.textContent,
			).toContain("r =");
			expect(
				editor.querySelector<HTMLSelectElement>("[data-optics-impact-select]")
					?.value,
			).toBe(`Ray 1 · thick-lens-${side}`);
		}
	});
	it("keeps the default biconvex image inside the initial optical bench", () => {
		const graph = structuredClone(BENCH);
		graph.nodes.splice(1, 1, {
			id: "default-thick-lens",
			type: "optics-biconvex-lens",
			x: 300,
			y: 240,
			label: "L1",
		});
		graph.nodes = graph.nodes.filter((node) => node.type !== "optics-screen");
		const analysis = analyzeGeometricOptics(graph);
		expect(analysis.imageKind).toBe("real");
		expect(analysis.imageX).toBeGreaterThan(300);
		expect(analysis.imageX).toBeLessThan(1000);
	});
	it("rejects a biconvex thickness that would make its spherical surfaces cross", () => {
		const graph = structuredClone(BENCH);
		graph.nodes.splice(1, 1, {
			id: "thick-lens",
			type: "optics-biconvex-lens",
			x: 300,
			y: 240,
			data: {
				refractiveIndex: 1.5,
				thickness: 69,
				radius1: 240,
				radius2: -240,
				height: 240,
			},
		});
		expect(() => analyzeGeometricOptics(graph)).toThrow(
			"invalid optical properties",
		);
		const valid = graph.nodes.find((node) => node.id === "thick-lens");
		if (valid?.data) valid.data.thickness = 70;
		expect(() => analyzeGeometricOptics(graph)).not.toThrow();
	});
	it("keeps the lens and screen apertures independent of object height", async () => {
		const graph = structuredClone(BENCH);
		const object = graph.nodes.find((node) => node.id === "object");
		if (object) object.data = { ...(object.data ?? {}), height: 180 };
		const editor = new TpGraphGeometricOptics();
		editor.value = graph;
		document.body.append(editor);
		await new Promise<void>((resolve) =>
			window.requestAnimationFrame(() => resolve()),
		);
		const path =
			editor
				.querySelector('[data-node-id="lens"] .tp-optics-lens')
				?.getAttribute("d") ?? "";
		expect(path).toContain("M0 -200V200");
		expect(
			editor
				.querySelector('[data-node-id="screen"] rect.tp-optics-screen')
				?.getAttribute("height"),
		).toBe("400");
	});
	it("reverses the object, its principal rays, and the absolute image direction", async () => {
		const graph = structuredClone(BENCH);
		const object = graph.nodes.find((node) => node.id === "object");
		if (object) object.data = { ...(object.data ?? {}), direction: "down" };
		const editor = new TpGraphGeometricOptics();
		editor.value = graph;
		document.body.append(editor);
		await new Promise<void>((resolve) =>
			window.requestAnimationFrame(() => resolve()),
		);
		expect(
			editor
				.querySelector('[data-node-id="object"] .tp-optics-object')
				?.getAttribute("d"),
		).toContain("V60");
		expect(
			editor
				.querySelector(".tp-optics-ray")
				?.getAttribute("points")
				?.startsWith("100,300"),
		).toBe(true);
		expect(
			editor.querySelector(".tp-optics-analysis-summary")?.textContent,
		).toContain("Directiondown");
		editor.dispatchEvent(
			new CustomEvent("tp-graph-editor-selection-change", {
				detail: { id: "object" },
			}),
		);
		const direction = editor.querySelector<HTMLSelectElement>(
			"[data-optics-object-direction]",
		);
		expect(direction?.value).toBe("down");
		if (direction) {
			direction.value = "up";
			direction.dispatchEvent(new Event("change"));
		}
		expect(
			editor.value.nodes.find((node) => node.id === "object")?.data?.direction,
		).toBe("up");
	});
	it("rejects manual graph edges", () => {
		const editor = new TpGraphGeometricOptics();
		editor.value = BENCH;
		expect(() => editor.addEdge()).toThrow("computed automatically");
	});
	it("hides rays and focal points while a lens is off the optical axis", async () => {
		const graph = structuredClone(BENCH);
		const lens = graph.nodes.find((node) => node.id === "lens");
		if (lens) lens.y += 40;
		const editor = new TpGraphGeometricOptics();
		editor.value = graph;
		document.body.append(editor);
		await new Promise<void>((resolve) =>
			window.requestAnimationFrame(() => resolve()),
		);
		expect(editor.querySelector(".tp-optics-axis")).not.toBeNull();
		expect(editor.querySelector(".tp-optics-ray")).toBeNull();
		expect(editor.querySelector(".tp-optics-focus")).toBeNull();
	});
	it("keeps tracing through aligned lenses when another lens is off axis", async () => {
		const graph = structuredClone(BENCH);
		graph.nodes.splice(1, 0, {
			id: "off-axis",
			type: "optics-converging-lens",
			x: 200,
			y: 280,
			label: "Off axis",
			data: { focalLength: 80 },
		});
		const editor = new TpGraphGeometricOptics();
		editor.value = graph;
		document.body.append(editor);
		await new Promise<void>((resolve) =>
			window.requestAnimationFrame(() => resolve()),
		);
		expect(editor.querySelectorAll(".tp-optics-ray")).toHaveLength(3);
		expect(editor.querySelectorAll(".tp-optics-focus")).toHaveLength(2);
		expect(
			editor.querySelector(".tp-optics-ray-1")?.getAttribute("points"),
		).not.toContain("200,");
		expect(
			editor.analyze().stages.some((stage) => stage.label.includes("Off axis")),
		).toBe(false);
	});
	it("constructs the three principal rays through the optical center and both focal points", async () => {
		const graph = structuredClone(BENCH);
		const lens = graph.nodes.find((node) => node.id === "lens");
		const screen = graph.nodes.find((node) => node.id === "screen");
		if (lens) lens.x = 350;
		if (screen) screen.x = 550;
		const editor = new TpGraphGeometricOptics();
		editor.value = graph;
		document.body.append(editor);
		await new Promise<void>((resolve) =>
			window.requestAnimationFrame(() => resolve()),
		);
		const points = (selector: string): number[][] =>
			(editor.querySelector(selector)?.getAttribute("points") ?? "")
				.split(" ")
				.map((pair) => pair.split(",").map(Number));
		const yAt = (first: number[], second: number[], x: number): number =>
			first[1]! +
			((second[1]! - first[1]!) * (x - first[0]!)) / (second[0]! - first[0]!);
		const parallel = points(".tp-optics-ray-1");
		const central = points(".tp-optics-ray-2");
		const focal = points(".tp-optics-ray-3");
		expect(yAt(parallel[1]!, parallel[2]!, 450)).toBeCloseTo(240);
		expect(central[1]?.[1]).toBeCloseTo(240);
		expect(yAt(focal[0]!, focal[1]!, 250)).toBeCloseTo(240);
	});
	it("does not refract a focal ray that misses the finite lens", async () => {
		const graph = structuredClone(BENCH);
		const lens = graph.nodes.find((node) => node.id === "lens");
		if (lens) lens.x = 170;
		const editor = new TpGraphGeometricOptics();
		editor.value = graph;
		document.body.append(editor);
		await new Promise<void>((resolve) =>
			window.requestAnimationFrame(() => resolve()),
		);
		const points = (
			editor.querySelector(".tp-optics-ray-3")?.getAttribute("points") ?? ""
		)
			.split(" ")
			.map((pair) => pair.split(",").map(Number));
		expect(points[1]?.[1]).not.toBe(points[2]?.[1]);
	});
	it("shows the dashed computed image when no screen is present", async () => {
		const graph = structuredClone(BENCH);
		graph.nodes = graph.nodes.filter((node) => node.type !== "optics-screen");
		const analysis = analyzeGeometricOptics(graph);
		expect(analysis.screenId).toBeNull();
		expect(analysis.imageX).toBe(500);
		const editor = new TpGraphGeometricOptics();
		editor.value = graph;
		document.body.append(editor);
		await new Promise<void>((resolve) =>
			window.requestAnimationFrame(() => resolve()),
		);
		expect(editor.querySelector(".tp-optics-image")).not.toBeNull();
		expect(
			editor.querySelector(".tp-optics-image")?.getAttribute("d"),
		).toContain("M500 240V300");
		expect(editor.querySelectorAll(".tp-optics-ray")).toHaveLength(3);
	});
	it("extends the emergent rays backwards through a virtual image", async () => {
		const graph = structuredClone(BENCH);
		graph.nodes.splice(2, 0, {
			id: "diverging",
			type: "optics-diverging-lens",
			x: 340,
			y: 240,
			label: "L2",
			data: { focalLength: -50 },
		});
		const analysis = analyzeGeometricOptics(graph);
		expect(analysis.imageKind).toBe("virtual");
		const editor = new TpGraphGeometricOptics();
		editor.value = graph;
		document.body.append(editor);
		await new Promise<void>((resolve) =>
			window.requestAnimationFrame(() => resolve()),
		);
		const extensions = editor.querySelectorAll(".tp-optics-image-extension");
		expect(extensions).toHaveLength(3);
		expect(
			editor.querySelector('[data-node-id="lens"] .tp-optics-lens')?.classList,
		).toContain("tp-optics-color-0");
		expect(
			editor.querySelector('[data-node-id="diverging"] .tp-optics-lens')
				?.classList,
		).toContain("tp-optics-color-0");
		expect(
			editor.querySelectorAll(".tp-optics-focus.tp-optics-color-0"),
		).toHaveLength(4);
		expect(
			editor.querySelector("linearGradient .tp-optics-color-0"),
		).not.toBeNull();
		for (const extension of extensions) {
			expect(Number(extension.getAttribute("x1"))).toBeCloseTo(
				analysis.imageX ?? 0,
			);
			expect(extension.getAttribute("x2")).toBe("340");
		}
	});
	it("extends rays backwards from the rear diopter of a spherical lens", async () => {
		const graph = structuredClone(BENCH);
		graph.nodes.splice(1, 1, {
			id: "thick-diverging",
			type: "optics-biconcave-lens",
			x: 300,
			y: 240,
			label: "L1",
			data: {
				refractiveIndex: 1.5,
				thickness: 80,
				radius1: -240,
				radius2: 240,
				height: 240,
			},
		});
		graph.nodes = graph.nodes.filter((node) => node.type !== "optics-screen");
		const analysis = analyzeGeometricOptics(graph);
		expect(analysis.imageKind).toBe("virtual");
		const editor = new TpGraphGeometricOptics();
		editor.value = graph;
		document.body.append(editor);
		await new Promise<void>((resolve) =>
			window.requestAnimationFrame(() => resolve()),
		);
		const extensions = editor.querySelectorAll(".tp-optics-image-extension");
		expect(extensions).toHaveLength(3);
		const extensionImageX = Number(extensions[0]?.getAttribute("x1"));
		for (const extension of extensions) {
			expect(Number(extension.getAttribute("x1"))).toBeCloseTo(extensionImageX);
			expect(Number(extension.getAttribute("x2"))).toBeGreaterThan(300);
		}
		expect(editor.querySelectorAll(".tp-optics-ray-intersection")).toHaveLength(
			3,
		);
		expect(editor.querySelector(".tp-optics-image-spread")).not.toBeNull();
		expect(editor.querySelector(".tp-optics-image-label")?.textContent).toBe(
			"Paraxial image",
		);
		const thirdRayPoints = (
			editor.querySelector(".tp-optics-ray-3")?.getAttribute("points") ?? ""
		)
			.split(" ")
			.map((pair) => pair.split(",").map(Number));
		expect(thirdRayPoints.every((point) => point.every(Number.isFinite))).toBe(
			true,
		);
		expect(
			Math.min(...thirdRayPoints.map((point) => point[1] ?? 0)),
		).toBeGreaterThan(0);
	});
	it("uses the surrounding index on both sides of a slab beyond a plane interface", async () => {
		const editor = new TpGraphGeometricOptics();
		editor.value = {
			version: 1,
			title: "Immersed slab",
			nodes: [
				{
					id: "S",
					type: "optics-point-source",
					x: 100,
					y: 240,
					data: { rayCount: 1, orientationAngle: 15 },
				},
				{
					id: "I",
					type: "optics-plane-interface",
					x: 180,
					y: 240,
					data: { leftIndex: 1, rightIndex: 1.33 },
				},
				{
					id: "M",
					type: "optics-medium",
					x: 320,
					y: 240,
					data: { width: 80, refractiveIndex: 1.5 },
				},
			],
			edges: [],
		};
		document.body.append(editor);
		await new Promise<void>((resolve) =>
			requestAnimationFrame(() => resolve()),
		);
		const rows = [...editor.querySelectorAll(".tp-optics-snell tbody tr")].map(
			(row) =>
				[...row.querySelectorAll("td")]
					.slice(1, 3)
					.map((cell) => cell.textContent),
		);
		expect(rows).toEqual([
			["1.000", "1.330"],
			["1.330", "1.500"],
			["1.500", "1.330"],
		]);
		editor.remove();
	});
	it("refracts rays through a homogeneous medium and reports its plane interfaces", async () => {
		const graph = structuredClone(BENCH);
		graph.nodes = graph.nodes.filter(
			(node) => node.type !== "optics-converging-lens",
		);
		graph.nodes.splice(1, 0, {
			id: "glass",
			type: "optics-medium",
			x: 300,
			y: 240,
			label: "Glass",
			data: { refractiveIndex: 1.5, width: 100, height: 240 },
		});
		const editor = new TpGraphGeometricOptics();
		editor.value = graph;
		document.body.append(editor);
		await new Promise<void>((resolve) =>
			window.requestAnimationFrame(() => resolve()),
		);
		const points = (
			editor.querySelector(".tp-optics-ray-2")?.getAttribute("points") ?? ""
		)
			.split(" ")
			.map((pair) => pair.split(",").map(Number));
		const outsideSlope =
			((points[1]?.[1] ?? 0) - (points[0]?.[1] ?? 0)) /
			((points[1]?.[0] ?? 1) - (points[0]?.[0] ?? 0));
		const insideSlope =
			((points[2]?.[1] ?? 0) - (points[1]?.[1] ?? 0)) /
			((points[2]?.[0] ?? 1) - (points[1]?.[0] ?? 0));
		expect(Math.abs(insideSlope)).toBeLessThan(Math.abs(outsideSlope));
		expect(editor.analyze().imageX).toBeNull();
		expect(editor.analyze().imageKind).toBe("afocal");
		expect(editor.querySelector(".tp-optics-image")).toBeNull();
		expect(
			[...editor.querySelectorAll(".tp-optics-analysis-summary h4")].map(
				(heading) => heading.textContent,
			),
		).not.toContain("Image");
		expect(editor.querySelector(".tp-optics-snell")?.textContent).toContain(
			"Glass entry",
		);
		expect(editor.querySelector(".tp-optics-snell")?.textContent).toContain(
			"1.500",
		);
	});
	it("integrates curved rays through a parabolic GRIN medium and renders its index map", async () => {
		const graph = structuredClone(BENCH);
		graph.nodes = graph.nodes.filter(
			(node) => node.type !== "optics-converging-lens",
		);
		graph.nodes.splice(1, 0, {
			id: "grin",
			type: "optics-grin-medium",
			x: 300,
			y: 240,
			label: "GRIN",
			data: {
				profile: "parabolic",
				baseIndex: 1.5,
				coefficient: 0.00002,
				integrationStep: 2,
				width: 180,
				height: 200,
			},
		});
		const editor = new TpGraphGeometricOptics();
		editor.value = graph;
		document.body.append(editor);
		await new Promise<void>((resolve) =>
			window.requestAnimationFrame(() => resolve()),
		);
		const points = (
			editor.querySelector(".tp-optics-ray-1")?.getAttribute("points") ?? ""
		)
			.split(" ")
			.map((pair) => pair.split(",").map(Number));
		expect(points.length).toBeGreaterThan(50);
		expect(
			new Set(points.map((point) => point[1]?.toFixed(3))).size,
		).toBeGreaterThan(10);
		expect(
			editor.querySelectorAll('[data-node-id="grin"] .tp-optics-grin-cell'),
		).toHaveLength(216);
		expect(
			editor.querySelector('[data-node-id="grin"] .tp-optics-grin-legend')
				?.textContent,
		).toContain("n min");
		editor.dispatchEvent(
			new CustomEvent("tp-graph-editor-selection-change", {
				detail: { id: "grin" },
			}),
		);
		const visibleKeys = [
			...editor.querySelectorAll<HTMLInputElement>("[data-optics-parameter]"),
		]
			.filter(
				(input) => !input.closest<HTMLElement>(".tp-optics-parameter")?.hidden,
			)
			.map((input) => input.dataset.opticsParameter);
		expect(visibleKeys).toEqual([
			"x",
			"y",
			"width",
			"baseIndex",
			"coefficient",
			"integrationStep",
		]);
	});
	it("validates custom GRIN expressions without executing arbitrary code", () => {
		const graph = structuredClone(BENCH);
		graph.nodes = graph.nodes.filter(
			(node) => node.type !== "optics-converging-lens",
		);
		graph.nodes.splice(1, 0, {
			id: "grin",
			type: "optics-grin-medium",
			x: 300,
			y: 240,
			data: {
				profile: "custom",
				expression: "n0 - 0.00002*y^2 + 0.0001*x",
				baseIndex: 1.5,
				integrationStep: 2,
				width: 180,
				height: 200,
			},
		});
		expect(() => analyzeGeometricOptics(graph)).not.toThrow();
		const grin = graph.nodes.find((node) => node.id === "grin");
		if (grin?.data) grin.data.expression = "globalThis.alert(1)";
		expect(() => analyzeGeometricOptics(graph)).toThrow("Unsupported token");
	});
	it("marks an invalid custom GRIN expression with a danger state", async () => {
		const graph = structuredClone(BENCH);
		graph.nodes = graph.nodes.filter(
			(node) => node.type !== "optics-converging-lens",
		);
		graph.nodes.splice(1, 0, {
			id: "grin",
			type: "optics-grin-medium",
			x: 300,
			y: 240,
			data: {
				profile: "custom",
				expression: "n0 - 0.00002*y^2",
				baseIndex: 1.5,
				integrationStep: 2,
				width: 180,
				height: 200,
			},
		});
		const editor = new TpGraphGeometricOptics();
		editor.value = graph;
		document.body.append(editor);
		await new Promise<void>((resolve) =>
			window.requestAnimationFrame(() => resolve()),
		);
		editor.dispatchEvent(
			new CustomEvent("tp-graph-editor-selection-change", {
				detail: { id: "grin" },
			}),
		);
		const expression = editor.querySelector<HTMLInputElement>(
			"[data-optics-grin-expression]",
		);
		expect(expression?.disabled).toBe(false);
		if (expression) {
			expression.value = "notAFunction(y)";
			expression.dispatchEvent(new Event("input"));
		}
		expect(expression?.getAttribute("aria-invalid")).toBe("true");
		if (expression) {
			expression.value = "n0 - 0.00001*y^2";
			expression.dispatchEvent(new Event("input"));
		}
		expect(expression?.getAttribute("aria-invalid")).toBe("false");
	});
	it("cycles non-danger colors for successive elements of the same type", async () => {
		const graph = structuredClone(BENCH);
		graph.nodes.splice(
			1,
			0,
			{
				id: "medium-1",
				type: "optics-medium",
				x: 180,
				y: 240,
				data: { refractiveIndex: 1.2, width: 40, height: 240 },
			},
			{
				id: "medium-2",
				type: "optics-medium",
				x: 240,
				y: 240,
				data: { refractiveIndex: 1.4, width: 40, height: 240 },
			},
		);
		const editor = new TpGraphGeometricOptics();
		editor.value = graph;
		document.body.append(editor);
		await new Promise<void>((resolve) =>
			window.requestAnimationFrame(() => resolve()),
		);
		expect(
			editor.querySelector('[data-node-id="medium-1"] .tp-optics-medium')
				?.classList,
		).toContain("tp-optics-color-0");
		expect(
			editor.querySelector('[data-node-id="medium-2"] .tp-optics-medium')
				?.classList,
		).toContain("tp-optics-color-1");
		expect(
			editor
				.querySelector('[data-node-id="object"] .tp-optics-object')
				?.getAttribute("class"),
		).not.toContain("tp-optics-color-");
	});
	it("shows only the parameters relevant to the selected optical element", async () => {
		const graph = structuredClone(BENCH);
		graph.nodes.splice(
			1,
			0,
			{
				id: "glass",
				type: "optics-medium",
				x: 220,
				y: 240,
				data: { refractiveIndex: 1.5, width: 80, height: 240 },
			},
			{
				id: "interface",
				type: "optics-plane-interface",
				x: 260,
				y: 240,
				data: { leftIndex: 1, rightIndex: 1.4, height: 240 },
			},
		);
		const editor = new TpGraphGeometricOptics();
		editor.value = graph;
		document.body.append(editor);
		await new Promise<void>((resolve) =>
			window.requestAnimationFrame(() => resolve()),
		);
		const visibleKeys = (): string[] =>
			[...editor.querySelectorAll<HTMLInputElement>("[data-optics-parameter]")]
				.filter(
					(input) =>
						!input.closest<HTMLElement>(".tp-optics-parameter")?.hidden,
				)
				.map((input) => input.dataset.opticsParameter ?? "");
		editor.dispatchEvent(
			new CustomEvent("tp-graph-editor-selection-change", {
				detail: { id: "glass" },
			}),
		);
		expect(visibleKeys()).toEqual(["x", "y", "refractiveIndex", "width"]);
		const width = editor.querySelector<HTMLInputElement>(
			'[data-optics-parameter="width"]',
		);
		if (width) {
			width.value = "220";
			width.dispatchEvent(new Event("change"));
		}
		expect(
			editor.value.nodes.find((node) => node.id === "glass")?.data?.width,
		).toBe(220);
		expect(
			editor
				.querySelector('[data-node-id="glass"] .tp-optics-medium')
				?.getAttribute("width"),
		).toBe("220");
		editor.dispatchEvent(
			new CustomEvent("tp-graph-editor-selection-change", {
				detail: { id: "interface" },
			}),
		);
		expect(visibleKeys()).toEqual([
			"x",
			"y",
			"height",
			"leftIndex",
			"rightIndex",
		]);
		editor.dispatchEvent(
			new CustomEvent("tp-graph-editor-selection-change", {
				detail: { id: "screen" },
			}),
		);
		expect(visibleKeys()).toEqual(["x", "y", "height"]);
		const aperture = editor.querySelector<HTMLInputElement>(
			'[data-optics-parameter="height"]',
		)!;
		expect([aperture.min, aperture.max, aperture.value]).toEqual([
			"100",
			"500",
			"400",
		]);
		for (const value of ["100", "500"]) {
			aperture.value = value;
			aperture.dispatchEvent(new Event("input"));
			expect(
				editor
					.querySelector('[data-node-id="screen"] .tp-optics-screen')
					?.getAttribute("height"),
			).toBe(value);
		}
		aperture.dispatchEvent(new Event("change"));
		const coord = (key: string) =>
			editor.querySelector<HTMLInputElement>(
				`[data-optics-parameter="${key}"]`,
			);
		const y = coord("y");
		if (!y) throw Error("Missing screen Y field");
		y.value = "35";
		y.dispatchEvent(new Event("change"));
		expect(editor.value.nodes.find((node) => node.id === "screen")?.y).toBe(
			205,
		);
		expect(coord("y")?.value).toBe("35");
		editor.updateParameter("x", 700);
		expect(editor.value.nodes.find((node) => node.id === "screen")?.x).toBe(
			700,
		);
		expect(editor.undo()).toBe(true);
		expect(editor.value.nodes.find((node) => node.id === "screen")?.x).toBe(
			graph.nodes.find((node) => node.id === "screen")?.x,
		);
	});
	it("renders a red point source and its divergent rays without a lens", async () => {
		const graph = structuredClone(BENCH);
		graph.nodes = graph.nodes.filter(
			(node) => node.type !== "optics-converging-lens",
		);
		graph.nodes[0] = {
			id: "point",
			type: "optics-point-source",
			x: 100,
			y: 220,
			label: "S",
			data: { rayCount: 8, openingAngle: 360 },
		};
		const editor = new TpGraphGeometricOptics();
		editor.value = graph;
		document.body.append(editor);
		await new Promise<void>((resolve) =>
			window.requestAnimationFrame(() => resolve()),
		);
		expect(
			editor.querySelector('[data-node-id="point"] .tp-optics-point-source'),
		).not.toBeNull();
		expect(editor.querySelectorAll(".tp-optics-ray")).toHaveLength(8);
		const rayStarts = [...editor.querySelectorAll(".tp-optics-ray")].map(
			(ray) => ray.getAttribute("points")?.split(" ")[0],
		);
		expect(rayStarts).toEqual(Array.from({ length: 8 }, () => "100,220"));
		expect(
			[...editor.querySelectorAll(".tp-optics-ray")].some((ray) =>
				ray.getAttribute("points")?.includes("0,"),
			),
		).toBe(true);
		expect(
			editor.querySelector(".tp-optics-analysis-summary")?.textContent,
		).toContain("Point source");
		expect(
			editor
				.querySelector('[data-optics-parameter="height"]')
				?.closest<HTMLElement>(".tp-optics-parameter")?.hidden,
		).toBe(true);
		editor.dispatchEvent(
			new CustomEvent("tp-graph-editor-selection-change", {
				detail: { id: "point" },
			}),
		);
		const visibleKeys = [
			...editor.querySelectorAll<HTMLInputElement>("[data-optics-parameter]"),
		]
			.filter(
				(input) => !input.closest<HTMLElement>(".tp-optics-parameter")?.hidden,
			)
			.map((input) => input.dataset.opticsParameter);
		expect(visibleKeys).toEqual([
			"x",
			"y",
			"rayCount",
			"openingAngle",
			"orientationAngle",
		]);
		const slider = editor.querySelector<HTMLInputElement>(
			'[data-optics-parameter="orientationAngle"]',
		);
		if (!slider) throw new Error("Missing orientation slider");
		const initial = editor.value;
		const rays = () =>
			editor.querySelector(".tp-optics-ray")?.getAttribute("points");
		const before = rays();
		for (const angle of [12, 31]) {
			slider.value = String(angle);
			slider.dispatchEvent(new Event("input"));
			expect(slider.isConnected).toBe(true);
			expect(
				editor.value.nodes.find((node) => node.id === "point")?.data
					?.orientationAngle,
			).toBe(angle);
			expect(rays()).not.toBe(before);
			expect(editor.querySelectorAll(".tp-optics-overlay")).toHaveLength(1);
		}
		slider.dispatchEvent(new Event("change"));
		expect(editor.undo()).toBe(true);
		expect(editor.value).toEqual(initial);
		delete graph.data?.axisY;
		editor.value = graph;
		editor.dispatchEvent(
			new CustomEvent("tp-graph-editor-selection-change", {
				detail: { id: "point" },
			}),
		);
		const ySlider = editor.querySelector<HTMLInputElement>(
			'[data-optics-parameter="y"]',
		);
		if (!ySlider) throw Error("Missing source Y slider");
		expect(ySlider.value).toBe("0");
		ySlider.value = "50";
		ySlider.dispatchEvent(new Event("input"));
		expect(ySlider.isConnected).toBe(true);
		expect(editor.analyze().axisY).toBe(220);
		expect(rays()?.split(" ")[0]).toBe("100,170");
		expect(
			editor.querySelector<HTMLInputElement>('[data-optics-parameter="y"]')
				?.value,
		).toBe("50");
	});
	it("orients the point-source emission cone from the horizontal axis", async () => {
		const graph = structuredClone(BENCH);
		graph.nodes = [
			{
				id: "point",
				type: "optics-point-source",
				x: 100,
				y: 240,
				data: { rayCount: 1, openingAngle: 0, orientationAngle: 90 },
			},
			{ id: "screen", type: "optics-screen", x: 500, y: 240 },
		];
		const editor = new TpGraphGeometricOptics();
		editor.value = graph;
		document.body.append(editor);
		await new Promise<void>((resolve) =>
			window.requestAnimationFrame(() => resolve()),
		);
		expect(editor.querySelector(".tp-optics-ray")?.getAttribute("points")).toBe(
			"100,240 100,-10",
		);
		expect(
			editor.querySelector(".tp-optics-analysis-summary")?.textContent,
		).toContain("Orientation90.00°");
	});
	it("refracts a ray against the local normal of a spherical interface", async () => {
		const graph = structuredClone(BENCH);
		graph.nodes = [
			{
				id: "point",
				type: "optics-point-source",
				x: 100,
				y: 200,
				data: { rayCount: 1, openingAngle: 0 },
			},
			{
				id: "surface",
				type: "optics-curved-interface",
				x: 300,
				y: 240,
				label: "Spherical diopter",
				data: { leftIndex: 1, rightIndex: 1.5, radius: 160, height: 240 },
			},
			{ id: "screen", type: "optics-screen", x: 500, y: 240 },
		];
		const editor = new TpGraphGeometricOptics();
		editor.value = graph;
		document.body.append(editor);
		await new Promise<void>((resolve) =>
			window.requestAnimationFrame(() => resolve()),
		);
		const points = (
			editor.querySelector(".tp-optics-ray")?.getAttribute("points") ?? ""
		)
			.split(" ")
			.map((pair) => pair.split(",").map(Number));
		expect(points[1]?.[0]).toBeGreaterThan(300);
		expect(points[2]?.[1]).not.toBeCloseTo(200);
		expect(editor.querySelector(".tp-optics-snell")?.textContent).toContain(
			"Spherical diopter (convex, R=160)",
		);
		editor.toggleAngleMeasurement();
		editor.selectAngleImpact("Ray 1 · surface");
		const reading = () =>
			editor.querySelector(".tp-optics-angle-reading")?.textContent;
		expect(reading()).toContain(
			`i = ${((Math.asin(0.25) * 180) / Math.PI).toLocaleString(undefined, { maximumFractionDigits: 1 })}°`,
		);
		expect(reading()).toContain(
			`r = ${((Math.asin(0.25 / 1.5) * 180) / Math.PI).toLocaleString(undefined, { maximumFractionDigits: 1 })}°`,
		);
		editor.dispatchEvent(
			new CustomEvent("tp-graph-editor-selection-change", {
				detail: { id: "surface" },
			}),
		);
		const visibleKeys = [
			...editor.querySelectorAll<HTMLInputElement>("[data-optics-parameter]"),
		]
			.filter(
				(input) => !input.closest<HTMLElement>(".tp-optics-parameter")?.hidden,
			)
			.map((input) => input.dataset.opticsParameter);
		expect(visibleKeys).toEqual([
			"x",
			"y",
			"height",
			"leftIndex",
			"rightIndex",
			"radius",
		]);
		const curvature = editor.querySelector<HTMLSelectElement>(
			"[data-optics-curvature]",
		);
		expect(
			curvature?.closest<HTMLElement>(".tp-optics-parameter")?.hidden,
		).toBe(false);
		if (curvature) {
			curvature.value = "concave";
			curvature.dispatchEvent(new Event("change"));
		}
		expect(
			editor.value.nodes.find((node) => node.id === "surface")?.data?.curvature,
		).toBe("concave");
		expect(
			editor
				.querySelector('[data-node-id="surface"] .tp-optics-curved-interface')
				?.getAttribute("points")
				?.startsWith("-"),
		).toBe(true);
		const face = graph.nodes.find((node) => node.id === "surface");
		const source = graph.nodes.find((node) => node.id === "point");
		if (!source || !face) throw Error("Missing test surface or source");
		source.y = 240;
		source.data = { rayCount: 1, orientationAngle: 50 };
		face.x = 150;
		face.type = "optics-plane-interface";
		face.data = { leftIndex: 1.5, rightIndex: 1, height: 240 };
		editor.value = graph;
		expect(reading()).toContain("i′ = 50°");
		expect(reading()).not.toContain("r =");
	});
	it("initializes point source angles and renames the source from the bench", async () => {
		const editor = new TpGraphGeometricOptics();
		document.body.append(editor);
		await new Promise<void>((resolve) =>
			window.requestAnimationFrame(() => resolve()),
		);
		const source = editor.addNode("optics-point-source", { x: 200, y: 240 });
		editor.selectMany([source.id]);
		expect(source.data).toMatchObject({
			openingAngle: 10,
			orientationAngle: 10,
		});
		for (const key of ["openingAngle", "orientationAngle"]) {
			const range = editor.querySelector<HTMLInputElement>(
				`tp-numberfield[data-optics-parameter="${key}"] input[type="range"]`,
			);
			expect(range?.value).toBe("10");
			expect(parseFloat(getComputedStyle(range!).paddingInlineEnd)).toBe(0);
		}
		const label = editor.querySelector<HTMLInputElement>(
			"tp-textfield[data-optics-label] input",
		)!;
		label.value = "S";
		label.dispatchEvent(new Event("input", { bubbles: true }));
		label.dispatchEvent(new Event("change", { bubbles: true }));
		expect(editor.value.nodes[0]?.label).toBe("S");
		expect(editor.querySelector("[data-optics-node-label]")?.textContent).toBe(
			"S",
		);
	});
	it("updates the selected mirror label, type and bounds when its shape changes", async () => {
		const editor = new TpGraphGeometricOptics();
		editor.value = structuredClone(BENCH);
		document.body.append(editor);
		await new Promise<void>((resolve) =>
			window.requestAnimationFrame(() => resolve()),
		);
		const mirror = editor.addNode("optics-mirror", { x: 500, y: 240 });
		const mirrorLabel = () =>
			editor.querySelector<SVGTextElement>(
				`[data-node-id="${mirror.id}"] text[data-optics-node-label]`,
			)!;
		editor.selectMany([mirror.id]);
		const label = mirrorLabel();
		const scene = label.closest(".tp-graph-scene")!;
		expect(
			getComputedStyle(scene.querySelector(".tp-graph-port-layer")!).display,
		).toBe("none");
		expect(
			getComputedStyle(label.parentElement!.querySelector(".tp-graph-port")!)
				.display,
		).toBe("none");
		expect(getComputedStyle(label).pointerEvents).toBe("all");
		Object.assign(label.closest(".tp-graph-scene")!, {
			getScreenCTM: () => ({ inverse: () => ({ a: 0.5, b: 0, c: 0, d: 0.5 }) }),
		});
		Object.assign(label, {
			setPointerCapture() {},
			hasPointerCapture: () => false,
		});
		for (const [type, x] of [
			["pointerdown", 10],
			["pointermove", 50],
			["pointerup", 50],
		] as const) {
			label.dispatchEvent(
				new PointerEvent(type, {
					bubbles: true,
					isPrimary: true,
					pointerId: 1,
					clientX: x,
				}),
			);
		}
		expect(mirrorLabel().getAttribute("transform")).toBe("translate(20 0)");
		expect(editor.value.nodes.find((n) => n.id === mirror.id)).toMatchObject({
			x: mirror.x,
			y: mirror.y,
		});
		expect(editor.undo()).toBe(true);
		expect(mirrorLabel().getAttribute("transform")).toBe("translate(0 0)");
		editor.selectMany([mirror.id]);
		for (const shape of ["convex", "concave", "plane"]) {
			const control = editor.querySelector<HTMLSelectElement>(
				"[data-optics-mirror-shape]",
			)!;
			control.value = shape;
			control.dispatchEvent(new Event("change"));
			const group = editor.querySelector(
				`[data-node-id="${mirror.id}"].is-selected`,
			)!;
			expect(group.querySelector("text")?.textContent).toBe(
				`${shape[0]!.toUpperCase()}${shape.slice(1)} mirror`,
			);
			expect(editor.value.nodes.find((n) => n.id === mirror.id)?.type).toBe(
				shape === "plane" ? "optics-mirror" : `optics-${shape}-mirror`,
			);
			const frame = group.querySelector(".tp-graph-selection-indicator")!;
			const halfWidth = Number(frame.getAttribute("width")) / 2;
			if (shape === "plane") expect(halfWidth).toBe(28.5);
			for (const point of group
				.querySelector(".tp-optics-mirror")!
				.getAttribute("points")!
				.split(" "))
				expect(Math.abs(Number(point.split(",")[0]))).toBeLessThan(halfWidth);
		}
	});
	it("reflects rays on plane and curved mirrors", async () => {
		const graph = structuredClone(BENCH);
		graph.nodes = [
			{
				id: "point",
				type: "optics-point-source",
				x: 100,
				y: 200,
				data: { rayCount: 1, openingAngle: 0 },
			},
			{
				id: "mirror",
				type: "optics-mirror",
				x: 300,
				y: 240,
				label: "M1",
				data: { shape: "plane", radius: 160, height: 240 },
			},
		];
		const editor = new TpGraphGeometricOptics();
		editor.value = graph;
		document.body.append(editor);
		await new Promise<void>((resolve) =>
			window.requestAnimationFrame(() => resolve()),
		);
		expect(editor.querySelector(".tp-optics-ray")?.getAttribute("points")).toBe(
			"100,200 300,200 0,200",
		);
		editor
			.querySelector<HTMLElement>(
				'.tp-graph-toolbar tp-icon-button[name="perpendicular"]',
			)
			?.click();
		expect(
			editor.querySelector(".tp-graph-toolbar [data-optics-impact-select]"),
		).not.toBeNull();
		const marker = editor.querySelector<SVGElement>("[data-impact]");
		expect(marker).not.toBeNull();
		marker?.dispatchEvent(new MouseEvent("click", { bubbles: true }));
		const reading = () =>
			editor.querySelector(".tp-optics-angle-reading")?.textContent;
		expect(reading()).toContain("i′ = 0°");
		editor.dispatchEvent(
			new CustomEvent("tp-graph-editor-selection-change", {
				detail: { id: "point" },
			}),
		);
		editor.updateParameter("orientationAngle", 15);
		expect(reading()).toContain("i = 15°");
		expect(reading()).toContain("i′ = 15°");
		expect(reading()).not.toContain("r =");
		const text = () =>
			editor.querySelector<SVGTextElement>(".tp-optics-angle-reading text");
		const key = text()?.dataset.measureLabel;
		if (!key) throw Error("Missing angle label");
		const label = text();
		const scene = label?.closest(".tp-graph-scene");
		if (!scene || !label) throw Error("Missing measurement layer");
		Object.assign(scene, {
			getScreenCTM: () => ({ inverse: () => ({ a: 0.5, b: 0, c: 0, d: 0.5 }) }),
		});
		Object.assign(label, {
			setPointerCapture: () => {},
			hasPointerCapture: () => false,
		});
		const drag = (type: string, x: number, y: number) =>
			label.dispatchEvent(
				new PointerEvent(type, {
					bubbles: true,
					isPrimary: true,
					pointerId: 1,
					clientX: x,
					clientY: y,
				}),
			);
		drag("pointerdown", 100, 100);
		drag("pointermove", 136, 76);
		expect(label.getAttribute("transform")).toBe("translate(18 -12)");
		drag("pointerup", 136, 76);
		expect(editor.undo()).toBe(true);
		expect(text()?.getAttribute("transform")).toBe("translate(0 0)");
		expect(editor.redo()).toBe(true);
		expect(text()?.getAttribute("transform")).toBe("translate(18 -12)");
		editor.updateParameter("orientationAngle", 16);
		expect(text()?.textContent).toContain("16°");
		expect(text()?.getAttribute("transform")).toBe("translate(18 -12)");
		editor.updateParameter("orientationAngle", 15);
		editor.toggleAngleMeasurement();
		expect(editor.querySelector("[data-impact]")).toBeNull();
		const segments = [
			...editor.querySelectorAll<SVGElement>(".tp-optics-ray-target"),
		];
		const [incoming, reflected] = segments.map((s) => s.dataset.opticsSupport);
		if (!incoming || !reflected)
			throw Error("Expected incident and reflected segments");
		segments[0]?.dispatchEvent(new MouseEvent("click", { bubbles: true }));
		expect(
			editor
				.querySelector(".tp-optics-ray-target.is-selected")
				?.getAttribute("data-optics-support"),
		).toBe(incoming);
		expect(
			editor.querySelector(
				'.tp-graph-toolbar [data-action="toggle-grid"] + tp-divider[orientation="vertical"] + tp-icon-button[name="ray"]',
			),
		).not.toBeNull();
		const choose = (icon: string) => {
			const selector = `.tp-graph-toolbar tp-icon-button[library="geometry"][name="${icon}"]`;
			editor.querySelector<HTMLElement>(selector)?.click();
			expect(editor.querySelector(selector)?.getAttribute("aria-pressed")).toBe(
				"true",
			);
		};
		choose("intersection");
		editor.selectConstructionSupport(incoming);
		editor.selectConstructionSupport(reflected);
		expect(
			editor.querySelector(".tp-optics-construction-point")?.textContent,
		).toBe("I1");
		expect(editor.defineImpactPoint("Ray 1 · mirror")).toBe("I2");
		const impactLabel = () =>
			editor.querySelector('[data-construction-label="point:I2"]');
		impactLabel()!.dispatchEvent(new MouseEvent("dblclick", { bubbles: true }));
		const name = editor.querySelector<HTMLInputElement>(
			".tp-graph-label-editor",
		)!;
		name.value = "A";
		name.dispatchEvent(
			new KeyboardEvent("keydown", { key: "Enter", bubbles: true }),
		);
		expect(impactLabel()?.textContent).toBe("A");
		expect(editor.defineImpactPoint("Ray 1 · mirror")).toBe("I2");
		choose("length");
		editor.selectConstructionSupport(incoming);
		const measurements = () =>
			[...editor.querySelectorAll(".tp-optics-construction-reading text")].map(
				(node) => node.textContent,
			);
		expect(measurements()).toContain("m1 = 207.06 u");
		choose("angle");
		editor.selectConstructionSupport(incoming);
		editor.selectConstructionSupport(reflected);
		expect(measurements()).toContain("m2 = 30°");
		choose("area");
		for (const point of ["node:point", "node:mirror", "point:I1", "node:point"])
			editor.selectConstructionSupport(point);
		expect(measurements().some((label) => label?.endsWith("u²"))).toBe(true);
		const saved = editor.value;
		expect(editor.undo()).toBe(true);
		expect(measurements()).toHaveLength(2);
		editor.value = saved;
		expect(measurements()).toHaveLength(3);
		choose("ray");

		editor.value = graph;
		expect(
			editor
				.querySelector('[data-node-id="mirror"] .tp-optics-mirror-backing')
				?.getAttribute("points"),
		).toBe("3,-120 3,120");
		expect(
			editor.querySelector(
				'[data-node-id="mirror"] .tp-optics-mirror-hatching',
			),
		).toBeNull();
		expect(
			editor.querySelector(".tp-optics-reflection")?.textContent,
		).toContain("Law of reflection");
		editor.dispatchEvent(
			new CustomEvent("tp-graph-editor-selection-change", {
				detail: { id: "mirror" },
			}),
		);
		const shape = editor.querySelector<HTMLSelectElement>(
			"[data-optics-mirror-shape]",
		);
		expect(shape?.closest<HTMLElement>(".tp-optics-parameter")?.hidden).toBe(
			false,
		);
		expect(
			editor
				.querySelector('[data-optics-parameter="radius"]')
				?.closest<HTMLElement>(".tp-optics-parameter")?.hidden,
		).toBe(true);
		if (shape) {
			shape.value = "concave";
			shape.dispatchEvent(new Event("change"));
		}
		expect(
			editor.value.nodes.find((node) => node.id === "mirror")?.data?.shape,
		).toBe("concave");
		expect(
			editor
				.querySelector('[data-node-id="mirror"] .tp-optics-mirror')
				?.getAttribute("points")
				?.startsWith("-"),
		).toBe(true);
		expect(
			editor
				.querySelector('[data-optics-parameter="radius"]')
				?.closest<HTMLElement>(".tp-optics-parameter")?.hidden,
		).toBe(false);
		editor.toggleAngleMeasurement();
		for (const mirrorShape of ["convex", "concave"]) {
			editor.updateMirrorShape(mirrorShape);
			const impacts = editor.querySelector<HTMLSelectElement>(
				"[data-optics-impact-select]",
			)!;
			impacts.value = "Ray 1 · mirror";
			impacts.dispatchEvent(new Event("change", { bubbles: true }));
			expect(impacts.value).toBe("Ray 1 · mirror");
			const labels = [
				...editor.querySelectorAll(".tp-optics-angle-reading text"),
			].map((label) => label.textContent);
			const degrees = ((Math.asin(40 / 160) * 180) / Math.PI).toLocaleString(
				undefined,
				{ maximumFractionDigits: 1 },
			);
			expect(labels).toEqual([`i = ${degrees}°`, `i′ = ${degrees}°`]);
		}
		editor.dispatchEvent(
			new CustomEvent("tp-graph-editor-selection-change", {
				detail: { id: "point" },
			}),
		);
		editor.updateParameter("rayCount", 3);
		editor.updateParameter("openingAngle", 12);
		editor.selectRay(editor.raySegments[0]!);
		const impacts = editor.querySelector<HTMLSelectElement>(
			"[data-optics-impact-select]",
		)!;
		impacts.value = "Ray 3 · mirror";
		impacts.dispatchEvent(new Event("change", { bubbles: true }));
		expect(impacts.value).toBe("Ray 3 · mirror");
		expect(reading()).toContain("i′ =");
	});
});
