/**
 * @module utilities/network/web-access
 * @summary Browser connectivity and bounded waits for remote resources.
 */
/** Whether the browser reports a network connection. A specific server may still be unreachable. */
export declare function isOnline(): boolean;
/** Waits for a resource request and rejects if it exceeds the allowed time, in milliseconds. */
export declare function withNetworkTimeout<T>(request: Promise<T>, milliseconds?: number): Promise<T>;
