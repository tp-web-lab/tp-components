import { afterEach, expect, it, vi } from "vitest";
import { createPythonEngine } from "./python-engine.js";

vi.mock("../python-playground/python-runtime-script.js", () => ({
	createPyodideRuntimeScript: () => "",
}));

afterEach(() => document.body.replaceChildren());

async function session(
	loadPackagesFromImports: (code: string) => Promise<void>,
) {
	const host = document.createElement("div");
	host.innerHTML =
		'<div class="tp-interpreter-panel"><div class="tp-interpreter-output"></div></div>';
	document.body.append(host);
	const runtime = {
		version: "test",
		loadedPackages: {} as Record<string, string>,
		runPython: vi.fn((_code: string) => "3.13"),
		runPythonAsync: vi.fn(async () => "100000"),
		loadPackagesFromImports: vi.fn(loadPackagesFromImports),
		setStdout: vi.fn(),
		setStderr: vi.fn(),
	};
	const pending = createPythonEngine(host, vi.fn());
	const frame = host.querySelector("iframe");
	if (!frame?.contentWindow) throw new Error("Missing execution frame");
	Reflect.set(frame.contentWindow, "tpLoadPyodide", async () => runtime);
	frame.dispatchEvent(new Event("load"));
	return { engine: await pending, runtime, host, scope: frame.contentWindow };
}

it("waits for imported packages before executing external source and later queries", async () => {
	let finish: (() => void) | undefined;
	const { engine, runtime } = await session(
		() =>
			new Promise<void>((resolve) => {
				finish = resolve;
			}),
	);
	const source = "import numpy as np\nnp.arange(3)";
	const execution = engine.execute(source);
	expect(runtime.loadPackagesFromImports).toHaveBeenCalledWith(source);
	expect(runtime.runPythonAsync).not.toHaveBeenCalled();
	if (!finish) throw new Error("Package loading did not start");
	finish();
	expect(await execution).toBe("100000");
	runtime.loadPackagesFromImports.mockResolvedValue(undefined);
	await engine.execute("import scipy");
	expect(runtime.loadPackagesFromImports).toHaveBeenLastCalledWith(
		"import scipy",
	);
	expect(runtime.runPythonAsync).toHaveBeenCalledTimes(2);
	engine.dispose();
});

it("does not execute source when its package cannot be loaded", async () => {
	const { engine, runtime } = await session(async () => {
		throw new Error("Package download failed");
	});
	await expect(engine.execute("import numpy")).rejects.toThrow(
		"Package download failed",
	);
	expect(runtime.runPythonAsync).not.toHaveBeenCalled();
	engine.dispose();
});

it("installs the Matplotlib display backend lazily once per session", async () => {
	const { engine, runtime } = await session(async () => {});
	await engine.execute("print(1)");
	expect(runtime.runPython).toHaveBeenCalledTimes(1);
	runtime.loadPackagesFromImports.mockImplementation(async () => {
		runtime.loadedPackages.matplotlib = "matplotlib.whl";
	});
	await engine.execute("import matplotlib.pyplot as plt");
	expect(runtime.runPython).toHaveBeenCalledTimes(2);
	expect(runtime.runPython.mock.calls[1]?.[0]).toContain("plt.show = show");
	await engine.execute("plt.show()");
	expect(runtime.runPython).toHaveBeenCalledTimes(2);
	engine.dispose();
});

it("routes charts to the executing owner and ignores callbacks after disposal", async () => {
	const { engine, runtime, host, scope } = await session(async () => {});
	const second = host.cloneNode(true) as HTMLElement;
	second.querySelector("iframe")?.remove();
	document.body.append(second);
	const show = Reflect.get(scope, "tpShowMatplotlib") as (
		svg: string,
		label: string,
	) => void;
	runtime.runPythonAsync.mockImplementation(async () => {
		show(
			'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 50"><path d="M0 0L100 50" /></svg>',
			"Sine wave",
		);
		return "None";
	});
	await engine.execute("plt.show()");
	await engine.execute("plt.show()", second);
	expect(host.querySelectorAll("[data-tp-python-plot]")).toHaveLength(1);
	expect(second.querySelectorAll("[data-tp-python-plot]")).toHaveLength(1);
	expect(second.querySelector('[role="img"]')?.getAttribute("aria-label")).toBe(
		"Sine wave",
	);
	const transcript = second.querySelector(".tp-interpreter-output");
	transcript?.replaceChildren();
	await engine.execute("plt.show()", second);
	expect(second.querySelectorAll("svg")).toHaveLength(1);
	engine.dispose();
	show("<svg></svg>", "Late figure");
	expect(second.querySelectorAll("svg")).toHaveLength(1);
});

it("updates retained figures, distinguishes new figures and restores a cleared chart", async () => {
	const { engine, host, scope } = await session(async () => {});
	const show = Reflect.get(scope, "tpShowMatplotlib") as (
		svg: string,
		label: string,
		id: number,
	) => void;
	show("<svg><text>100000</text></svg>", "100000 rays", 1);
	const chart = host.querySelector("[data-tp-python-plot]");
	show("<svg><text>200000</text></svg>", "200000 rays", 1);
	expect(host.querySelectorAll("[data-tp-python-plot]")).toHaveLength(1);
	expect(host.querySelector("[data-tp-python-plot]")).toBe(chart);
	expect(chart?.textContent).toBe("200000");
	expect(chart?.getAttribute("aria-label")).toBe("200000 rays");
	show("<svg></svg>", "New figure", 2);
	expect(host.querySelectorAll("[data-tp-python-plot]")).toHaveLength(2);
	host.querySelector(".tp-interpreter-output")?.replaceChildren();
	show("<svg><text>300000</text></svg>", "300000 rays", 1);
	expect(host.querySelectorAll("[data-tp-python-plot]")).toHaveLength(1);
	expect(host.querySelector("[data-tp-python-plot]")?.textContent).toBe(
		"300000",
	);
	engine.dispose();
});
