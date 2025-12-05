import GlobalStyles from "./styles/GlobalStyles";
import React from "react";
import Counter from "./components/Counter";
import Todos from "./components/Todos";
import { DarkModeProvider } from "./context/DarkModeContext";
import styled from "styled-components";
import DarkModeToggle from "./components/ui/DarkModeToggle";

const AppLayout = styled.div`
	min-height: 100vh;
	padding: 1.5rem;
	font-size: 100%;
	text-align: center;
`;

const Header = styled.h1`
	font-size: 2.5em;
	font-weight: 700;
	margin-bottom: 2em;
	padding-bottom: 0.5rem;
	display: inline-block;
	color: var(--color-brand-900);
`;

const ContentGrid = styled.main`
	display: grid;
	gap: 1.5rem;
	grid-template-columns: 1fr 3fr;
	max-width: 80rem;
	margin: 0 auto;
`;

const App = () => {
	return (
		<DarkModeProvider>
			<GlobalStyles />
			<AppLayout>
				<Header>
					React SSR Express App | <DarkModeToggle />
				</Header>
				<ContentGrid>
					<Counter />
					<Todos />
				</ContentGrid>
			</AppLayout>
		</DarkModeProvider>
	);
};

export default App;
