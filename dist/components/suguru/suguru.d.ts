/** @module components/suguru */
/**
 * @tp-dependency tp-base
 * @summary Shared base class for tp-* components.
 */
/**
 * @tp-dependency tp-button
 * @summary Button component that supports native button and link rendering.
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
import "../button/button.js";
import { TpRenderable } from "../base/base.js";
/**
 * The custom `<tp-suguru>` element displays a rectangular Suguru logic puzzle with irregular regions.
 *
 * @summary Displays a rectangular Suguru logic puzzle with irregular regions.
 * @tagname tp-suguru
 * @accessibility Labels grid inputs, exposes the notes toggle state and marks incorrect entries as invalid.
 * @accessibilityresponsibility Explain the region and adjacency rules in text and identify the initial puzzle.
 * @cssprop [--tp-suguru-cell-size=2.75em] Width and height of a puzzle cell.
 * @cssprop [--tp-suguru-game-icon-size=2em] Size of the game icon.
 * @cssprop [--tp-suguru-clock-size=0.85rem] Size of the game clock.
 * @example
 * <tp-suguru>
 *   <ol>
 *     <li>3!214!3</li>
 *     <li>14321</li>
 *     <li>52!153</li>
 *     <li>1434!2</li>
 *     <li>35!215!</li>
 *     <li>14342</li>
 *     <li>2!5151</li>
 *   </ol>
 *   <p>Regions</p>
 *   <ol>
 *     <li>a1c1c2b2a1</li>
 *     <li>a2a3b3a2</li>
 *     <li>c3c4a4a5</li>
 *     <li>b5</li>
 *     <li>d1d3e3e2d1</li>
 *     <li>d4c5e5e4</li>
 *     <li>e1g1g2f2e1</li>
 *     <li>f3g3g4f5</li>
 *     <li>g5</li>
 *   </ol>
 * </tp-suguru>
 */
export declare class TpSuguru extends TpRenderable {
    protected static readonly componentStyle: {
        id: string;
        cssText: string;
    };
    private puzzle?;
    private fields;
    private active?;
    private noteMode;
    private showingErrors;
    private readonly modeLabel;
    private readonly mode;
    private readonly status;
    private readonly history;
    private cursor;
    private readonly sourceObserver;
    protected disconnectedCallback(): void;
    protected connectedCallback(): void;
    protected render(): void;
    private highlightSelection;
    private handleKey;
    /** Focuses the next editable square, wrapping along the chosen row or column. */
    moveFocus(row: number, col: number, dr: number, dc: number): void;
    /** Enters a digit at zero-based row and column coordinates, or clears the cell with an empty string. */
    enterDigit(row: number, col: number, value: string): void;
    private enter;
    private commit;
    private update;
    /** @summary Switches between answers and candidate notes. */
    toggleEntryMode(): void;
    /** @summary Highlights the incorrect answers. */
    showIncorrect(): void;
    /** @summary Clears incorrect answers as a single undoable move. */
    clearIncorrect(): void;
    private reveal;
    /** @summary Reveals the last selected editable cell. */
    revealCell(): void;
    /** @summary Reveals the full solution as a single undoable move. */
    revealSolution(): void;
    /** @summary Restores the given digits and restarts the puzzle. */
    reset(): void;
    /** @summary Reverts the last move, including its notes. */
    undo(): void;
    /** @summary Reapplies the next undone move. */
    redo(): void;
    /** @summary Opens or closes the assistance menu. */
    toggleHelp(): void;
    /** @summary Opens the game rules. */
    showRules(): void;
}
declare global {
    interface HTMLElementTagNameMap {
        "tp-suguru": TpSuguru;
    }
}
