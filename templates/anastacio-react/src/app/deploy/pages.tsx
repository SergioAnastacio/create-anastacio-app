import FeatureCard from "@components/FeatureCard";
import { Rocket, Server, Shield, Zap } from "lucide-react";
import React from "react";
import { Link } from "react-router-dom";

export default function deploypages() {
	return (
		<>
			<section className="py-20 text-center">
				<h1 className="text-6xl font-bold mb-4">Despliega con Confianza</h1>
				<p className="text-xl mb-8">
					Lleva tu aplicación al mundo con un solo comando.
				</p>
			</section>
			<section className="py-20 bg-gray-100">
				<div className="max-w-4xl mx-auto">
					<h2 className="text-3xl font-bold mb-8 text-center">
						Características de Despliegue
					</h2>
					<div className="grid grid-cols-1 md:grid-cols-2 gap-8">
						<FeatureCard
							icon={<Rocket className="h-8 w-8" />}
							title="Despliegue Instantáneo"
							description="Despliega tu aplicación en segundos con nuestra plataforma optimizada."
						/>
						<FeatureCard
							icon={<Zap className="h-8 w-8" />}
							title="Rendimiento Optimizado"
							description="SSR y optimización de imágenes para una carga rápida y eficiente."
						/>
					</div>
				</div>
			</section>
		</>
	);
}
