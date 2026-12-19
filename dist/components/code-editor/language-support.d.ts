/**
 * @module components/code-editor/language-support
 */
import type { Extension } from "@codemirror/state";
/** Returns the cached CodeMirror language extension, or an empty extension list before loading. */
export declare function getLoadedLanguageSupport(language: string): Extension;
/** Share concurrent loads (including aliases); failures remain retryable. */
export declare function loadLanguageSupport(language: string): Promise<Extension> | null;
/** Complements TP's source-language detection with the catalog's file patterns. */
export declare function getCatalogLanguageFromFilename(filename: string): string | undefined;
/** Preferred source-file extension, including dynamically loaded languages. */
export declare function getLanguageFileExtension(language: string): string;
