/**
 * @module utilities/network/web-access
 * @summary Browser connectivity and bounded waits for remote resources.
 */

/** Whether the browser reports a network connection. A specific server may still be unreachable. */
export function isOnline(): boolean {
	return typeof navigator !== "undefined" && navigator.onLine !== false;
}

/** Waits for a resource request and rejects if it exceeds the allowed time, in milliseconds. */
export async function withNetworkTimeout<T>(
	request: Promise<T>,
	milliseconds = 5000,
): Promise<T> {
	let timer: ReturnType<typeof setTimeout> | undefined;
	try {
		return await Promise.race([
			request,
			new Promise<never>((_, reject) => {
				timer = setTimeout(
					() => reject(new Error("Network request timed out")),
					milliseconds,
				);
			}),
		]);
	} finally {
		clearTimeout(timer);
	}
}
