/**
 * @module components/theorem/theorem-numbering
 */
/** Resolve numbers without mounting components or adding presentation nodes. */
export declare function theoremNumbers(root: ParentNode): Map<Element, string>;
/** Remove generated light-DOM decorations, leaving authored theorem content intact. */
export declare function stripTheoremPresentation(root: ParentNode): void;
