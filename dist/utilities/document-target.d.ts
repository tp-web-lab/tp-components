/** @module utilities/document-target */
type DocumentTarget = HTMLElement & {
    toggleSource?: () => Promise<void>;
    toggleSourceMode?: () => Promise<void>;
    saveArchive?: () => Promise<void>;
};
/** Resolve a document command at activation time, including late-mounted targets. */
export declare function documentTarget(host: HTMLElement): DocumentTarget;
export {};
