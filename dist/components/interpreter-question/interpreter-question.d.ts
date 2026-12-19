import { TpEditorQuestion } from "../editor-question/editor-question.js";
import type { TpFile } from "../filesystem/filesystem.types.js";
import type { TpExecutionDocument, TpPlayground } from "../playground/playground.js";
import type { TpProject } from "../playground/project.js";
/** Public operations shared by the six language interpreters. */
export interface QuestionInterpreter extends HTMLElement {
    src: string;
    value: string;
    query: string;
    filename: string;
    mode: "default" | "lite" | "simple";
    getSource(): Promise<string>;
    reset(): Promise<void>;
}
/**
 * Shares question submission and isolated test execution with programming questions.
 * @attr {string} src = "" - Program file or Markdown exercise defining Title, Prompt and Solution. JSON projects are not supported.
 */
export declare abstract class TpInterpreterQuestion<T extends QuestionInterpreter> extends TpEditorQuestion<T> {
    protected abstract readonly language: string;
    protected abstract createInterpreter(): T;
    protected abstract createTestRunner(): TpPlayground<TpProject>;
    protected readonly sourceLoadedEvent = "tp-interpreter-question-source-load";
    private interpreter;
    static get observedAttributes(): string[];
    /** Initial query used to explore the program before submitting it. */
    get query(): string;
    set query(value: string);
    protected attributeChangedCallback(name: string, oldValue: string | null, newValue: string | null): void;
    protected createEditor(): T;
    protected responseValue(control: T): unknown;
    /** Captures the edited program before fetching tests; the exploratory query is not the test suite. */
    protected captureTests(control: T): (file: TpFile) => Promise<TpExecutionDocument>;
    protected buildTests(control: T, file: TpFile): Promise<TpExecutionDocument>;
    private buildSourceTests;
}
