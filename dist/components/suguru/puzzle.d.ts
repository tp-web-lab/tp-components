/**
 * @module components/suguru/puzzle
 */
export { rowLabel } from "../../utilities/grid-outline.js";
interface Cell {
    digit: number;
    given: boolean;
    region: number;
}
/** Reads Suguru clue rows and region outlines into a playable grid. */
export declare function parsePuzzle(rows: string[], outlines: string[]): {
    cells: Cell[][];
    sizes: number[];
    width: number;
    colors: string[];
};
