import { defineNetworkFixture, type NetworkFixture } from "@msw/playwright";
import { test as testBase } from "@playwright/test";
import type { AnyHandler } from "msw";

interface Fixtures {
	handlers: Array<AnyHandler>;
	network: NetworkFixture;
}

export const test = testBase.extend<Fixtures>({
	handlers: [[], { option: true }],

	network: [
		async ({ context, handlers }, use) => {
			const network = defineNetworkFixture({
				context,
				handlers,
				onUnhandledRequest: "bypass",
			});

			await network.enable();
			await use(network);
			network.resetHandlers();
			await network.disable();
		},
		{ auto: true },
	],
});


