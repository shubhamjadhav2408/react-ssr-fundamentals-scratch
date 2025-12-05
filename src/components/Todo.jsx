import React from "react";
import styled, { css } from "styled-components";

const ListItem = styled.li`
	display: flex;
	align-items: center;
	justify-content: space-between;
	padding: 1.2rem 1.6rem;
	border-bottom: 1px solid var(--color-grey-100);
	font-size: 1.4rem;

	/* Alternate row color for readability */
	&:nth-child(even) {
		background-color: var(--color-grey-50);
	}

	/* Remove border on last item */
	&:last-child {
		border-bottom: none;
	}

	${(props) =>
		props.completed &&
		css`
			color: var(--color-grey-500);
			text-decoration: line-through;
		`}
`;

const Todo = ({ todo }) => {
	return (
		<ListItem completed={todo.completed}>
			<span>{todo.title}</span>
			<span>{todo.completed.toString()}</span>
		</ListItem>
	);
};

export default Todo;
