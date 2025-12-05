import React from "react";
import { hydrateRoot } from "react-dom/client";
import App from "./App";
import GlobalStyles from "./styles/GlobalStyles";

hydrateRoot(
	document.getElementById("root"),
	<>
		<GlobalStyles />
		<App />
	</>
);
