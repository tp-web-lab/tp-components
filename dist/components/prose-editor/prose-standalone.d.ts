/**
 * @module components/prose-editor/prose-standalone
 * @summary Collect the page's declarative dependencies before saving an offline HTML file.
 */
/** Size of a dependency before rewriting, encoding and compression. */
export type StandaloneDependency = {
    name: string;
    bytes: number;
};
/** A component authored in the page or one of its includes. */
export type StandaloneComponent = {
    name: string;
    description: string;
};
/** Reports external libraries and authored components separately. */
export type StandaloneReport = (entries: StandaloneDependency[], components: StandaloneComponent[]) => void;
/** Build a self-contained snapshot without upgrading elements or executing the page. */
export declare function standalonePage(html: string, source: string, runtimeRoot: string, onDependencies?: StandaloneReport): Promise<string>;
