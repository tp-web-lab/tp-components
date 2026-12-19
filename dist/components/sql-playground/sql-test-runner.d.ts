/**
 * @module components/sql-playground/sql-test-runner
 */
import type { PlaygroundTestResult } from "../playground/test-results.js";
/** JSON representation of a query result; BLOB cells use byte arrays. */
export interface SqlTestResultSet {
    /** Column names in query result order. */
    columns: string[];
    /** Result rows in the same column order. */
    values: unknown[][];
}
interface SqlStatement {
    getColumnNames(): string[];
    step(): boolean;
    get(): unknown[];
}
interface SqlTestDatabase {
    run(sql: string): void;
    iterateStatements(sql: string): Iterable<SqlStatement>;
    close(): void;
}
/** Database factory required by the SQL test runner. */
export interface SqlTestEngine {
    /** Creates a database, optionally loading serialized SQLite bytes. */
    Database: new (bytes?: Uint8Array) => SqlTestDatabase;
}
/** Test suite source, project files and database initialization settings. */
export interface SqlTestConfig {
    /** JSON text defining the SQL test suite. */
    source: string;
    /** Project source text keyed by file path. */
    files: Record<string, string>;
    /** Project file to use as the entry point. */
    entry?: string;
    /** Optional path to the project's initialization SQL script. */
    setup?: string;
    /** Optional base64-encoded database used to initialize a test. */
    storedDatabase?: string;
}
interface SqlTestReporter {
    add(result: PlaygroundTestResult): void;
    finish(): void;
    error(error: unknown): void;
}
/** Exact columns and typed values; unordered rows are multisets, not sets. */
export declare function compareSqlResults(actual: SqlTestResultSet[], expected: SqlTestResultSet[], ordered: boolean): boolean;
/** Self-contained runner embedded in previews. No writes to persistent databases. */
export declare function runSqlTests(SQL: SqlTestEngine, config: SqlTestConfig, reporter: SqlTestReporter, compare: typeof compareSqlResults, log: (text: string) => void): void;
export {};
