// Abrimos al cliente una conexión WebSocket con el servidor

// biome-ignore lint/style/noUnusedTemplateLiteral: <explanation>
const socket = new WebSocket(`ws://localhost:${process.env.PORT}`);

socket.addEventListener("message", (event) => {
	// Si el mensaje recibido es 'reload', recargar la página
	if (event.data === "reload") {
		window.location.reload();
	}
});
