import GlobalStyles from "./styles/GlobalStyles";
import React from "react";
import Counter from "./components/Counter";
import Todos from "./components/Todos";
import styled from "styled-components";

const AppLayout = styled.div`
	min-height: 100vh;
	padding: 1.5rem;
	font-family: "Inter", "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;
	font-size: 100%;
	background-color: #f0f4f8;
	color: #1a202c;
	text-align: center;
`;

const Header = styled.h1`
	font-size: 2.5em;
	font-weight: 700;
	margin-bottom: 2em;
	color: #2c5282;
	border-bottom: 0.1rem solid #e2e8f0;
	padding-bottom: 0.5rem;
	display: inline-block;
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
		<>
			<GlobalStyles />
			<AppLayout className="light-mode">
				<Header>React SSR Express App</Header>
				<ContentGrid>
					<Counter />
					<Todos />
				</ContentGrid>
			</AppLayout>
		</>
	);
};

export default App;
