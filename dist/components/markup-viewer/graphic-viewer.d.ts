import { TpMarkupViewer } from "./markup-viewer.js";
type Output = "render" | "html";
/** Shares the editable text source and live component preview of graphical viewers. */
export declare abstract class TpGraphicViewer extends TpMarkupViewer<Output> {
    protected readonly sourceLanguage = "text";
    protected readonly outputModes: readonly [{
        readonly value: "render";
        readonly label: "Preview";
    }, {
        readonly value: "html";
        readonly label: "Generated HTML";
    }];
    protected abstract readonly rendererTag: string;
    protected abstract readonly options: readonly string[];
    private preview?;
    static get observedAttributes(): string[];
    /** Initial source. Use getValue() to read edits. */
    get value(): string;
    set value(text: string);
    protected get initialValue(): string | null;
    protected attributeChangedCallback(name: string): void;
    protected readInlineSource(): {
        label: string;
        source: string;
        context: undefined;
    };
    protected createExternalContext(): undefined;
    protected disposeViewer(): void;
    protected setContent(renderer: HTMLElement, source: string): void;
    protected renderOutput(source: string, mode: Output, container: HTMLElement): Promise<void>;
}
export {};
