/** @module components/theorem
 * @summary Theorems, definitions, examples, remarks and proofs.
 */
/**
 * @tp-dependency tp-base
 * @summary Shared base class for tp-* components.
 */
import { type TpComponentStyle, TpRenderable } from "../base/base.js";
import { type TpVariantType } from "../base/base.types.js";
export declare const theoremTypes: readonly ["theorem", "lemma", "proposition", "corollary", "definition", "example", "remark", "proof"];
export type TheoremType = (typeof theoremTypes)[number];
export type TheoremNumbering = "none" | "document" | "section" | "subsection";
/**
 * The custom `<tp-theorem>` element presents theorems, lemmas, propositions, corollaries, definitions, examples, remarks and proofs with optional titles, numbering and references.
 *
 * @summary Presents theorems, lemmas, propositions, corollaries, definitions, examples, remarks and proofs with optional titles, numbering and references.
 * @tagname tp-theorem
 * @accessibility The proof ending carries a text label and authored links retain their native interaction.
 * @accessibilityresponsibility Give the statement a meaningful title and describe any figures used in the proof.
 * @cssprop [--tp-theorem-accent=var(--tp-neutral-text-colorful)] Color of the inline-start border on a theorem with a color variant. The border is hidden when no variant is selected.
 * @cssprop [--tp-theorem-background=transparent] Background of the theorem block. Selecting a color variant applies its softer fill.
 * @cssprop [--tp-theorem-foreground=var(--tp-text-body)] Text color of the theorem body and its generated heading. Colored variants use their matching text-on-soft color.
 * @attr {string} type = "theorem" - Statement type: theorem, lemma, proposition, corollary, definition, example, remark or proof.
 * @attr {string} variant = "none" - Appearance: none (no border or background), neutral, brand, info, success, warning or danger.
 * @attr {string} heading = "" - Optional plain-text complementary title; a child with slot="heading" takes precedence.
 * @attr {string} number = "" - Explicit display number; an explicitly empty value suppresses numbering.
 * @attr {string} numbering = "document" - Automatic numbering: none, document, section or subsection; defaults to none for proofs.
 * @attr {string} counter = "" - Shared counter name; defaults to the statement type.
 * @attr {string} label = "" - Optional replacement for the usual type name.
 * @attr {string} qed = "" - Ending symbol; empty by default, or □ for proof when omitted. Explicit values, including empty, take priority.
 * @example
 * <tp-theorem type="theorem" heading="Nonnegativity" number="1" id="square">
 *   <p>The square of every real number is nonnegative.</p>
 * </tp-theorem>
 */
export declare class TpTheorem extends TpRenderable {
    protected static readonly componentStyle: TpComponentStyle;
    private static scopes;
    private scope?;
    private root?;
    private headingElement;
    private headingPrefix;
    private headingSuffix;
    private qedElement;
    private currentNumber;
    constructor();
    static get observedAttributes(): string[];
    /** Statement type. @attr type @default theorem */
    get type(): "theorem" | "lemma" | "proposition" | "corollary" | "definition" | "example" | "remark" | "proof";
    set type(value: TheoremType);
    /** Appearance variant. @attr variant @default none */
    get variant(): "none" | "neutral" | "brand" | "info" | "success" | "warning" | "danger";
    set variant(value: TpVariantType | "none");
    /** Complementary title. @attr heading @default "" */
    get heading(): string;
    set heading(value: string);
    /** Explicit number. @attr number @default "" */
    get number(): string;
    set number(value: string);
    /** Numbering scope. @attr numbering @default document */
    get numbering(): "none" | "document" | "section" | "subsection";
    set numbering(value: TheoremNumbering);
    /** Shared counter. @attr counter @default "" */
    get counter(): string;
    set counter(value: string);
    /** Type label. @attr label @default "" */
    get label(): string;
    set label(value: string);
    /** Ending symbol for any statement type. @attr qed @default "" */
    get qed(): string;
    set qed(value: string);
    /** Effective displayed number, including automatic numbering. */
    get displayNumber(): string;
    protected connectedCallback(): void;
    protected disconnectedCallback(): void;
    protected attributeChangedCallback(): void;
    private schedule;
    protected render(): void;
    private static refresh;
}
declare global {
    interface HTMLElementTagNameMap {
        "tp-theorem": TpTheorem;
    }
}
