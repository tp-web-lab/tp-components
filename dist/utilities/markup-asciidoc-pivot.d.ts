/**
 * @module utilities/markup/markup-asciidoc-pivot
 * @summary Preparation of AsciiDoc content for conversion through HTML.
 */
import type { TpAsciidocParser } from "@tp/tp-asciidoc";
/** Capture authored roles/attributes while the Asciidoctor node still identifies them. */
export declare function prepareAsciidocPivot(parser: InstanceType<typeof TpAsciidocParser>): void;
