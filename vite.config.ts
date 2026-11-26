// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// Never set ssr.external or resolve.external: the Worker has no runtime module resolution, so
// the build fails. Never add compression (compressPublicAssets, vite-plugin-compression):
// hosting already compresses at the edge.
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

// Optional GitHub Pages static export (npm run build:pages). Off for the normal Lovable build.
const PAGES = process.env["GITHUB_PAGES"] === "true";
const PAGES_BASE = "/JacktheGuide/";
const PAGES_ROUTES = ["/", "/about", "/trips", "/plan"];

export default defineConfig(
  PAGES
    ? {
        vite: { base: PAGES_BASE },
        tanstackStart: {
          server: { entry: "server" },
          pages: PAGES_ROUTES.map((path) => ({ path: PAGES_BASE.slice(0, -1) + path })),
          prerender: { enabled: true, autoStaticPathsDiscovery: false, crawlLinks: false },
        },
      }
    : {
        tanstackStart: {
          // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
          // nitro/vite builds from this
          server: { entry: "server" },
        },
      },
);

