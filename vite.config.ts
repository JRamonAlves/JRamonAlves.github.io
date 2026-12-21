/// <reference types="vitest/config" />
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

/**
 * Build, dev server and test settings.
 *
 * @see https://vite.dev/config/
 * @see https://vitest.dev/config/
 */
export default defineConfig({
  // JRamonAlves.github.io is a user site, so GitHub Pages serves it from the domain root.
  base: "/",
  plugins: [react(), tailwindcss()],
  test: {
    environment: "jsdom",
    setupFiles: ["./src/test/setup.ts"],
    // Every test starts from real implementations, clean storage and a clean URL.
    restoreMocks: true,
    unstubGlobals: true,
    coverage: {
      provider: "v8",
      include: ["src/**/*.{ts,tsx}"],
      exclude: ["src/**/*.test.{ts,tsx}", "src/test/**", "src/main.tsx"],
      thresholds: { statements: 95, branches: 95, functions: 95, lines: 95 },
    },
  },
});
