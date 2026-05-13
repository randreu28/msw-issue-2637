import { StartClient } from "@tanstack/react-start/client";
import { StrictMode } from "react";
import { hydrateRoot } from "react-dom/client";

console.log("Client entry");

hydrateRoot(
	document,
	<StrictMode>
		<StartClient />
	</StrictMode>,
);

