/**
 * @module components/question/question-ai
 */
/** Pedagogical solution prompts and optional assistance. */
import "../button/button.js";
import "../tabs/tabs.js";
/** Reads source code through editor APIs, preserving Python indentation and comments. */
export declare function questionMaterialText(element: Element | null): string;
/** Split only the first slash so provider-specific model identifiers stay intact. */
export declare function questionAiAssistant(value: string | null): {
    /** Identifier of the selected AI provider. */
    assistant: string;
    /** Optional provider-specific model name. */
    model?: string;
    /** Normalized provider or provider/model setting. */
    value: string;
};
/** Includes the current question and the contexts of its enclosing exercises. */
export declare function solutionPrompt(host: HTMLElement, panel: HTMLElement): string;
/** Connects a question's explanation controls to its configured AI assistant. */
export declare class QuestionAi {
    private readonly host;
    private controller;
    private explainAction;
    /** Opens the explanation for the current solution when available. */
    explain(): Promise<void>;
    /** Associates the explanation controller with its question host. */
    constructor(host: HTMLElement);
    /** Reconnects the explanation controls after the question is rendered. */
    sync(): void;
    /** Cancels pending explanation requests and releases the current action. */
    dispose(): void;
}
