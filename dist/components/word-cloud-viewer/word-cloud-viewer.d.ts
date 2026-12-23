/** @module components/word-cloud-viewer */
/**
 * @tp-dependency tp-base
 * @summary Shared base class for tp-* components.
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
 * @tp-dependency tp-numberfield
 * @summary Numeric field with an optional native range slider.
 */
/**
 * @tp-dependency tp-radio-list
 * @summary Transforms a list into a group of radio buttons.
 */
/**
 * @tp-dependency tp-switcher
 * @summary Switches between horizontal and vertical layouts based on available space.
 */
/**
 * @tp-dependency tp-toolbar
 * @summary Sticky toolbar with start / center / end sections,
 */
/**
 * @tp-dependency tp-word-cloud
 * @summary Generates a responsive SVG word cloud inside a chosen silhouette.
 */
/**
 * @credit tp-utilities https://www.npmjs.com/package/@tp/tp-utilities
 * @summary Shared parsers, games and rendering utilities.
 */
import { TpGraphicViewer } from "../markup-viewer/graphic-viewer.js";
import "../numberfield/numberfield.js";
import "../radio-list/radio-list.js";
import "../word-cloud/word-cloud.js";
/**
 * The custom `<tp-word-cloud-viewer>` element lets you edit ranked words and preview their word cloud.
 *
 * @summary Lets you edit ranked words and preview their word cloud.
 * @tagname tp-word-cloud-viewer
 * @accessibility The editable source provides a text alternative to the preview.
 * @accessibilityresponsibility Explain the significant features of the result in adjacent text.
 * @cssprop [--tp-word-cloud-viewer-language-icon-size=1.5em] Toolbar icon size.
 * @cssprop [--tp-word-cloud-viewer-language-help-width=min(34rem, 100vw)] Width of the syntax cheat sheet.
 * @cssprop [--tp-word-cloud-viewer-panel-gap=0] Space between the editor and preview.
 * @cssprop [--tp-word-cloud-viewer-panel-threshold=60rem] Width below which panels stack.
 * @attr {boolean} readonly = false - Prevents source edits while keeping the viewer controls available.
 * @attr {string} src = "" - Comma-separated URLs of source files.
 * @attr {string} value = "" - Initial source text.
 * @attr {boolean} lite = false - Use compact controls.
 * @attr {"default" | "lite" | "simple"} mode = "default" - Viewer presentation.
 * @attr {boolean} show-code = false - Open the source editor on load.
 * @attr {"circle"|"triangle"|"square"|"pentagon"|"hexagon"|"cloud"|"heart"|"puzzle"} shape = "circle" - Outer silhouette, using English names only.
 * @attr {"default"|"red"|"orange"|"amber"|"yellow"|"lime"|"green"|"emerald"|"teal"|"glaz"|"cyan"|"sky"|"blue"|"indigo"|"violet"|"purple"|"fuchsia"|"pink"|"rose"|"zinc"|"ivory"|"stone"} color = "default" - Brand palette, with varied levels for individual words.
 * @attr {""|"default"|"red"|"orange"|"amber"|"yellow"|"lime"|"green"|"emerald"|"teal"|"glaz"|"cyan"|"sky"|"blue"|"indigo"|"violet"|"purple"|"fuchsia"|"pink"|"rose"|"zinc"|"ivory"|"stone"} bg-color = "default" - Brand palette for the shape background at level 100; an explicit empty value leaves it transparent.
 * @attr {number} scale = 1 - Positive font-size multiplier, clamped to 0.1–4; crowded clouds shrink together to fit.
 * @attr {number} rotate = 0 - Maximum word rotation in degrees, clamped to -90–90; orientations alternate between zero and both signs.
 * @keyboard {Shift+Enter} Run the current source.
 * @example
 * <tp-word-cloud-viewer show-code value="Ocean&#10;Waves, Tide&#10;Reef, Shells, Sand&#10;Coral, Wind, Salt, Foam"></tp-word-cloud-viewer>
 */
export declare class TpWordCloudViewer extends TpGraphicViewer {
    protected readonly viewerClassName = "tp-word-cloud-viewer";
    protected readonly rendererTag = "tp-word-cloud";
    protected get sourceLabel(): string;
    protected readonly options: readonly ["shape", "color", "bg-color", "scale", "rotate"];
    static get observedAttributes(): string[];
    private panel?;
    private trigger?;
    private readonly fields;
    /** Open the word cloud syntax and palette reference alongside the editor. */
    showLanguageHelp(): void;
    /** Show or hide the settings for the current word cloud. */
    toggleSettings(): void;
    protected configureControls(controls: HTMLElement): void;
    protected attributeChangedCallback(name: string): void;
    private syncFields;
    protected setContent(renderer: HTMLElement, source: string): void;
}
declare global {
    interface HTMLElementTagNameMap {
        "tp-word-cloud-viewer": TpWordCloudViewer;
    }
}
