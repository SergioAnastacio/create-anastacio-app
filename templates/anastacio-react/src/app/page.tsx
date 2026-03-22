import React, { useState } from "react";
import { ArrowRight, Code, Database, FileJson, Globe } from "lucide-react";
import { Link } from "react-router-dom";
import FeatureCard from "@components/FeatureCard";

const HomePage = () => {
	const [copied, setCopied] = useState(false);

	const copyCommand = () => {
		navigator.clipboard.writeText("npx create-anastacio-app my-app");
		setCopied(true);
		setTimeout(() => setCopied(false), 2000);
	};

	return (
		<>
			<section className="py-20 text-center">
				<h1 className="text-6xl font-bold mb-4">Bienvenido a Anastacio.js</h1>
				<p className="text-xl mb-8">
					Comienza construyendo aplicaciones web full-stack de alto rendimiento
				</p>
				<div className="flex justify-center mb-8">
					<div className="bg-gray-800 text-white rounded-lg p-4 flex items-center space-x-4">
						<code>npx create-anastacio-app myapp</code>
						<button
							type="button"
							onClick={copyCommand}
							className="bg-white text-black rounded px-2 py-1 text-sm"
						>
							{copied ? "Copiado!" : "Copiar"}
						</button>
					</div>
				</div>
				<Link
					to="/learn-more"
					className="inline-flex items-center text-blue-600 hover:underline"
				>
					Aprende más <ArrowRight className="ml-2 h-4 w-4" />
				</Link>
			</section>
			<section className="py-20 bg-gray-100">
				<div className="max-w-4xl mx-auto">
					<h2 className="text-3xl font-bold mb-8 text-center">
						Características
					</h2>
					<div className="grid grid-cols-1 md:grid-cols-2 gap-8">
						<FeatureCard
							icon={<Globe className="h-8 w-8" />}
							title="Hot Module Replacement"
							description="Recarga automática de módulos sin recargar la página."
						/>
						<FeatureCard
							icon={<Code className="h-8 w-8" />}
							title="Desarrollo Simplificado"
							description="Herramientas intuitivas para un desarrollo rápido y eficiente."
						/>
					</div>
				</div>
			</section>
		</>
	);
};

export default HomePage;
