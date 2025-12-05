import express from "express";
import React from "react";
import { renderToString } from "react-dom/server";
import App from "../src/App";
import path from "path";
import fs from "fs";

const app = express();
const PORT = 3000;

// Serve the static files created by Webpack (the client-side JS bundle)
app.use(express.static("dist"));

app.get("/", (req, res) => {
	// 1. Render the React App to a string (HTML)
	const appString = renderToString(<App />);

	// 2. Inject that string into a basic HTML template
	const html = `
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>SSR React App</title>
    </head>
    <body>
        <div id="root">${appString}</div>
        <script src="/bundle.js"></script>
    </body>
    </html>
  `;

	res.send(html);
});

app.listen(PORT, () => {
	console.log(`Server is listening on http://localhost:${PORT}`);
});
