import React, { useState, useEffect } from "react";

export const useTodos = () => {
	const [status, setStatus] = useState("idle");
	const [todos, setTodos] = useState(null);
	const [error, setError] = useState(null);

	useEffect(() => {
		let isMounted = true;
		const apiUrl = "https://jsonplaceholder.typicode.com/todos";

		const fetchTodos = async () => {
			if (isMounted) {
				setStatus("loading");
				setError(null);
			}

			try {
				const response = await fetch(apiUrl);

				if (!response.ok) {
					throw new Error(`HTTP error! Status: ${response.status}`);
				}

				const json = await response.json();

				if (isMounted) {
					setTodos(json);
					setStatus("success");
				}
			} catch (err) {
				console.error("Fetch Error:", err);
				if (isMounted) {
					setError(err.message || "An unknown error occurred");
					setStatus("error");
					setTodos(null);
				}
			}
		};

		fetchTodos();

		return () => {
			isMounted = false;
		};
	}, []);

	return { status, todos, error };
};
