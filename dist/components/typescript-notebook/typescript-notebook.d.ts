/**
 * @module components/typescript-notebook
 * @summary Interactive TypeScript notebook component combining markup and executable code cells.
 */
/**
 * @tp-dependency tp-notebook
 * @summary Interactive notebook combining markup and executable code cells.
 */
import "../notebook/notebook.js";
import { TpNotebook } from "../notebook/notebook.js";
/**
 * The custom `<tp-typescript-notebook>` element combines written explanations and executable TypeScript code in an interactive notebook.
 *
 * @tp-dependency tp-notebook
 * @summary Combines written explanations and executable TypeScript code in an interactive notebook.
 * @tagname tp-typescript-notebook
 * @summary Interactive TypeScript notebook with markup and code cells.
 * @keyboard {Shift+Enter} Reload changed source and execute the current cell query, or render the current markup cell.
 * @example
 * <tp-typescript-notebook>
 *     <script type="tp/markdown">
 *       # Interactive TypeScript
 *
 *       Select **Run all cells** to execute the program. Edit the program directly in each cell; its query is prefilled.
 *     </script>
 *     <script type="tp/typescript" query="language">const language: string = 'TypeScript';
 * </script>
 *   </tp-typescript-notebook>
 */
export declare class TpTypescriptNotebook extends TpNotebook {
    connectedCallback(): void;
}
declare global {
    interface HTMLElementTagNameMap {
        "tp-typescript-notebook": TpTypescriptNotebook;
    }
}
