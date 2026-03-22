import { LayoutDashboard } from "lucide-react";
import React from "react";
import { Link } from "react-router-dom";

export default function Logo() {
	return (
		<>
			<Link to="/" className="flex  ">
				<LayoutDashboard className="h-12 w-12 mx-auto" />
				<span className="text-5xl font-bold">Anastacio.js</span>
			</Link>
		</>
	);
}
