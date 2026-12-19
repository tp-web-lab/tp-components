/**
 * @module components/latex-multi-slides
 * @summary LaTeX slide presentation shell.
 */
/**
 * @tp-dependency tp-markup-multi-slides
 * @summary presents multi-format pages as a responsive slide deck.
 */
import type { TpMarkupMultiPagesLanguage } from "../markup-multi-pages/markup-multi-pages.js";
import { TpMarkupMultiSlides } from "../markup-multi-slides/markup-multi-slides.js";
/**
 * The custom `<tp-latex-multi-slides>` element presents LaTeX documents as a slide deck.
 *
 * @tagname tp-latex-multi-slides
 * @accessibility The slide reader supports keyboard navigation outside editing controls and manual progression through slide steps.
 * @accessibilityresponsibility Provide transcripts for narrated slides and keep essential content available in manual mode.
 * @keyboard {ArrowRight / ArrowLeft} Advance or go back one step outside editing controls.
 * @summary Presents LaTeX documents as a slide deck.
 * @example
 * <tp-latex-multi-slides repository="/docs/components/_shared/intro-documents/latex" label="A small guide"></tp-latex-multi-slides>
 */
export declare class TpLatexMultiSlides extends TpMarkupMultiSlides {
    protected get fixedLanguage(): TpMarkupMultiPagesLanguage;
}
declare global {
    interface HTMLElementTagNameMap {
        "tp-latex-multi-slides": TpLatexMultiSlides;
    }
}
