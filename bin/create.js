#!/usr/bin/env node

import { execSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import inquirer from "inquirer";

const DEFAULT_ANASTACIO_VERSION = "0.0.54";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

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

async function createApp(appName, options = {}) {
	const targetPath = path.resolve(process.cwd(), appName);
	if (fs.existsSync(targetPath)) {
		console.error(`Error: Directory ${appName} already exists.`);
		process.exit(1);
	}

	const { template } = await inquirer.prompt([
		{
			type: "list",
			name: "template",
			message: "Select a template to use:",
			choices: ["anastacio-vanilla", "anastacio-react"],
		},
	]);

	const anastacioVersion = await resolveAnastacioVersion(
		options.anastacioVersion,
	);
	const templatePath = path.resolve(__dirname, `../templates/${template}`);

	copyRecursiveSync(templatePath, targetPath);
	renameTemplateFile(targetPath, "gitignore.template", ".gitignore");
	renameTemplateFile(targetPath, "tsconfig.json.template", "tsconfig.json");

	console.log(
		`Project ${appName} created successfully using the ${template} template.`,
	);
	console.log(`Using anastacio-beta@^${anastacioVersion}`);
	console.log("Creating package.json...");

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
			"anastacio-beta": `^${anastacioVersion}`,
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

	for (const dep of ["colors"]) {
		const answer = await inquirer.prompt([
			{
				type: "confirm",
				name: "include",
				message: `Do you want to include ${dep}?`,
				default: true,
			},
		]);
		if (answer.include) {
			packageJson.dependencies[dep] = "latest";
		}
	}

	fs.writeFileSync(
		path.join(targetPath, "package.json"),
		JSON.stringify(packageJson, null, 2),
	);

	const { remoteUrl } = await inquirer.prompt([
		{
			type: "input",
			name: "remoteUrl",
			message: "Enter the remote repository URL (leave blank to skip):",
		},
	]);

	console.log("Installing dependencies...");
	execSync("npm install", { cwd: targetPath, stdio: "inherit" });
	console.log("Dependencies installed.");

	console.log("Initializing git repository...");
	execSync("git init", { cwd: targetPath, stdio: "inherit" });
	execSync("git add .", { cwd: targetPath, stdio: "inherit" });
	execSync('git commit -m "Initial commit"', {
		cwd: targetPath,
		stdio: "inherit",
	});
	execSync("git branch -M main", { cwd: targetPath, stdio: "inherit" });
	if (remoteUrl) {
		execSync(`git remote add origin ${remoteUrl}`, {
			cwd: targetPath,
			stdio: "inherit",
		});
		execSync("git push -u origin main", { cwd: targetPath, stdio: "inherit" });
	}
	console.log("Git repository initialized.");

	console.log("To get started, run:");
	console.log(`cd ${appName}`);
	console.log("npm start");
	console.log("Happy Coding!");
}

async function resolveAnastacioVersion(cliVersion) {
	if (cliVersion && cliVersion !== "latest") {
		return cliVersion;
	}

	const detectedVersion = getLatestPublishedAnastacioVersion();
	const defaultVersion = detectedVersion ?? DEFAULT_ANASTACIO_VERSION;

	if (cliVersion === "latest") {
		return defaultVersion;
	}

	const { shouldUseLatest } = await inquirer.prompt([
		{
			type: "confirm",
			name: "shouldUseLatest",
			message: `Use detected latest anastacio-beta version (${defaultVersion})?`,
			default: true,
		},
	]);

	if (shouldUseLatest) {
		return defaultVersion;
	}

	const { manualVersion } = await inquirer.prompt([
		{
			type: "input",
			name: "manualVersion",
			message: "Enter the Anastacio version to use:",
			default: defaultVersion,
			validate(value) {
				return value.trim().length > 0 || "Please enter a version.";
			},
		},
	]);

	return manualVersion.trim();
}

function getLatestPublishedAnastacioVersion() {
	try {
		return execSync("npm view anastacio-beta version --json", {
			encoding: "utf8",
			stdio: ["ignore", "pipe", "ignore"],
		})
			.trim()
			.replace(/^"|"$/g, "");
	} catch {
		console.warn(
			`Warning: unable to detect the latest anastacio-beta version. Falling back to ${DEFAULT_ANASTACIO_VERSION}.`,
		);
		return null;
	}
}

function renameTemplateFile(targetPath, sourceName, destinationName) {
	const sourcePath = path.join(targetPath, sourceName);
	if (fs.existsSync(sourcePath)) {
		fs.renameSync(sourcePath, path.join(targetPath, destinationName));
	}
}

function parseCliOptions(argv) {
	const options = {};
	for (let index = 0; index < argv.length; index += 1) {
		const current = argv[index];
		if (current === "--anastacio-version") {
			options.anastacioVersion = argv[index + 1];
			index += 1;
		}
	}
	return options;
}

const appName = process.argv[2];
if (!appName || appName.startsWith("--")) {
	console.error("Error: Please provide a name for your app.");
	process.exit(1);
}

createApp(appName, parseCliOptions(process.argv.slice(3)));
