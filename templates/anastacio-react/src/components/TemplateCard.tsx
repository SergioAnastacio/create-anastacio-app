// biome-ignore lint/style/useImportType: <explanation>
import React from "react";
import { Link } from "react-router-dom";

interface TemplateCardProps {
	icon: React.ReactNode;
	title: string;
	description: string;
}
export default function TemplateCard({
	icon,
	title,
	description,
}: TemplateCardProps) {
	return (
		<div className="bg-white p-6 rounded-lg shadow-md">
			<div className="flex items-center mb-4">
				{icon}
				<h3 className="text-xl font-semibold ml-4">{title}</h3>
			</div>
			<p className="mb-4">{description}</p>
			<Link to="#" className="text-blue-600 hover:underline">
				Ver Detalles
			</Link>
		</div>
	);
}
