import handler, { createServerEntry } from "@tanstack/react-start/server-entry";
import { setupSsrMocks } from "@/mocks/index.ts";

await setupSsrMocks();

export default createServerEntry({
	async fetch(request, opts) {
		return handler.fetch(request, opts);
	},
});
