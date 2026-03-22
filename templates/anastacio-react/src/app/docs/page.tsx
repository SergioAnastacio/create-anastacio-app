import DocSection from "@components/DocSection";
import { Book, Code, FileText, Search } from "lucide-react";
import React from "react";

export default function page() {
	return (
		<>
			<section className="py-20 text-center">
				<h1 className="text-6xl font-bold mb-4">Documentación</h1>
				<p className="text-xl mb-8">Explora nuestra documentación completa</p>
				<div className="max-w-2xl mx-auto">
					<input
						type="text"
						placeholder="Buscar en la documentación..."
						className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
					/>
				</div>
			</section>
			<section className="py-20 bg-gray-100">
				<div className="max-w-4xl mx-auto">
					<h2 className="text-3xl font-bold mb-8 text-center">
						Secciones Principales
					</h2>
					<div className="grid grid-cols-1 md:grid-cols-2 gap-8">
						<DocSection
							icon={<Book className="h-8 w-8" />}
							title="Guía de Inicio"
							description="Comienza con Tu Framework en minutos."
						/>
						<DocSection
							icon={<Code className="h-8 w-8" />}
							title="API de Referencia"
							description="Documentación detallada de todas las APIs."
						/>
						<DocSection
							icon={<FileText className="h-8 w-8" />}
							title="Conceptos"
							description="Aprende los conceptos fundamentales."
						/>
						<DocSection
							icon={<Search className="h-8 w-8" />}
							title="Ejemplos"
							description="Explora ejemplos prácticos y casos de uso."
						/>
					</div>
				</div>
			</section>
		</>
	);
}
