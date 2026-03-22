import React, { Component } from "react";

class ErrorProneComponent extends Component {
	componentDidMount() {
		// Simula un error en el método del ciclo de vida
		throw new Error("Error intencional en componentDidMount");
	}

	render() {
		return <div>Este componente lanzará un error al montarse.</div>;
	}
}

export default ErrorProneComponent;
