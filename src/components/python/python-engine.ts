/**
 * @module components/python/python-engine
 */

import type { InterpreterEngine } from "../interpreter/interpreter.js";
import { interpreterConsole } from "../interpreter/interpreter-console.js";
import { createPyodideRuntimeScript } from "../python-playground/python-runtime-script.js";

interface Pyodide {
	version: string;
	loadedPackages?: Record<string, string>;
	runPython(code: string): unknown;
	runPythonAsync(code: string): Promise<unknown>;
	loadPackagesFromImports(code: string): Promise<void>;
	setStdout(options: { batched(text: string): void }): void;
	setStderr(options: { batched(text: string): void }): void;
}
// Keep the backend helpers out of the user's Python globals.
const matplotlibSetup = `
from io import StringIO
from itertools import count
from weakref import WeakKeyDictionary
from js import tpShowMatplotlib
import matplotlib
matplotlib.use("svg", force=True)
import matplotlib.pyplot as plt

figure_ids = WeakKeyDictionary()
next_figure_id = count(1)

def show(*args, **kwargs):
    keep_open = kwargs.get("block") is False or (kwargs.get("block") is None and plt.isinteractive())
    for number in plt.get_fignums():
        figure = plt.figure(number)
        buffer = StringIO()
        figure.savefig(buffer, format="svg")
        label = next((ax.get_title() for ax in figure.axes if ax.get_title()), "Matplotlib figure")
        if figure not in figure_ids:
            figure_ids[figure] = next(next_figure_id)
        tpShowMatplotlib(buffer.getvalue(), label, figure_ids[figure])
        if not keep_open:
            plt.close(figure)

plt.show = show
`;

let matplotlibSession = 0;

/** Uses the existing Pyodide loader in an isolated realm for each interactive session. */
export async function createPythonEngine(
	host: HTMLElement,
	write: (text: string) => void,
): Promise<InterpreterEngine> {
	const sessionId = ++matplotlibSession;
	const frame = document.createElement("iframe");
	frame.hidden = true;
	frame.dataset.tpGenerated = "";
	frame.title = "Python execution context";
	frame.srcdoc = `<!doctype html><html><head></head><body>${createPyodideRuntimeScript({ isolated: true })}</body></html>`;
	const ready = new Promise<void>((resolve) =>
		frame.addEventListener("load", () => resolve(), { once: true }),
	);
	host.append(frame);
	let outputHost = host;
	let disposed = false;
	try {
		await ready;
		const scope = frame.contentWindow as
			| (Window & { tpLoadPyodide(): Promise<Pyodide> })
			| null;
		if (!scope) throw new Error("Unable to create Python context");
		Reflect.set(scope, "console", interpreterConsole(write));
		Reflect.set(
			scope,
			"tpShowMatplotlib",
			(svg: string, label: string, figureId?: number) => {
				if (disposed) return;
				const output = outputHost.querySelector(
					":scope > .tp-interpreter-panel > .tp-interpreter-output",
				);
				if (!output) return;
				const previous =
					figureId === undefined
						? undefined
						: Array.from(
								output.querySelectorAll<HTMLElement>("[data-tp-python-figure]"),
							).find(
								(element) =>
									element.dataset.tpPythonFigure === `${sessionId}:${figureId}`,
							);
				const plot = previous ?? outputHost.ownerDocument.createElement("div");
				if (figureId !== undefined)
					plot.dataset.tpPythonFigure = `${sessionId}:${figureId}`;
				plot.dataset.tpPythonPlot = "";
				plot.dataset.tpGenerated = "";
				plot.setAttribute("role", "img");
				plot.setAttribute("aria-label", label);
				plot.innerHTML = svg;
				output.append(plot);
				output.scrollTop = output.scrollHeight;
			},
		);
		const pyodide = await scope.tpLoadPyodide();
		pyodide.setStdout({ batched: (text) => write(`${text}\n`) });
		pyodide.setStderr({ batched: (text) => write(`${text}\n`) });
		const version = String(
			pyodide.runPython("import sys; sys.version.split()[0]"),
		);
		let matplotlibReady = false;
		return {
			description: `Python ${version} · Pyodide ${pyodide.version}`,
			async execute(code: string, owner = host): Promise<string> {
				outputHost = owner;
				await pyodide.loadPackagesFromImports(code);
				if (!matplotlibReady && pyodide.loadedPackages?.matplotlib) {
					pyodide.runPython(`exec(${JSON.stringify(matplotlibSetup)}, {})`);
					matplotlibReady = true;
				}
				// Format before crossing the Python/JavaScript boundary: preserve floats,
				// arbitrary-size integers and Python containers without creating result proxies.
				return String(
					await pyodide.runPythonAsync(
						`__import__("builtins").repr(await __import__("pyodide.code", fromlist=["eval_code_async"]).eval_code_async(${JSON.stringify(code)}, globals=__import__("builtins").globals()))`,
					),
				);
			},
			dispose() {
				disposed = true;
				frame.remove();
			},
		};
	} catch (error) {
		disposed = true;
		frame.remove();
		throw error;
	}
}
