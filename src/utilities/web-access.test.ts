import { expect, it, vi } from "vitest";
import { withNetworkTimeout } from "./web-access.js";

it("bounds the wait for an unresponsive resource", async () => {
	vi.useFakeTimers();
	try {
		const request = new Promise<void>(() => {});
		const failed = expect(withNetworkTimeout(request, 50)).rejects.toThrow(
			"timed out",
		);
		await vi.advanceTimersByTimeAsync(50);
		await failed;
	} finally {
		vi.useRealTimers();
	}
});
