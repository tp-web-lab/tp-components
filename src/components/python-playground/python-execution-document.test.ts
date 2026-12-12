import { describe, expect, it } from "vitest";
import { TpProject } from "../playground/project.js";
import { buildPythonExecutionDocument } from "./python-execution-document.js";

describe("buildPythonExecutionDocument", () => {
	it("preserves project scripts when embedding files inside the Python runner", async () => {
		const html =
			'<main id="board"></main><script>window.ready = true;</script>';
		const result = await buildPythonExecutionDocument(
			new TpProject({
				files: [
					{ path: "/index.html", content: html },
					{ path: "/main.py", content: 'print("</script>")' },
				],
			}),
		);
		const preview = new DOMParser().parseFromString(result.html, "text/html");
		const scripts = Array.from(preview.scripts, (script) => script.textContent);
		expect(scripts).toContain("window.ready = true;");
		const runner = scripts.find((source) =>
			source.includes("function writeProjectFiles"),
		);
		expect(runner).toContain(
			"void main().catch(error => console.error(error?.message ?? error));",
		);
		expect(runner).toContain("\\u003c/script>");
	});

	it("reloads Matplotlib modules for each preview document", async () => {
		const document = await buildPythonExecutionDocument(
			new TpProject({
				files: [
					{
						path: "/main.py",
						content: "from matplotlib import pyplot as plt\nplt.show()",
					},
				],
			}),
			{ scope: "notebook-1" },
		);

		expect(document.html).toContain('module_name == \\"matplotlib\\"');
		expect(document.html).toContain(
			'module_name.startswith(\\"matplotlib.\\")',
		);
		expect(document.html).toContain("sys.modules.pop(module_name, None)");
		expect(document.html).toContain("window.tpRunWithPyodide");
		expect(document.html).toContain(
			"already loaded from|No new packages to load",
		);
		expect(document.html).toContain("console.info('Loading Pyodide...')");
		expect(document.html).not.toContain(
			"console.info('Loading Python libraries:'",
		);
		const calls = [
			...document.html.matchAll(/pyodide\.runPython\(("(?:\\.|[^"\\])*")\);/g),
		].map((match) => {
			if (!match[1]) throw new Error("Missing Python source literal");
			return JSON.parse(match[1]) as string;
		});
		const initializer = calls.find((source) => source.startsWith("exec("));
		expect(initializer).toContain('{"tp_window": tp_window}');
		const literal = initializer?.match(
			/^exec\((.*), \{"tp_window": tp_window\}\)$/s,
		)?.[1];
		if (!literal) throw new Error("Missing isolated Matplotlib setup");
		const setup = JSON.parse(literal);
		expect(setup).toContain('matplotlib.use("svg", force=True)');
		expect(setup).toContain("plt.show = tp_show_matplotlib");
		expect(setup).toContain("plots = WeakKeyDictionary()");
		expect(setup).toContain("plots.get(figure)");
		expect(setup).toContain("plots[figure] = plot");
		expect(setup).toContain('kwargs.get("block") is False');
		expect(setup).toContain("plt.isinteractive()");
		expect(setup).toContain("if not keep_open:\n            plt.close(figure)");
		expect(setup).toContain("tp_window.document.body.appendChild(container)");
		expect(setup).not.toContain('querySelector("[data-tp-python-plots]")');
		expect(document.html).toContain("tp_execution_namespaces.setdefault");
		expect(document.html).toContain(
			`pyodide.globals.set('tp_execution_scope', "notebook-1")`,
		);
		expect(document.html).not.toContain("runpy.run_path");
	});
});
