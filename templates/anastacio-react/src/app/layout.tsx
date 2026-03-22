import Logo from "@components/Logo";
import React from "react";

import { Link, Outlet } from "react-router-dom";

export default function Homelayout() {
	return (
		<>
			<div className="flex min-h-screen flex-col">
				<header className="flex items-center justify-between p-6">
					<div className="flex items-center space-x-4">
						<Logo />
					</div>
					<nav>
						<ul className="flex space-x-4">
							<li>
								<Link to="/docs" className="text-2xl  hover:underline">
									Docs
								</Link>
							</li>
							<li>
								<Link to="/learn" className="text-2xl  hover:underline">
									Learn
								</Link>
							</li>
							<li>
								<Link to="/templates" className="text-2xl  hover:underline">
									Templates
								</Link>
							</li>
							<li>
								<Link to="/deploy" className="text-2xl  hover:underline">
									Deploy
								</Link>
							</li>
						</ul>
					</nav>
				</header>
				<main className="flex-grow">
					<Outlet />
				</main>
				<footer className="bg-gray-800 text-white py-10">
					<div className="max-w-4xl mx-auto text-center">
						<p>&copy; 2024 Anastacio.js. Todos los derechos reservados.</p>
					</div>
				</footer>
			</div>
		</>
	);
}
