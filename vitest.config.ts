
import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    environment: "jsdom",

    setupFiles: ["./src/test/setup.ts"],

    include: ["src/**/*.{test,spec}.{js,ts,jsx,tsx}"],

    exclude: [
      "node_modules/**",
      "dist/**",
      "actions-runner/**",
      "coverage/**",
    ],

    coverage: {
      provider: "v8",
      include: ["src/**/*.ts", "src/**/*.tsx"],
      exclude: ["src/**/*.test.ts", "src/**/*.test.tsx"],
      reporter: ["text", "html"],
    },
  },
});
