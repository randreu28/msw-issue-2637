import handler, { createServerEntry } from "@tanstack/react-start/server-entry";

console.log("Server entry");

export default createServerEntry({
	async fetch(request, opts) {
		return handler.fetch(request, opts);
	},
});
