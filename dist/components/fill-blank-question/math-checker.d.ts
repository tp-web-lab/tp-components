/**
 * @module components/fill-blank-question/math-checker
 */
/** Symbolic operation used when comparing a submitted expression with the expected answer. */
export type MathTransformation = "normalization" | "simplification" | "equivalence";
/** Callback that compares two mathematical expressions using the selected transformation. */
export type MathChecker = (answer: string, expected: string, reportTransformation?: (transformation: MathTransformation) => void) => boolean | undefined;
/** Each question owns its engine; this module is imported only for math grading. */
export declare function createMathChecker(): MathChecker;
