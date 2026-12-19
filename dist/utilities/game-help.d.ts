/**
 * @module utilities/games/game-help
 * @summary Classification of game buttons and gestures for the help menu.
 */
/** Separates game commands from gestures while keeping one documentation source. */
export declare function isGameComponent(tag: string): boolean;
/** Checks whether a documented label identifies a game button. */
export declare function isGameButtonLabel(label: string): boolean;
/** Identifies the documented controls shown in the Buttons tab. */
export declare function isDocumentedButton(tag: string, label: string): boolean;
/** Keep prose and gesture columns, removing only rows already covered by Buttons. */
export declare function mouseInstructions(tag: string, source: string): string;
