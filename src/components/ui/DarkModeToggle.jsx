import React from "react";
import { useDarkMode } from "../../context/DarkModeContext";
import Button from "./Button";

function DarkModeToggle() {
	const { isDarkMode, toggleDarkMode } = useDarkMode();

	return (
		<Button variant="secondary" onClick={toggleDarkMode}>
			{isDarkMode ? "☀️" : "🌙"}
		</Button>
	);
}

export default DarkModeToggle;
