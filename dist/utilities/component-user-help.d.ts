/**
 * @module utilities/help/component-user-help
 * @summary Extraction of reader commands and keyboard shortcuts from component documentation.
 */
/** A documented reader command and its keyboard equivalent. */
export interface TpComponentCommand {
    /** Button label from the interaction table. */
    button: string;
    /** Reader-facing explanation of the action. */
    description: string;
    /** Keyboard binding, or an em dash when the command has none. */
    shortcut: string;
}
/** Extract explicit command rows from the mouse interaction table.
 * An empty Shortcut cell denotes a gesture rather than a command;
 * an em dash denotes a command without a keyboard shortcut.
 */
export declare function extractComponentCommands(markdown: string): TpComponentCommand[] | undefined;
/** Metadata shown to readers, independently of the author-facing API. */
export interface TpComponentUserHelp {
    /** Commands extracted from the interaction table when one is present. */
    commands?: TpComponentCommand[];
    /** Human-readable component name from the documentation heading. */
    displayName?: string;
    /** Introductory paragraph from the component documentation, in Markdown. */
    introduction?: string;
    /** Markdown instructions for interacting with the component. */
    interactions: string;
    /** Documented key bindings and the actions they perform. */
    keyboard: Array<{
        key: string;
        description: string;
    }>;
}
/** Extracts only reader instructions and declared keyboard interactions. */
export declare function extractComponentUserHelp(markdown: string, source: string): TpComponentUserHelp;
