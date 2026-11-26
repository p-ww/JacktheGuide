import { mkdirSync, mkdtempSync, existsSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { describe, expect, it } from "vitest";
// @ts-expect-error plain ESM script without types
import { finalizePages, PAGES } from "./finalize-pages.mjs";

function write(root: string, rel: string, body = "x") {
  mkdirSync(join(root, rel, ".."), { recursive: true });
  writeFileSync(join(root, rel), body);
}
function fixture(base: string, nested: boolean) {
  const cwd = mkdtempSync(join(tmpdir(), "pages-fixture-"));
  const root = join(cwd, base);
  write(root, "assets/app.js");
  write(root, "favicon.svg");
  write(root, "_headers");
  for (const p of PAGES as string[]) write(root, nested ? `JacktheGuide/${p}` : p, `<html>${p}</html>`);
  return cwd;
}
function check(cwd: string) {
  const out = join(cwd, "dist/client");
  for (const p of PAGES as string[]) expect(readFileSync(join(out, p), "utf8")).toBe(`<html>${p}</html>`);
  expect(existsSync(join(out, "assets/app.js"))).toBe(true);
  expect(existsSync(join(out, "favicon.svg"))).toBe(true);
  expect(existsSync(join(out, "404.html"))).toBe(true);
  expect(existsSync(join(out, ".nojekyll"))).toBe(true);
  expect(existsSync(join(out, "_headers"))).toBe(false);
  expect(existsSync(join(out, "JacktheGuide"))).toBe(false);
}

describe("finalizePages", () => {
  it("handles CI .output/public with HTML nested under JacktheGuide/", () => {
    const cwd = fixture(".output/public", true);
    finalizePages(cwd);
    check(cwd);
  });
  it("handles CI .output/public with HTML at the root", () => {
    const cwd = fixture(".output/public", false);
    finalizePages(cwd);
    check(cwd);
  });
  it("handles sandbox dist/client in place, flat or nested", () => {
    for (const nested of [false, true]) {
      const cwd = fixture("dist/client", nested);
      finalizePages(cwd);
      check(cwd);
    }
  });
  it("fails clearly when a page is missing", () => {
    const cwd = fixture(".output/public", true);
    writeFileSync(join(cwd, ".output/public/JacktheGuide/plan/index.html"), "");
    const broken = mkdtempSync(join(tmpdir(), "pages-broken-"));
    write(join(broken, ".output/public"), "JacktheGuide/index.html");
    write(join(broken, ".output/public"), "assets/a.js");
    expect(() => finalizePages(broken)).toThrow(/Missing prerendered page: about/);
    expect(() => finalizePages(join(broken, "nope"))).toThrow(/No prerendered index.html/);
  });
});

