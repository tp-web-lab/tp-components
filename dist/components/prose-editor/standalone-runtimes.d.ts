/** Add only the engines used by the page and its includes. */
export declare function embedRuntimes(doc: Document, tags: Set<string>, formulas: Formula[], text: (url: string, label?: string) => Promise<string>): Promise<void>;
type Formula = {
    source: string;
    ascii: boolean;
    display: boolean;
};
export {};
