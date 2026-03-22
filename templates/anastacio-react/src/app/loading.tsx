import React from "react";
import { LayoutDashboard } from "lucide-react";
import { Link } from "react-router-dom";

export default function Loading() {
	return (
		<div className="flex min-h-screen flex-col">
			<header className="flex items-center justify-between p-6">
				<div className="flex items-center space-x-4">
					<LayoutDashboard className="h-8 w-8" />
					<span className="text-2xl font-bold">Tu Framework</span>
				</div>
				<nav>
					<ul className="flex space-x-4">
						<li>
							<Link to="#" className="text-sm hover:underline">
								Docs
							</Link>
						</li>
						<li>
							<Link to="#" className="text-sm hover:underline">
								Learn
							</Link>
						</li>
						<li>
							<Link to="#" className="text-sm hover:underline">
								Templates
							</Link>
						</li>
						<li>
							<Link to="#" className="text-sm hover:underline">
								Deploy
							</Link>
						</li>
					</ul>
				</nav>
			</header>
			<main className="flex-grow flex items-center justify-center">
				<div className="text-center">
					<div className="inline-block animate-spin rounded-full h-32 w-32 border-t-2 border-b-2 border-gray-900" />
					<p className="mt-4 text-xl">Cargando...</p>
				</div>
			</main>
			<footer className="bg-gray-800 text-white py-10">
				<div className="max-w-4xl mx-auto text-center">
					<p>&copy; 2023 Tu Framework. Todos los derechos reservados.</p>
				</div>
			</footer>
		</div>
	);
}
