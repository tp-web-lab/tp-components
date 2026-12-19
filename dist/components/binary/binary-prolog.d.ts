/**
 * @module components/binary/binary-prolog
 */
/** Queues a goal on the shared binary-puzzle Prolog runtime. */
export declare function binaryQuery(goal: string): Promise<Record<string, unknown>>;
