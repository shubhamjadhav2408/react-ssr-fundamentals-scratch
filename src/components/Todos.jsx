import React from "react";
import styled, { css } from "styled-components";
import { useTodos } from "../hooks/useTodos";
import Button from "./ui/Button";
import Todo from "./Todo";

const TodosBox = styled.div`
	background-color: var(--color-grey-0);
	border: 1px solid var(--color-grey-200);
	border-radius: var(--border-radius-md);
	padding: 2.4rem;
	box-shadow: var(--shadow-md);
	margin: 0 auto;
	text-align: left;
`;

const TodoList = styled.ul`
	list-style: none;
	padding: 0;
	margin-top: 2rem;
	max-height: 40rem; /* Limit height for scrolling */
	overflow-y: auto;
	border: 1px solid var(--color-grey-100);
	border-radius: var(--border-radius-sm);
`;

const StatusMessage = styled.p`
	text-align: center;
	font-size: 1.6rem;
	font-weight: 500;
	padding: 1.6rem 0;
	color: ${(props) => {
		if (props.status === "error") return "var(--color-red-700)";
		if (props.status === "loading") return "var(--color-blue-700)";
		return "var(--color-green-700)";
	}};
`;

const Todos = () => {
	const { status, todos, error } = useTodos();

	return (
		<TodosBox>
			<h3>Todo List (Fetched Data)</h3>

			{status === "loading" && (
				<StatusMessage status="loading">Loading todos...</StatusMessage>
			)}
			{status === "error" && (
				<StatusMessage status="error">Error: {error}</StatusMessage>
			)}

			{status === "success" && (
				<TodoList>
					{todos.map((todo) => (
						<Todo key={todo.id} todo={todo} />
					))}
				</TodoList>
			)}
		</TodosBox>
	);
};

export default Todos;
