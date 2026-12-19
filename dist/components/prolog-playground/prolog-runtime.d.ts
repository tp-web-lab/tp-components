/**
 * @module components/prolog-playground/prolog-runtime
 */
/** Engine version verified from current_prolog_flag(version_data) in the pinned distribution. */
export declare const SWIPL_VERSION = "10.1.21";
/** Version of the pinned npm WASM distribution. */
export declare const SWIPL_WASM_VERSION = "8.3.1";
/** Pinned official SWI-Prolog distribution, loaded only when code is run. */
export declare const SWIPL_BASE_URL = "https://cdn.jsdelivr.net/npm/swipl-wasm@8.3.1/dist/swipl/";
/** Shared engine information, available without loading the WASM runtime. */
export declare function createSwiplInformation(): HTMLParagraphElement;
/** Serialize source data without allowing it to terminate an inline script. */
export declare function serializePrologData(value: unknown): string;
/** Shared answer formatter, including residual constraints. */
export declare const resultFormatter: string;
/** Runtime shared by viewers, playgrounds, notebooks and question tests. */
export declare function createSwiplRuntimeScript(): string;
