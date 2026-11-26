import { defineConfig } from "vitest/config";

// Node-only tests for the build scripts (no browser setup).
export default defineConfig({ test: { environment: "node", include: ["scripts/**/*.test.ts"] } });

