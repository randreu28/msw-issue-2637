export async function setupSsrMocks() {
	if (import.meta.env.VITE_ENVIRONMENT !== "testing") return;

	//If you remove this line, the dev environment will fail to start
	ensureBroadcastChannel();

	const { setupNetwork } = await import("@msw/cloudflare");
	const { mockHandlers } = await import("./handlers");
	const network = setupNetwork();

	network.configure({
		context: { quiet: true },
		onUnhandledFrame: "bypass",
	});
	network.use(...mockHandlers);
	network.enable();
}

export async function setupBrowserMocks() {
	if (import.meta.env.VITE_ENVIRONMENT !== "testing") return;

	const { setupWorker } = await import("msw/browser");
	const { mockHandlers } = await import("./handlers");
	await setupWorker(...mockHandlers).start({
		quiet: true,
		onUnhandledRequest: "bypass",
	});
}

function ensureBroadcastChannel() {
	if ("BroadcastChannel" in globalThis) return;

	globalThis.BroadcastChannel = class BroadcastChannelPolyfill
		extends EventTarget
		implements BroadcastChannel
	{
		readonly name: string;
		onmessage: () => unknown = () => {};
		onmessageerror: () => unknown = () => {};

		constructor(name: string) {
			super();
			this.name = name;
		}

		postMessage() {}
		close() {}
	};
}
