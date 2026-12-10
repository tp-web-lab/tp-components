import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import sampleAnalogCircuit from "../../../public/docs/components/graph-analog-circuit/examples/rc-filter.json";
import sampleDfa from "../../../public/docs/components/graph-dfa/examples/starts-with-ab.json";
import sampleGeometricOptics from "../../../public/docs/components/graph-geometric-optics/examples/converging-lens.json";
import sampleLogicalCircuit from "../../../public/docs/components/graph-logical-circuit/examples/half-adder.json";
import samplePetri from "../../../public/docs/components/graph-petri/examples/petri-intro.json";
import sampleQueryTree from "../../../public/docs/components/graph-query-tree/examples/employees-departments.json";
import sampleSequentialCircuit from "../../../public/docs/components/graph-sequential-circuit/examples/d-latch.json";
import { stubMathJaxRuntime } from "../../test-helpers/mathjax.js";
import { required } from "../../test-helpers/required.js";
import { TpGraphAnalogCircuit } from "../graph-analog-circuit/graph-analog-circuit.js";
import { TpGraphDfa } from "../graph-dfa/graph-dfa.js";
import { TpGraphGeometricOptics } from "../graph-geometric-optics/graph-geometric-optics.js";
import { TpGraphLogicalCircuit } from "../graph-logical-circuit/graph-logical-circuit.js";
import { TpGraphNfa } from "../graph-nfa/graph-nfa.js";
import { TpGraphPetri } from "../graph-petri/graph-petri.js";
import { TpGraphQueryTree } from "../graph-query-tree/graph-query-tree.js";
import { TpGraphSequentialCircuit } from "../graph-sequential-circuit/graph-sequential-circuit.js";

import type { TpGraphDocument } from "./graph-editor.js";

beforeEach(() => stubMathJaxRuntime());
afterEach(() => {
	Reflect.deleteProperty(document, "fullscreenElement");
	document.body.replaceChildren();
	vi.restoreAllMocks();
	vi.unstubAllGlobals();
});

describe("shared simulator viewport", () => {
	it.each([
		["analog-circuit", TpGraphAnalogCircuit, sampleAnalogCircuit],
		["dfa", TpGraphDfa, sampleDfa],
		["geometric-optics", TpGraphGeometricOptics, sampleGeometricOptics],
		["logical-circuit", TpGraphLogicalCircuit, sampleLogicalCircuit],
		["nfa", TpGraphNfa, null],
		["petri", TpGraphPetri, samplePetri],
		["query-tree", TpGraphQueryTree, sampleQueryTree],
		["sequential-circuit", TpGraphSequentialCircuit, sampleSequentialCircuit],
	] as const)(
		"%s fits the initial graph and fullscreen view",
		async (name, Simulator, sample) => {
			let size = new DOMRect(0, 0, 720, 420);
			vi.spyOn(
				SVGSVGElement.prototype,
				"getBoundingClientRect",
			).mockImplementation(() => size);
			const editor = new Simulator();
			if (sample && name !== "petri") {
				const script = document.createElement("script");
				script.type = "tp/graph";
				script.textContent = JSON.stringify(sample);
				editor.append(script);
			}
			document.body.append(editor);
			await new Promise<void>((resolve) =>
				requestAnimationFrame(() => resolve()),
			);
			if (name === "petri") {
				expect(editor.value.nodes).toHaveLength(0);
				editor.setGraph(sample as TpGraphDocument);
			}
			expect(editor.value.nodes.length).toBeGreaterThan(0);
			const transform = () =>
				required(editor.querySelector(".tp-graph-scene")).getAttribute(
					"transform",
				);
			const initial = transform();
			expect(initial).not.toBe("translate(0 0) scale(1)");
			editor.centerGraph();
			expect(transform()).toBe(initial);
			const target = required(editor.querySelector(".tp-graph-interface"));
			const control = required(
				editor.querySelector(".tp-graph-toolbar tp-fullscreen"),
			);
			expect(
				document.querySelector(required(control.getAttribute("anchor"))),
			).toBe(target);
			let fullscreen: Element | null = target;
			Object.defineProperty(document, "fullscreenElement", {
				configurable: true,
				get: () => fullscreen,
			});
			size = new DOMRect(0, 0, 1500, 790);
			target.dispatchEvent(new Event("fullscreenchange"));
			const expanded = transform();
			expect(expanded).not.toBe(initial);
			editor.centerGraph();
			expect(transform()).toBe(expanded);
			fullscreen = null;
			size = new DOMRect(0, 0, 720, 420);
			target.dispatchEvent(new Event("fullscreenchange"));
			expect(transform()).toBe(initial);
		},
	);
});
