/**
 * @module utilities/games/game-header
 * @summary Shared game commands, display controls and chronometer.
 */
/** Shared game header: commands, assistance and locally scoped display controllers. */
import "../components/toolbar/toolbar.js";
import "../components/icon/icon.js";
import "../components/icon-button/icon-button.js";
import "../components/chronometer/chronometer.js";
import "../components/dropdown/dropdown.js";
import "../components/color/color.js";
import "../components/theme/theme.js";
import "../components/fullscreen/fullscreen.js";
import type { TpChronometer } from "../components/chronometer/chronometer.js";
import type { TpIconButton } from "../components/icon-button/icon-button.js";
import "../components/divider/divider.js";
import "../components/drawer/drawer.js";
/** Describes an action displayed in a game's help menu. */
export interface GameHelpAction {
    /** Identifier used to locate the help item. */
    id?: string;
    /** Text shown in the menu. */
    label: string;
    /** Runs the selected action. */
    run: () => void;
    /** Reports whether the action is currently unavailable. */
    disabled?: () => boolean;
}
/** Binds a game's controls, help actions and clock to the shared header. */
export interface GameHeaderOptions {
    /** Display name of the game. */
    name: string;
    /** Icon name used in the header. */
    icon: string;
    /** Element controlled by the header's display actions. */
    target: HTMLElement;
    /** Restarts the game. */
    reset: () => void;
    /** Reverts the most recent move. */
    undo: () => void;
    /** Reapplies an undone move. */
    redo: () => void;
    /** Reports whether a move can be undone. */
    canUndo: () => boolean;
    /** Reports whether an undone move can be reapplied. */
    canRedo: () => boolean;
    /** Returns the available help actions. */
    help: () => GameHelpAction[];
    /** Existing command buttons to reuse in the header. */
    controls?: {
        reset?: TpIconButton;
        undo?: TpIconButton;
        redo?: TpIconButton;
    };
    /** Existing clock to reuse across board renders. */
    chronometer?: TpChronometer;
}
/** Reuses one header and chronometer when a game rebuilds its board. */
export declare function mountGameHeader(host: HTMLElement, options: GameHeaderOptions): void;
/** Refreshes command availability after a game-state change. */
export declare function updateGameHeader(host: HTMLElement): void;
/** Tracks active play without resetting elapsed time during undo or rerendering. */
export declare function gameActivity(host: HTMLElement, active: boolean, complete?: boolean): void;
/** Stops the clock associated with the game's shared header. */
export declare function resetGameClock(host: HTMLElement): void;
/** Opens or closes the game's assistance menu. */
export declare function toggleGameHelp(host: HTMLElement): void;
/** Opens the game's rules drawer. */
export declare function showGameRules(host: HTMLElement): void;
/** Adapts existing select-based assistance while retaining its game-specific actions and live restrictions. */
export declare function mountLegacyGameHeader(host: HTMLElement, slug: string): void;
