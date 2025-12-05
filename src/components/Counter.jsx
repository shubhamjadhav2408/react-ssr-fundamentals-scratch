import React, { useState } from "react";
import styled from "styled-components";
import Button from "./ui/Button";

const CounterBox = styled.div`
	background-color: var(--color-grey-0);
	border: 1px solid var(--color-grey-200);
	border-radius: var(--border-radius-md);
	padding: 2.4rem;
	box-shadow: var(--shadow-md);
	text-align: center;
	margin: 0 auto;
`;

const CountDisplay = styled.p`
	font-size: 1.8rem;
	color: var(--color-grey-600);
	margin-bottom: 2rem;
`;

const CurrentCount = styled.strong`
	display: block;
	font-size: 4.8rem;
	font-weight: 700;
	color: var(--color-brand-700);
	margin: 1rem 0;
`;

const ButtonContainer = styled.div`
	display: flex;
	justify-content: center;
	gap: 1rem;
`;

const Counter = () => {
	const [count, setCount] = useState(0);

	const increment = () => setCount((prev) => prev + 1);
	const decrement = () => setCount((prev) => (prev > 0 ? prev - 1 : prev));

	return (
		<CounterBox>
			<h3>Counter Component</h3>
			<CountDisplay>
				Current Count:
				<CurrentCount>{count}</CurrentCount>
			</CountDisplay>
			<ButtonContainer>
				<Button
					variant="primary"
					onClick={increment}
					aria-label="Increment counter"
				>
					+ Increment
				</Button>
				<Button
					variant="secondary"
					onClick={decrement}
					aria-label="Decrement counter"
					disabled={count === 0}
				>
					- Decrement
				</Button>
			</ButtonContainer>
		</CounterBox>
	);
};

export default Counter;
