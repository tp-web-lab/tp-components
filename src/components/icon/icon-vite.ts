/**
 * @module components/icon/vite
 * @summary Loads SVG icon libraries from Vite glob imports.
 */

import { registerTpIconLibrary } from './icon-registry.js';

/**
 * Shape of the result returned by
 * `import.meta.glob(..., { query: '?raw', import: 'default', eager: true })`.
 *
 * Each key is a file path.
 * Each value is the raw SVG source for that file.
 *
 * Example:
 *
 * ```ts
 * {
 *   '/src/icons/flags/cif-fr.svg': '<svg ...></svg>',
 *   '/src/icons/flags/cif-de.svg': '<svg ...></svg>',
 * }
 * ```
 *
 * @summary Maps the matched SVG paths to their source strings.
 */
export type TpIconGlobModules = Record<string, string>;

/**
 * Naming conventions for imported icons.
 *
 * - `none` keeps the supplied name.
 * - `kebab` produces a kebab-case name.
 * - `camel` produces a camelCase name.
 *
 * @summary Controls normalization of imported icon names.
 */
export type TpIconNameNormalization = 'none' | 'kebab' | 'camel';

/**
 * Path transformations used by `registerTpIconLibraryFromGlob()`.
 *
 * @summary Defines how a Vite glob path becomes a registry name.
 */
export type RegisterTpIconLibraryFromGlobOptions = {
  /**
   * Prefix to strip from the full path before applying other transformations.
   *
   * Example:
   * - Input path: `/src/icons/mdi/home.svg`
   * - `stripPrefix: '/src/icons/mdi/'`
   * - Intermediate name: `home.svg`
   */
  stripPrefix?: string;

  /**
   * Suffix to strip from the intermediate name.
   *
   * A common suffix is `.svg`.
   *
   * Example:
   * - `home.svg` → `home`
   */
  stripSuffix?: string;

  /**
   * Prefix to strip from the resulting filename.
   *
   * Examples:
   * - `cif-fr` → `fr`
   * - `file_type_html` → `html`
   */
  namePrefix?: string;

  /**
   * Normalization applied to the final name.
   *
   * - `none` preserves the name.
   * - `kebab` : `alert_circle` → `alert-circle`
   * - `camel` : `alert-circle` → `alertCircle`
   *
   * @default 'none'
   */
  normalize?: TpIconNameNormalization;

  /**
   * Custom mapping from file path to registry name.
   *
   * If supplied, this callback takes precedence over
   * the built-in transformations (`stripPrefix`, `stripSuffix`,
   * `namePrefix`, `normalize`).
   *
   * @param path Original path matched by the glob.
   * @returns The final icon name.
   */
  fileNameToIconName?: (path: string) => string;
};

/**
 * Derives a default icon name from the file path.
 *
 * Transformations:
 * - Convert Windows path separators to forward slashes.
 * - Extract the final path segment.
 * - Remove the SVG extension.
 *
 * Examples:
 * - `/src/icons/mdi/home.svg` → `home`
 * - `C:\icons\alert-circle.svg` → `alert-circle`
 *
 * @summary Derives an icon name from its file path.
 * @param path Original file path.
 * @returns The filename without its SVG extension.
 * @internal
 */
function defaultFileNameToIconName(path: string): string {
  const normalized = path.replace(/\\/g, '/');
  const fileName = normalized.split('/').pop() ?? normalized;
  return fileName.replace(/\.svg$/i, '');
}

/**
 * Splits a name into lowercase words.
 *
 * The kebab-case and camelCase converters share this tokenizer.
 *
 * Transformations:
 * - Split at camelCase and PascalCase boundaries.
 * - Treat underscores, hyphens and whitespace as separators.
 * - Trim surrounding whitespace.
 * - Convert words to lowercase.
 *
 * Examples:
 * - `AlertCircle` → `['alert', 'circle']`
 * - `alert_circle` → `['alert', 'circle']`
 * - `alert-circle` → `['alert', 'circle']`
 *
 * @summary Tokenizes a name for normalization.
 * @param value Source name.
 * @returns The normalized words in input order.
 * @internal
 */
