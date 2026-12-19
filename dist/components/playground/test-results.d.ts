/**
 * @module components/playground/test-results
 */
/** Test previews reuse TP base typography, tables and semantic state colors. */
export declare function testResultsHead(): string;
/** A framework-independent test result, rendered as text rather than HTML. */
export interface PlaygroundTestResult {
    /** Name of the suite containing this test case. */
    suite: string;
    /** Display name of the test case. */
    name: string;
    /** Outcome reported by the test runner. */
    status: "passed" | "failed" | "skipped" | "expected-failure";
    /** Optional diagnostic text accompanying the outcome. */
    details?: string;
}
/** Self-contained reporter embedded in isolated test documents. */
export declare function createTestReporter(host: HTMLElement, framework: string): {
    add: (result: PlaygroundTestResult) => void;
    finish: () => void;
    error: (error: unknown) => void;
    results: PlaygroundTestResult[];
    attachLog: (output: HTMLElement) => void;
};
