import { copyFileSync, existsSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const distDir = resolve(process.cwd(), "dist");
const indexPath = resolve(distDir, "index.html");
const notFoundPath = resolve(distDir, "404.html");
const noJekyllPath = resolve(distDir, ".nojekyll");

if (!existsSync(indexPath)) {
  throw new Error("dist/index.html not found. Run build before prepare-gh-pages.");
}

copyFileSync(indexPath, notFoundPath);
writeFileSync(noJekyllPath, "");

console.log("Prepared GitHub Pages artifacts: 404.html and .nojekyll");
