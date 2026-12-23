#!/usr/bin/env node
/**
 * Copies the production web build (../dist) into ./www and syncs it into the
 * Capacitor Android project.
 */
import { execFileSync } from "node:child_process";
import { cpSync, existsSync, rmSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const dist = path.resolve(here, "..", "dist");
const www = path.resolve(here, "www");

if (!existsSync(path.join(dist, "index.html"))) {
  console.error("No web build found in ../dist. Run `npm run build` in the repo root first.");
  process.exit(1);
}

rmSync(www, { recursive: true, force: true });
cpSync(dist, www, { recursive: true });
console.log("Copied ../dist -> ./www");

execFileSync("npx", ["cap", "sync", "android"], { cwd: here, stdio: "inherit" });
