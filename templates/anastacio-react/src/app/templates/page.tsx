import TemplateCard from "@components/TemplateCard";
import { Briefcase, Globe, Layout, ShoppingCart } from "lucide-react";
import React from "react";

export default function page() {
	return (
		<>
			<section className="py-20 text-center">
				<h1 className="text-6xl font-bold mb-4">Plantillas</h1>
				<p className="text-xl mb-8">
					Comienza rápidamente con nuestras plantillas prediseñadas
				</p>
				<div className="max-w-2xl mx-auto">
					<input
						type="text"
						placeholder="Buscar plantillas..."
						className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
					/>
				</div>
			</section>
			<section className="py-20 bg-gray-100">
				<div className="max-w-6xl mx-auto">
					<h2 className="text-3xl font-bold mb-8 text-center">
						Plantillas Populares
					</h2>
					<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
						<TemplateCard
							icon={<Layout className="h-8 w-8" />}
							title="Blog Personal"
							description="Plantilla perfecta para tu blog personal."
						/>
						<TemplateCard
							icon={<ShoppingCart className="h-8 w-8" />}
							title="E-commerce"
							description="Comienza tu tienda en línea con esta plantilla."
						/>
						<TemplateCard
							icon={<Globe className="h-8 w-8" />}
							title="Sitio Corporativo"
							description="Impresiona a tus clientes con este diseño profesional."
						/>
						<TemplateCard
							icon={<Briefcase className="h-8 w-8" />}
							title="Portafolio"
							description="Muestra tus proyectos con estilo."
						/>
						<TemplateCard
							icon={<Layout className="h-8 w-8" />}
							title="Landing Page"
							description="Perfecta para promocionar tu producto o servicio."
						/>
						<TemplateCard
							icon={<Layout className="h-8 w-8" />}
							title="Dashboard"
							description="Panel de control completo para tu aplicación."
						/>
					</div>
				</div>
			</section>
		</>
	);
}
