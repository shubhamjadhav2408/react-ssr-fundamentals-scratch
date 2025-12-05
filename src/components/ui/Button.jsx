import styled, { css } from "styled-components";

const variantStyles = {
	// Primary Button (e.g., Increment)
	primary: css`
		color: var(--color-brand-50);
		background-color: var(--color-brand-600);
		border: 1px solid var(--color-brand-600);

		&:hover {
			background-color: var(--color-brand-700);
		}

		&:disabled {
			background-color: var(--color-brand-500);
			border-color: var(--color-brand-500);
			color: var(--color-brand-200);
		}
	`,

	// Secondary Button (e.g., Decrement, Cancel, or simple actions)
	secondary: css`
		color: var(--color-grey-600);
		background: var(--color-grey-0);
		border: 1px solid var(--color-grey-200);

		&:hover {
			background-color: var(--color-grey-50);
		}

		&:disabled {
			color: var(--color-grey-400);
			background-color: var(--color-grey-100);
		}
	`,

	// Danger Button (e.g., Delete Todo)
	danger: css`
		color: var(--color-red-100);
		background-color: var(--color-red-700);
		border: 1px solid var(--color-red-700);

		&:hover {
			background-color: var(--color-red-800);
		}
	`,
};

const Button = styled.button`
	/* Base Styles */
	font-size: 1.4rem;
	padding: 1rem 1.6rem;
	border-radius: var(--border-radius-sm);
	font-weight: 500;
	transition: all 0.2s;
	text-transform: uppercase;
	letter-spacing: 0.5px;
	margin: 0.5rem;

	${(props) => variantStyles[props.variant]}
`;

Button.defaultProps = {
	variant: "primary",
};

export default Button;
