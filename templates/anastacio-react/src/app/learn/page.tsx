import LearningResource from "@components/LearningResource";
import { Award, BookOpen, Users, Video } from "lucide-react";
import React from "react";
import { Link } from "react-router-dom";

export default function learnpage() {
	return (
		<>
			<section className="py-20 text-center">
				<h1 className="text-6xl font-bold mb-4">Aprende Tu Framework</h1>
				<p className="text-xl mb-8">
					Domina el arte de construir aplicaciones modernas
				</p>
				<Link
					to="#"
					className="bg-blue-600 text-white px-6 py-3 rounded-lg text-lg font-semibold hover:bg-blue-700 transition-colors"
				>
					Comenzar a Aprender
				</Link>
			</section>
			<section className="py-20 bg-gray-100">
				<div className="max-w-4xl mx-auto">
					<h2 className="text-3xl font-bold mb-8 text-center">
						Recursos de Aprendizaje
					</h2>
					<div className="grid grid-cols-1 md:grid-cols-2 gap-8">
						<LearningResource
							icon={<BookOpen className="h-8 w-8" />}
							title="Tutoriales Interactivos"
							description="Aprende paso a paso con nuestros tutoriales interactivos."
						/>
						<LearningResource
							icon={<Video className="h-8 w-8" />}
							title="Video Cursos"
							description="Mira nuestros video cursos detallados sobre Tu Framework."
						/>
						<LearningResource
							icon={<Users className="h-8 w-8" />}
							title="Comunidad"
							description="Únete a nuestra comunidad de desarrolladores y aprende juntos."
						/>
						<LearningResource
							icon={<Award className="h-8 w-8" />}
							title="Certificación"
							description="Obtén una certificación oficial en Tu Framework."
						/>
					</div>
				</div>
			</section>
		</>
	);
}
