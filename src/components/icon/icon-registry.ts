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
 * Internal representation of an icon library.
 *
 * The key is the icon name.
 * The value is its raw SVG markup.
 *
 * @summary Storage for the icons in one library.
 * @internal
 */
type TpIconLibrary = Map<TpIconName, TpIconSvg>;

/**
 * Registry shared across modules and component instances.
 *
 * Sharing a single map also preserves registrations when Vite
 * reloads modules during development.
 *
 * @summary Global registry of named icon libraries.
 * @internal
 */
const globalRegistryKey = '__tpIconLibraries__' as const;

type TpIconRegistryGlobal = typeof globalThis & {
  [globalRegistryKey]?: Map<TpIconLibraryName, TpIconLibrary>;
};

const globalScope = globalThis as TpIconRegistryGlobal;

const libraries: Map<TpIconLibraryName, TpIconLibrary> =
  globalScope[globalRegistryKey] ??
  new Map<TpIconLibraryName, TpIconLibrary>();

globalScope[globalRegistryKey] = libraries;


/**
 * Registers an entire library of SVG icons.
 *
 * An existing library with the same name is replaced in full.
 *
 * @summary Registers or replaces a complete icon library.
 * @param name Name under which to register the library.
 * @param icons Object mapping icon names to SVG source strings.
 */
export function registerTpIconLibrary(
  name: TpIconLibraryName,
  icons: Record<string, string>,
): void {
  const library =
    libraries?.get(name) ?? new Map<TpIconName, TpIconSvg>();

  for (const [iconName, svg] of Object.entries(icons)) {
    library.set(iconName, svg);
  }

  libraries?.set(name, library);

  window.dispatchEvent(
    new CustomEvent('tp-icon-library-registered', {
      detail: { library: name },
    }),
  );
}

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
export function registerTpIcon(
  name: TpIconName,
  svg: TpIconSvg,
  library = 'tp',
): void {
  const existing = libraries?.get(library) ?? new Map<TpIconName, TpIconSvg>();
  existing.set(name, svg);
  libraries?.set(library, existing);
  window.dispatchEvent(new CustomEvent('tp-icon-library-registered', { detail: { library } }));
}

/**
 * Looks up the SVG for a named icon.
 *
 * @summary Looks up an icon in a library.
 * @param name Name of the icon to find.
 * @param library Library to search.
 * @returns The SVG source, or null if the icon is missing.
 * @default library 'tp'
 */
export function getTpIcon(
  name: TpIconName,
  library = 'tp',
): TpIconSvg | null {
  const existing = libraries.get(library);
  if (existing === undefined) {
    return null;
  }

  return existing.get(name) ?? null;
}

/**
 * Checks whether a library contains the requested icon.
 *
 * @summary Tests for the presence of a named icon.
 * @param name Name of the icon to find.
 * @param library Library to search.
 * @returns True when the icon is registered.
 * @default library 'tp'
 */
export function hasTpIcon(
  name: TpIconName,
  library = 'tp',
): boolean {
  return getTpIcon(name, library) !== null;
}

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
export function listTpIcons(library = 'tp'): string[] {
  const existing = libraries.get(library);
  if (existing === undefined) {
    return [];
  }

  return Array.from(existing.keys()).sort();
}

/**
 * Lists the registered libraries in sorted order.
 *
 * @summary Lists available icon libraries.
 * @returns The sorted library names.
 */
export function listTpIconLibraries(): string[] {
  return Array.from(libraries.keys()).sort();
}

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
export function getTpIconLibrary(
  library = 'tp',
): Record<string, string> {
  const existing = libraries.get(library);
  if (existing === undefined) {
    return {};
  }

  return Object.fromEntries(existing.entries());
}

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
export function getAllTpIconLibraries(): Record<string, Record<string, string>> {
  const result: Record<string, Record<string, string>> = {};

  for (const [libraryName, library] of libraries.entries()) {
    result[libraryName] = Object.fromEntries(library.entries());
  }

  return result;
}

/**
 * Removes all registered icon libraries.
 *
 * Use this when tests need to start
 * with an empty registry between cases.
 *
 * @summary Clears the global icon registry.
 */
export function clearTpIconRegistry(): void {
  libraries.clear();

  window.dispatchEvent(
    new CustomEvent('tp-icon-library-registered', {
      detail: { library: '*' },
    }),
  );
}