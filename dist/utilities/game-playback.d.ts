/**
 * @module utilities/games/game-playback
 * @summary Interactive playback of puzzle solution steps.
 */
/** Builds the solution toolbar and live frame description for a puzzle. */
export declare function playbackMarkup(game: "binary" | "sudoku" | "yakazu", id: number): string;
/** Controls frame-by-frame or timed playback of a sequence of puzzle moves. */
export declare class GamePlayback<T> {
    private readonly moves;
    private readonly draw;
    private readonly describe;
    private readonly duration?;
    private frame;
    private timer;
    private readonly slider;
    private readonly buttons;
    private readonly output;
    private readonly rateLabel;
    /** Connects the host's playback controls to the move sequence and rendering callbacks. */
    constructor(host: HTMLElement, moves: T[], draw: (moves: T[]) => void, describe: (move: T) => string, duration?: ((move: T) => number) | undefined);
    /** Updates the playback multiplier and its displayed value. */
    setSpeed(rate: number): void;
    /** Invokes a playback command if its control is enabled. */
    activate(action: string): void;
    /** Whether the player can step back one frame. */
    get canPrevious(): boolean;
    /** Whether the player can advance one frame. */
    get canNext(): boolean;
    /** Cancels timed playback at the current frame. */
    stop(): void;
    private schedule;
    /** Applies a transport command and updates the board and controls. */
    command(action: string): void;
    private sync;
}
