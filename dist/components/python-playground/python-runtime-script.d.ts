/**
 * @module components/python-playground/python-runtime-script
 * @summary Shared Pyodide runtime script for Python playground documents.
 */
/** Creates the shared Pyodide loader used by Python run and test documents. */
export declare function createPyodideRuntimeScript(options?: {
    isolated?: boolean;
}): string;
