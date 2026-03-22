#!/usr/bin/env node

import { execSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import inquirer from "inquirer";

// Obtener la ruta del directorio actual
const __filename = fileURLToPath(import.meta.url);
// Obtener la ruta del directorio del script
const __dirname = path.dirname(__filename);
// Función para copiar recursivamente un directorio
function copyRecursiveSync(src, dest) {
	const exists = fs.existsSync(src);
	const stats = exists && fs.statSync(src);
	const isDirectory = exists && stats.isDirectory();
	if (isDirectory) {
		fs.mkdirSync(dest, { recursive: true });
		for (const childItemName of fs.readdirSync(src)) {
			copyRecursiveSync(
				path.join(src, childItemName),
				path.join(dest, childItemName),
			);
		}
	} else {
		fs.copyFileSync(src, dest);
	}
}

async function createApp(appName) {
	// Obtener la ruta absoluta del directorio de la aplicación
	const targetPath = path.resolve(process.cwd(), appName);
	// Verificar si el directorio ya existe
	if (fs.existsSync(targetPath)) {
		console.error(`Error: Directory ${appName} already exists.`);
		process.exit(1);
	}

	// Seleccionar el template a utilizar
	const { template } = await inquirer.prompt([
		{
			type: "list",
			name: "template",
			message: "Select a template to use:",
			choices: ["anastacio-vanilla", "anastacio-react"],
		},
	]);

	const templatePath = path.resolve(__dirname, `../templates/${template}`);

	copyRecursiveSync(templatePath, targetPath);

	// Renombrar gitignore.template a .gitignore si existe
	const gitignorePath = path.join(targetPath, "gitignore.template");
	if (fs.existsSync(gitignorePath)) {
		fs.renameSync(gitignorePath, path.join(targetPath, ".gitignore"));
	}

	// Renombrar tsconfig.json.template a tsconfig.json si existe
	const tsconfigPath = path.join(targetPath, "tsconfig.json.template");
	if (fs.existsSync(tsconfigPath)) {
		fs.renameSync(tsconfigPath, path.join(targetPath, "tsconfig.json"));
	}

	console.log(
		`Project ${appName} created successfully using the ${template} template.`,
	);
	console.log("Creating package.json...");

	// Crear el archivo package.json
	const packageJson = {
		name: appName,
		version: "1.0.0",
		main: "index.js",
		scripts: {
			dev: "anastacio dev",
			build: "anastacio build",
			testunit: "anastacio testunit",
			teste2e: "anastacio teste2e",
			lint: "anastacio lint",
			formatter: "anastacio formatter",
			start: "anastacio start",
		},
		keywords: [],
		author: "",
		license: "ISC",
		description: "",
		dependencies: {
			"anastacio-beta": "^0.0.51",
			"@biomejs/biome": "latest",
			colors: "^1.4.0",
			cssnano: "^7.0.6",
			express: "^4.21.1",
			"lucide-react": "^0.454.0",
			oxlint: "latest",
			"react-router-dom": "^6.27.0",
		},
		devDependencies: {
			"@types/react": "^18.3.12",
			"@types/react-dom": "^18.3.1",
			autoprefixer: "^10.4.20",
			postcss: "^8.4.47",
			react: "^18.3.1",
			"react-dom": "^18.3.1",
			tailwindcss: "^3.4.14",
			typescript: "^5.6.3",
		},
	};

	const dependenciesToAsk = ["colors"];
	// Preguntar al usuario si desea incluir las dependencias
	for (const dep of dependenciesToAsk) {
		const answer = await inquirer.prompt([
			{
				type: "confirm",
				name: "include",
				message: `Do you want to include ${dep}?`,
				default: true, // Ponemos el default en true para mayor comodidad
			},
		]);
		// agregamos las dependencias que quiere el usuario al package.json
		if (answer.include) {
			packageJson.dependencies[dep] = "latest";
		}
	}

	// Escribir el archivo package.json
	fs.writeFileSync(
		path.join(targetPath, "package.json"),
		JSON.stringify(packageJson, null, 2),
	);

	// Preguntar al usuario si desea agregar un repositorio remoto
	const { remoteUrl } = await inquirer.prompt([
		{
			type: "input",
			name: "remoteUrl",
			message: "Enter the remote repository URL (leave blank to skip):",
		},
	]);

	// Instalar las dependencias
	console.log("Installing dependencies...");
	execSync("npm install", { cwd: targetPath, stdio: "inherit" });
	console.log("Dependencies installed.");

	console.log("Initializing git repository...");

	// Iniciamos el repo / aderimos los archivos / hacemos el primer commit / si tenemos la url del origen empujamos
	execSync("git init", { cwd: targetPath, stdio: "inherit" }); // Inicializamos el repositorio git
	execSync("git add .", { cwd: targetPath, stdio: "inherit" }); // Agregamos todos los archivos
	execSync('git commit -m "Initial commit"', {
		cwd: targetPath,
		stdio: "inherit",
	}); // Realizamos el primer commit
	execSync("git branch -M main", { cwd: targetPath, stdio: "inherit" }); // Renombramos la rama master a main
	if (remoteUrl) {
		execSync(`git remote add origin ${remoteUrl}`, {
			cwd: targetPath,
			stdio: "inherit",
		}); // Agregamos el origen
		execSync("git push -u origin main", { cwd: targetPath, stdio: "inherit" }); // Empujamos los cambios al origen
	}
	console.log("Git repository initialized.");

	console.log("To get started, run:");
	console.log(`cd ${appName}`);
	console.log("npm start");
	// Mostrar mensaje de que se divierta codificando :D!
	console.log("Happy Coding!");
}

// Obtener el nombre de la aplicación desde los argumentos de la línea de comandos
const appName = process.argv[2];
if (!appName) {
	console.error("Error: Please provide a name for your app.");
	process.exit(1);
}

createApp(appName);
