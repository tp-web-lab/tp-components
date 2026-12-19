/**
 * @module components/icon/vite
 * @summary Loads SVG icon libraries from Vite glob imports.
 */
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
export declare function registerTpIconLibraryFromGlob(libraryName: string, modules: TpIconGlobModules, options?: RegisterTpIconLibraryFromGlobOptions): void;
