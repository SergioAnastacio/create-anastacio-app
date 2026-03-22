import React from "react";
import { LayoutDashboard, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

export default function NotFound() {
	return (
		<div className="flex min-h-screen flex-col">
			<header className="flex items-center justify-between p-6">
				<div className="flex items-center space-x-4">
					<LayoutDashboard className="h-8 w-8" />
					<span className="text-2xl font-bold">Anastacio.js</span>
				</div>
				<nav>
					<ul className="flex space-x-4">
						<li>
							<Link to="/docs" className="text-sm hover:underline">
								Docs
							</Link>
						</li>
						<li>
							<Link to="/learn" className="text-sm hover:underline">
								Learn
							</Link>
						</li>
						<li>
							<Link to="templates" className="text-sm hover:underline">
								Templates
							</Link>
						</li>
						<li>
							<Link to="deploy" className="text-sm hover:underline">
								Deploy
							</Link>
						</li>
					</ul>
				</nav>
			</header>
			<main className="flex-grow flex items-center justify-center">
				<div className="text-center">
					<h1 className="text-6xl font-bold mb-4">404</h1>
					<p className="text-xl mb-8">
						Lo sentimos, la página que buscas no existe.
					</p>
					<Link
						to="/"
						className="inline-flex items-center text-blue-600 hover:underline"
					>
						<ArrowLeft className="mr-2 h-4 w-4" />
						Volver a la página de inicio
					</Link>
				</div>
			</main>
			<footer className="bg-gray-800 text-white py-10">
				<div className="max-w-4xl mx-auto text-center">
					<p>&copy; 2024 Anastacio.js. Todos los derechos reservados.</p>
				</div>
			</footer>
		</div>
	);
}
