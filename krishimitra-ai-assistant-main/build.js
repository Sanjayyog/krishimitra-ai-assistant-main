#!/usr/bin/env node
/**
 * Builds the real KrishiMitra AI app, which lives one level up.
 *
 * This folder exists only because a Vercel project's Root Directory may still be
 * set to "krishimitra-ai-assistant-main" from before the repo was flattened.
 * Vercel runs this script with that folder as the working directory; the app
 * itself (package.json, src/, public/, vite.config.ts) is in the parent folder.
 *
 * The script installs the parent dependencies when they are missing (Vercel's
 * install step runs inside this folder, where there is nothing to install) and
 * then runs the parent's normal `npm run build`, writing the output back into
 * this folder so Vercel's "dist" output directory resolves.
 */
const { execSync } = require("node:child_process");
const { existsSync } = require("node:fs");
const path = require("node:path");

const wrapperDir = __dirname;
const repoRoot = path.resolve(wrapperDir, "..");
const outDir = path.join(wrapperDir, "dist");

function run(command) {
  execSync(command, { cwd: repoRoot, stdio: "inherit", shell: true });
}

if (!existsSync(path.join(repoRoot, "package.json"))) {
  console.error(
    "KrishiMitra AI: the app is not one level above this folder. If Vercel's " +
      '"Include source files outside of the Root Directory in the Build Step" ' +
      "option is turned off, enable it or set the Root Directory to ./ instead.",
  );
  process.exit(1);
}

const viteBin = path.join(repoRoot, "node_modules", "vite", "bin", "vite.js");
if (!existsSync(viteBin)) {
  console.log("Installing the app dependencies from package-lock.json…");
  run("npm ci --no-audit --no-fund");
}

// The parent build script is "tsc -b && vite build", so the extra --outDir
// argument reaches vite build and resolves against the parent (vite root).
run(
  `npm run build -- --outDir ${JSON.stringify(
    path.relative(repoRoot, outDir).split(path.sep).join("/"),
  )}`,
);

if (!existsSync(path.join(outDir, "index.html"))) {
  console.error(`KrishiMitra AI: build finished without ${outDir}/index.html.`);
  process.exit(1);
}

console.log(`KrishiMitra AI built into ${outDir}`);
