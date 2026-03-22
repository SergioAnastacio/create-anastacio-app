import React from "react";
import ReactDOM from "react-dom/client";
import AppRouter from "./AppRouter";
import ErrorBoundary from "./components/ErrorBoundary";
import "./tailwindcss.css"; // Importa el archivo CSS de Tailwind

const rootElement = document.getElementById("root");
if (rootElement) {
	ReactDOM.createRoot(rootElement).render(
		<React.StrictMode>
			<ErrorBoundary>
				<AppRouter />
			</ErrorBoundary>
		</React.StrictMode>,
	);
} else {
	console.error("Root element not found");
}
