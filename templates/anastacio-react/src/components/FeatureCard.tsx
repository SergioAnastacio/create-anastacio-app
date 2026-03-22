// biome-ignore lint/style/useImportType: <explanation>
import React from "react";
interface FeatureCardProps {
	icon: React.ReactNode;
	title: string;
	description: string;
}
export default function FeatureCard({
	icon,
	title,
	description,
}: FeatureCardProps) {
	return (
		<div className="bg-white p-6 rounded-lg shadow-md">
			<div className="flex items-center mb-4">
				{icon}
				<h3 className="text-xl font-semibold ml-4">{title}</h3>
			</div>
			<p>{description}</p>
		</div>
	);
}
