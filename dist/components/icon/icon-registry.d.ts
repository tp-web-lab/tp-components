/**
 * @module components/icon/registry
 * @summary Global SVG icon registry used by `<tp-icon>`.
 */
/**
 * Name identifying an icon library.
 *
 * Examples:
 * - `tp`
 * - `mdi`
 * - `flags`
 * - `languages`
 *
 * @summary String identifier for an icon library.
 */
export type TpIconLibraryName = string;
/**
 * Name identifying an icon within a library.
 *
 * Examples:
 * - `close`
 * - `home`
 * - `fr`
 * - `html`
 *
 * @summary Library-local icon identifier.
 */
export type TpIconName = string;
/**
 * Raw SVG markup for an icon.
 *
 * Typically an SVG element serialized as a string.
 *
 * @summary SVG source stored for an icon.
 */
export type TpIconSvg = string;
/**
 * Registers an entire library of SVG icons.
 *
 * An existing library with the same name is replaced in full.
 *
 * @summary Registers or replaces a complete icon library.
 * @param name Name under which to register the library.
 * @param icons Object mapping icon names to SVG source strings.
 */
export declare function registerTpIconLibrary(name: TpIconLibraryName, icons: Record<string, string>): void;
/**
 * Registers one SVG icon in a library.
 *
 * Creates the library if it does not exist.
 * Registering the same name in that library again
 * replaces the previous SVG.
 *
 * @summary Registers or replaces one icon.
 * @param name Registry name for the icon.
 * @param svg Raw SVG source.
 * @param library Target library.
 * @default library 'tp'
 */
export declare function registerTpIcon(name: TpIconName, svg: TpIconSvg, library?: string): void;
/**
 * Looks up the SVG for a named icon.
 *
 * @summary Looks up an icon in a library.
 * @param name Name of the icon to find.
 * @param library Library to search.
 * @returns The SVG source, or null if the icon is missing.
 * @default library 'tp'
 */
export declare function getTpIcon(name: TpIconName, library?: string): TpIconSvg | null;
/**
 * Checks whether a library contains the requested icon.
 *
 * @summary Tests for the presence of a named icon.
 * @param name Name of the icon to find.
 * @param library Library to search.
 * @returns True when the icon is registered.
 * @default library 'tp'
 */
export declare function hasTpIcon(name: TpIconName, library?: string): boolean;
/**
 * Returns the icon names in a library in sorted order.
 *
 * An unknown library yields an empty array.
 *
 * @summary Lists the icons registered in one library.
 * @param library Library to inspect.
 * @returns A sorted list of icon names.
 * @default library 'tp'
 */
export declare function listTpIcons(library?: string): string[];
/**
 * Lists the registered libraries in sorted order.
 *
 * @summary Lists available icon libraries.
 * @returns The sorted library names.
 */
export declare function listTpIconLibraries(): string[];
/**
 * Returns the complete contents of one library as a plain object.
 *
 * Typical uses include:
 * - Inspecting a library.
 * - Generating an icon catalog.
 *
 * An unknown library yields an empty object.
 *
 * @summary Exports a library as a plain object.
 * @param library Library to export.
 * @returns An object mapping icon names to SVG strings.
 * @default library 'tp'
 */
export declare function getTpIconLibrary(library?: string): Record<string, string>;
/**
 * Returns every registered library as a plain object.
 *
 * Result shape:
 *
 * ```ts
 * {
 *   tp: { close: '<svg...>', check: '<svg...>' },
 *   flags: { fr: '<svg...>', de: '<svg...>' }
 * }
 * ```
 *
 * Typical uses include:
 * - Displaying an icon catalog.
 * - Inspecting the entire registry.
 *
 * @summary Exports a serializable snapshot of the registry.
 * @returns All registered libraries and their icon sources.
 */
export declare function getAllTpIconLibraries(): Record<string, Record<string, string>>;
/**
 * Removes all registered icon libraries.
 *
 * Use this when tests need to start
 * with an empty registry between cases.
 *
 * @summary Clears the global icon registry.
 */
export declare function clearTpIconRegistry(): void;
