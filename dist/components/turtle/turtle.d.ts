/**
 * @module components/turtle
 * @summary Turtle DSL rendering component.
 */
/**
 * @tp-dependency tp-base
 * @summary Shared base class for tp-* components.
 */
/**
 * @tp-dependency tp-icon-button
 * @summary Accessible icon button component.
 */
/**
 * @tp-dependency tp-save-image
 * @summary Downloads an anchored image as SVG, PNG or WebP.
 */
/**
 * @tp-dependency tp-toolbar
 * @summary Sticky toolbar with start / center / end sections,
 */
/**
 * @credit tp-utilities https://www.npmjs.com/package/@tp/tp-utilities
 * @summary Shared parsers, games and rendering utilities.
 */
import "../icon-button/icon-button.js";
import "../save-image/save-image.js";
import "../toolbar/toolbar.js";
import { type TpComponentStyle, TpRenderable } from "../base/base.js";
/**
 * The custom `<tp-turtle>` element provides a turtle DSL rendering component.
 *
 * @summary Provides a turtle DSL rendering component.
 * @tagname tp-turtle
 * @attr {string} download-name = "" - Base filename for image downloads. The selected format supplies the extension.
 * @attr {string} save-label = "" - Accessible label of the image export menu; empty uses Save image.
 * @attr {string} replay-label = "" - Accessible label of the button that replays the drawing commands; empty uses Replay.
 * @attr {string} label = "" - Optional caption displayed below the drawing.
 * @attr {string} background = "" - CSS color of the drawing background, or transparent.
 * @attr {string} height = "" - Drawing coordinate height as a number; also determines the SVG aspect ratio. Use a positive value for a visible drawing.
 * @attr {string} width = "" - Drawing coordinate width as a number; also determines the SVG aspect ratio. Use a positive value for a visible drawing. The SVG remains responsive.
 * @attr {string} src = "" - URL of a Turtle program; takes precedence over the inline tp/turtle script.
 * @example
 * <tp-turtle width="420" height="220" label="A square">
 *     <script type="tp/turtle">
 *       turtle x=0 y=0 heading=0 speed=6
 *       forward 80
 *       right 90
 *       forward 80
 *       right 90
 *       forward 80
 *       right 90
 *       forward 80
 *     </script>
 *   </tp-turtle>
 */
export declare class TpTurtle extends TpRenderable {
    protected static readonly componentStyle: TpComponentStyle;
    private abortController;
    private lastExpanded;
    private lastWidth;
    private lastHeight;
    private lastBackground;
    private renderToken;
    private replayTimer;
    private readonly source;
    static get observedAttributes(): string[];
    protected connectedCallback(): void;
    disconnectedCallback(): void;
    protected attributeChangedCallback(): void;
    protected render(): Promise<void>;
    private renderWithToolbar;
    /** Replays the current turtle program from its beginning. */
    replayCurrentProgram(): void;
    /** Exports the complete drawing, even during animated replay. */
    exportSvg(): string;
    /** Saves the complete drawing as an SVG through the image export menu. */
    downloadCurrentSvg(): Promise<void>;
    private stopReplay;
    private renderSvgFromLines;
    private ensureResponsiveSvg;
    private getReplayLabel;
    private readProgramSource;
    private readNumberAttr;
}
declare global {
    interface HTMLElementTagNameMap {
        "tp-turtle": TpTurtle;
    }
}
