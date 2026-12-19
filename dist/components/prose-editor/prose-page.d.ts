/**
 * @module components/prose-editor/prose-page
 * @summary Separates page resources from the editable body of a prose document.
 */
export type PageSource = "code" | "css" | "javascript" | "head";
export declare const pageLabels: {
    code: string;
    css: string;
    javascript: string;
    head: string;
};
export declare function isPage(source: string): boolean;
/** Page metadata is parsed in an inert document. It never becomes part of the editor DOM. */
export declare class ProsePage {
    head: string;
    css: string;
    javascript: string;
    private htmlOpen;
    private bodyOpen;
    private styleOpen;
    private scriptOpen;
    private scriptInHead;
    get needsFrame(): boolean;
    read(source: string): string;
    document(body: string, runtime: string, head?: string, css?: string, js?: string): string;
}
/** Apply qualified style rules only inside this editing surface. Global rules stay in the preview. */
export declare function applyPageStyles(surface: HTMLElement, css: string): void;
