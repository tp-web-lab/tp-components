/** Encode bytes without an argument-count limit or loss of non-ASCII text. */
export declare function dataUrl(type: string, value: string | Uint8Array): string;
/** Give each file a stable import key before visiting its dependencies, including cycles. */
export declare function embedModules(doc: Document, base: string, runtimeRoot: string, read: (url: string) => Promise<string>, usage?: {
    basemaps: Set<string>;
    markup: boolean;
}): Promise<void>;
