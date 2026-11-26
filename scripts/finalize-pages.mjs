// Assembles the GitHub Pages site in dist/client from whichever layout the build produced:
//   - dist/client (sandbox build), or .output/public (Nitro preset on external CI runners)
//   - prerendered HTML at the root or nested under JacktheGuide/ (the Vite base)
// Then adds a SPA-safe 404 fallback and .nojekyll, drops Worker-only files, and validates.
import { cpSync, copyFileSync, existsSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { tmpdir } from "node:os";
import { fileURLToPath } from "node:url";

export const PAGES = ["index.html", "about/index.html", "trips/index.html", "plan/index.html"];
const BASE_DIR = "JacktheGuide";

function htmlRoot(dir) {
  if (existsSync(join(dir, "index.html"))) return dir;
  if (existsSync(join(dir, BASE_DIR, "index.html"))) return join(dir, BASE_DIR);
  return null;
}

export function finalizePages(cwd = process.cwd()) {
  const out = resolve(cwd, "dist/client");
  const candidates = [out, resolve(cwd, ".output/public")].filter(existsSync);
  const source = candidates.find((dir) => htmlRoot(dir));
  if (!source) {
    throw new Error(`No prerendered index.html found in: ${candidates.join(", ") || "(no output folders)"}`);
  }
  const pagesDir = htmlRoot(source);

  // Stage in a temp folder so source and destination may overlap.
  const stage = mkdtempSync(join(tmpdir(), "jacktheguide-pages-"));
  cpSync(source, stage, { recursive: true });
  if (pagesDir !== source) {
    rmSync(join(stage, BASE_DIR), { recursive: true, force: true });
    cpSync(pagesDir, stage, { recursive: true });
  }
  rmSync(out, { recursive: true, force: true });
  cpSync(stage, out, { recursive: true });
  rmSync(stage, { recursive: true, force: true });

  for (const page of PAGES) {
    if (!existsSync(join(out, page))) throw new Error(`Missing prerendered page: ${page}`);
  }
  if (!existsSync(join(out, "assets"))) throw new Error("Missing assets folder in dist/client");
  copyFileSync(join(out, "index.html"), join(out, "404.html"));
  writeFileSync(join(out, ".nojekyll"), "");
  rmSync(join(out, "_headers"), { force: true });
  return { source, nested: pagesDir !== source, out };
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const { source, nested } = finalizePages();
  console.log(`GitHub Pages site ready in dist/client (base /${BASE_DIR}/), from ${source}${nested ? ` (nested ${BASE_DIR}/)` : ""}`);
}

