import { resolve } from "node:path";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": resolve(__dirname, "./src"),
      // Next resolves `server-only` itself; under Vitest it is a no-op marker.
      "server-only": resolve(__dirname, "./tests/unit/helpers/server-only.ts"),
    },
  },
  test: {
    environment: "node",
    include: ["tests/unit/**/*.test.{ts,tsx}"],
    testTimeout: 30_000,
    // Vitest 5 clears every mock before each test by default. The route suites assert the
    // rate limiter each module builds once, at import time, so keep Vitest 4's behaviour.
    clearMocks: false,
    coverage: {
      provider: "v8",
      include: ["src/**/*.ts", "src/**/*.tsx"],
      exclude: ["src/**/*.d.ts"],
      thresholds: {
        lines: 80,
        statements: 80,
        functions: 75,
        branches: 75,
        // Per-module floor (plan "Coverage"): the security core is held higher than the rest.
        "src/platform/**": { lines: 90 },
        "src/capabilities/**": { lines: 90 },
        "src/dossier/**": { lines: 90 },
      },
    },
  },
});
