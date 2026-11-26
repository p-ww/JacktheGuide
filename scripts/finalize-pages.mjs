// Finishes the GitHub Pages export in dist/client: SPA-safe 404 fallback, no Jekyll, no Worker-only files.
import { copyFileSync, existsSync, rmSync, writeFileSync } from "node:fs";

const out = "dist/client";
for (const page of ["index.html", "about/index.html", "trips/index.html", "plan/index.html"]) {
  if (!existsSync(`${out}/${page}`)) throw new Error(`Missing prerendered page: ${page}`);
}
copyFileSync(`${out}/index.html`, `${out}/404.html`);
writeFileSync(`${out}/.nojekyll`, "");
rmSync(`${out}/_headers`, { force: true });
console.log("GitHub Pages site ready in dist/client (base /JacktheGuide/)");

