import { copyFileSync, existsSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const publicDir = join(process.cwd(), ".output", "public");

function findShellHtml() {
  const candidates = ["index.html", "_shell.html", "404.html"];
  for (const name of candidates) {
    const path = join(publicDir, name);
    if (existsSync(path)) return path;
  }
  return null;
}

if (!existsSync(publicDir)) {
  console.error(`Missing build output: ${publicDir}`);
  process.exit(1);
}

const shell = findShellHtml();
if (!shell) {
  console.error("No index/_shell HTML found in .output/public");
  console.error("Contents:", readdirSync(publicDir).join(", "));
  process.exit(1);
}

const indexPath = join(publicDir, "index.html");
const notFoundPath = join(publicDir, "404.html");

if (shell !== indexPath) {
  copyFileSync(shell, indexPath);
}
copyFileSync(indexPath, notFoundPath);

// Ensure GitHub Pages doesn't run Jekyll processing on the deploy folder.
writeFileSync(join(publicDir, ".nojekyll"), "");

console.log(`Prepared GitHub Pages output from ${shell}`);
console.log(`  → ${indexPath}`);
console.log(`  → ${notFoundPath}`);
console.log(`  → ${join(publicDir, ".nojekyll")}`);
