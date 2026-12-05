/**
 * @module components/python-tracer/python-tracer-runtime
 */

import { createTraceRuntime as createSharedRuntime } from "../trace/trace-runtime.js";
import TraceWorker from "./python-tracer-worker.js?worker";
/** Connects the tracer host and source reader to the execution recorder and playback controls. */
export function createTraceRuntime(host, readSource) {
	return createSharedRuntime(host, readSource, {
		language: "python",
		title: "Python",
		filename: "program.py",
		loading: "Loading Pyodide…",
		createWorker: () => new TraceWorker(),
	});
}
