// biome-ignore lint/style/useImportType: <explanation>
import React from "react";
import { Link } from "react-router-dom";

interface LearningResourceProps {
	icon: React.ReactNode;
	title: string;
	description: string;
}

export default function LearningResource({
	icon,
	title,
	description,
}: LearningResourceProps) {
	return (
		<div className="bg-white p-6 rounded-lg shadow-md">
			<div className="flex items-center mb-4">
				{icon}
				<h3 className="text-xl font-semibold ml-4">{title}</h3>
			</div>
			<p>{description}</p>
			<Link to="#" className="mt-4 text-blue-600 hover:underline block">
				Explorar
			</Link>
		</div>
	);
}
