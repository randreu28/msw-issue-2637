import { StartClient } from "@tanstack/react-start/client";
import { StrictMode } from "react";
import { hydrateRoot } from "react-dom/client";
import { setupBrowserMocks } from "@/mocks";

await setupBrowserMocks();

hydrateRoot(
	document,
	<StrictMode>
		<StartClient />
	</StrictMode>,
);