function splitWords(value: string): string[] {
  return value
    .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
    .replace(/[_\-\s]+/g, ' ')
    .trim()
    .split(/\s+/)
    .filter((part) => part !== '')
    .map((part) => part.toLowerCase());
}

/**
 * Normalizes an icon name using the selected convention.
 *
 * Naming conventions:
 * - `none` preserves the input.
 * - `kebab` joins the words with hyphens.
 * - `camel` lowercases the first word and capitalizes subsequent words.
 *
 * Examples:
 * - `file_type_html` + `kebab` → `file-type-html`
 * - `alert-circle` + `camel` → `alertCircle`
 *
 * @summary Applies the selected naming convention to an icon.
 * @param value Original icon name.
 * @param mode Naming convention.
 * @returns The normalized name.
 * @internal
 */
function normalizeIconName(
  value: string,
  mode: TpIconNameNormalization,
): string {
  if (mode === 'none') {
    return value;
  }

  const words = splitWords(value);

  if (words.length === 0) {
    return '';
  }

  if (mode === 'kebab') {
    return words.join('-');
  }

  return words
    .map((word, index) => {
      if (index === 0) {
        return word;
      }

      return `${word.charAt(0).toUpperCase()}${word.slice(1)}`;
    })
    .join('');
}

/**
 * Registers an SVG library from a Vite `import.meta.glob` result.
 *
 * Use an eager raw import:
 *
 * ```ts
 * import.meta.glob('...', {
 *   query: '?raw',
 *   import: 'default',
 *   eager: true,
 * })
 * ```
 *
 * ## Default name conversion
 *
 * When no `fileNameToIconName` callback is supplied, names are derived in this order:
 *
 * 1. Strip the configured path prefix.
 * 2. Strip the configured suffix.
 * 3. If neither operation changed the path, use the filename without its extension.
 * 4. Strip the configured name prefix.
 * 5. Apply the selected normalization.
 *
 * ## Example
 *
 * ```ts
 * const flags = import.meta.glob('/src/icons/flags/*.svg', {
 *   query: '?raw',
 *   import: 'default',
 *   eager: true,
 * });
 *
 * registerTpIconLibraryFromGlob('flags', flags, {
 *   stripPrefix: '/src/icons/flags/',
 *   stripSuffix: '.svg',
 *   namePrefix: 'cif-',
 *   normalize: 'none',
 * });
 * ```
 *
 * Resulting registry names:
 * - `cif-fr.svg` → `fr`
 * - `cif-de.svg` → `de`
 *
 * @summary Registers a library of SVG files imported with a Vite glob.
 * @param libraryName Name under which to register the library.
 * @param modules Glob result mapping file paths to raw SVG strings.
 * @param options Options for deriving icon names.
 */
export function registerTpIconLibraryFromGlob(
  libraryName: string,
  modules: TpIconGlobModules,
  options: RegisterTpIconLibraryFromGlobOptions = {},
): void {
  const icons: Record<string, string> = {};

  for (const [path, rawSvg] of Object.entries(modules)) {
    let iconName: string;

    if (options.fileNameToIconName !== undefined) {
      iconName = options.fileNameToIconName(path);
    } else {
      iconName = path;

      if (
        options.stripPrefix !== undefined &&
        iconName.startsWith(options.stripPrefix)
      ) {
        iconName = iconName.slice(options.stripPrefix.length);
      }

      if (
        options.stripSuffix !== undefined &&
        iconName.endsWith(options.stripSuffix)
      ) {
        iconName = iconName.slice(0, -options.stripSuffix.length);
      }

      if (iconName === path) {
        iconName = defaultFileNameToIconName(path);
      }

      if (
        options.namePrefix !== undefined &&
        iconName.startsWith(options.namePrefix)
      ) {
        iconName = iconName.slice(options.namePrefix.length);
      }

      iconName = normalizeIconName(iconName, options.normalize ?? 'none');
    }

    if (iconName !== '') {
      icons[iconName] = rawSvg;
    }
  }

  registerTpIconLibrary(libraryName, icons);
}