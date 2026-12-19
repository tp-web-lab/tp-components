/** @module components/logiku */
/**
 * @tp-dependency tp-base
 * @summary Shared base class for tp-* components.
 */
/**
 * @tp-dependency tp-button
 * @summary Button component that supports native button and link rendering.
 */
/**
 * @tp-dependency tp-checkbox-list
 * @summary Transforms a list into a group of checkboxes.
 */
/**
 * @tp-dependency tp-chronometer
 * @summary Chronometer component with play, pause and stop controls.
 */
/**
 * @tp-dependency tp-color
 * @summary Brand color preset controller scoped to the containing element.
 */
/**
 * @tp-dependency tp-divider
 * @summary Visual separator for menus, dropdowns, toolbars, and layouts.
 */
/**
 * @tp-dependency tp-drawer
 * @summary Drawer overlay component.
 */
/**
 * @tp-dependency tp-dropdown
 * @summary Dropdown menu component.
 */
/**
 * @tp-dependency tp-fullscreen
 * @summary Fullscreen controller button.
 */
/**
 * @tp-dependency tp-icon
 * @summary SVG icon component with inline, URL, and registry sources.
 */
/**
 * @tp-dependency tp-icon-button
 * @summary Accessible icon button component.
 */
/**
 * @tp-dependency tp-theme
 * @summary Parent-scoped light/dark/auto theme controller with embedded UI.
 */
/**
 * @tp-dependency tp-toolbar
 * @summary Sticky toolbar with start / center / end sections,
 */
import "../icon/icon.js";
import "../button/button.js";
import "../checkbox-list/checkbox-list.js";
import "../icon-button/icon-button.js";
import "../toolbar/toolbar.js";
import { TpRenderable } from "../base/base.js";
/**
 * The custom `<tp-logiku>` element displays a room-based detective puzzle in which players place suspects and identify the murderer.
 *
 * @summary Displays a room-based detective puzzle in which players place suspects and identify the murderer.
 * @tagname tp-logiku
 * @accessibility Labels placement controls, exposes the notes mode as a pressed state and marks incorrect placements as invalid.
 * @accessibilityresponsibility Give each character a distinct identifier and explain the clues in text.
 * @attr {boolean} all-rooms = false - Requires an occupant in each room when using legacy positional lists.
 * @cssprop [--tp-logiku-cell-size=4em] Preferred side length of a floor tile.
 * @cssprop [--tp-logiku-clue-icon-size=1.5em] Character icon size in the clue list.
 * @cssprop [--tp-logiku-clock-size=0.85rem] Game clock size.
 * @cssprop [--tp-logiku-game-icon-size=2em] Game header icon size.
 * @keyboard {Arrow keys} Move to the next available cell, wrapping within the row or column in either grid.
 * @keyboard {A–L/V} Place the corresponding person on the focused tile.
 * @keyboard {Backspace/Delete} Clear the focused tile.
 * @example
 * <tp-logiku>
 *   <dl>
 *     <dt>Zones</dt>
 *     <dd>
 *       <dl>
 *         <dt>Study</dt>
 *         <dd>a1a2c2c1</dd>
 *         <dt>Gallery</dt>
 *         <dd>a3c3</dd>
 *       </dl>
 *     </dd>
 *     <dt>Permitted</dt>
 *     <dd>
 *       <dl>
 *         <dt>Armchair</dt>
 *         <dd>a1</dd>
 *         <dt>Rug</dt>
 *         <dd>b2</dd>
 *       </dl>
 *     </dd>
 *     <dt>Blocked</dt>
 *     <dd>
 *       <dl>
 *         <dt>Plant</dt>
 *         <dd>a2</dd>
 *         <dt>Table</dt>
 *         <dd>b3</dd>
 *       </dl>
 *     </dd>
 *     <dt>Clues</dt>
 *     <dd>
 *       <dl>
 *         <dt>A</dt>
 *         <dd>I was sitting in the armchair.</dd>
 *         <dt>B</dt>
 *         <dd>I was in the gallery.</dd>
 *       </dl>
 *     </dd>
 *     <dt>Openings</dt>
 *     <dd>
 *       <dl>
 *         <dt>Door</dt>
 *         <dd>b2:E</dd>
 *         <dt>Window</dt>
 *         <dd>a1:N</dd>
 *       </dl>
 *     </dd>
 *     <dt>Solution</dt>
 *     <dd>
 *       <ul>
 *         <li>a1</li>
 *         <li>c3</li>
 *         <li>b2</li>
 *       </ul>
 *     </dd>
 *   </dl>
 * </tp-logiku>
 */
export declare class TpLogiku extends TpRenderable {
    protected static readonly componentStyle: {
        id: string;
        cssText: string;
    };
    private scene?;
    private readonly checklist;
    private readonly feedback;
    private readonly markers;
    private readonly noteCells;
    private readonly modeButton;
    private readonly modeText;
    private readonly noteUndo;
    private readonly noteRedo;
    private noteMode;
    private selectedCoord?;
    private states;
    private turn;
    private readonly observer;
    protected connectedCallback(): void;
    protected disconnectedCallback(): void;
    protected render(): void;
    /** Moves focus one square in either grid, wrapping past blocked squares. */
    moveSelection(key: string, notes?: boolean, index?: number): void;
    /** Focuses a tile on the board or in the notes grid. */
    selectTile(coord: string, notes?: boolean): void;
    /** Switches between confirmed placements and candidate notes. */
    setNoteMode(enabled: boolean): void;
    /** Enters or erases a letter in the notes grid using its current mode. */
    enterNoteCell(id: string, coord: string): void;
    private record;
    /** @summary Places or moves one person onto an available tile. Pass an empty ID to erase. */
    place(id: string, coord: string, replace?: boolean): boolean;
    /** Highlights incorrect placements. */
    showIncorrect(): void;
    /** Removes incorrect placements. */
    clearIncorrect(): void;
    /** Reveals the occupant of the selected tile. */
    revealTile(): void;
    /** Places everyone according to the solution. */
    revealSolution(): void;
    /** Opens the game rules. */
    showRules(): void;
    /** Opens or closes the assistance menu. */
    toggleHelp(): void;
    private markIncorrect;
    private applySolution;
    private refresh;
    /** @summary Clears placements and notes and resets the game clock. */
    reset(): void;
    /** @summary Reverses the last placement or candidate change. */
    undo(): void;
    /** @summary Restores the next undone placement or candidate change. */
    redo(): void;
}
declare global {
    interface HTMLElementTagNameMap {
        "tp-logiku": TpLogiku;
    }
}
