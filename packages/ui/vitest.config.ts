import path from "node:path"

import { storybookTest } from "@storybook/addon-vitest/vitest-plugin"
import { playwright } from "@vitest/browser-playwright"
import { defineConfig } from "vitest/config"

export default defineConfig({
  test: {
    projects: [
      {
        test: {
          name: "unit",
          environment: "node",
          include: ["build/**/*.test.ts"],
        },
      },
      {
        extends: "./vite.config.ts",
        plugins: [
          storybookTest({
            configDir: path.join(import.meta.dirname, ".storybook"),
            storybookScript: "pnpm storybook --ci",
          }),
        ],
        test: {
          name: "browser",
          browser: {
            enabled: true,
            api: {
              host: "127.0.0.1",
              port: 63315,
              strictPort: true,
            },
            instances: [
              { browser: "chromium" },
              { browser: "firefox" },
              { browser: "webkit" },
            ],
            provider: playwright(),
            headless: true,
          },
          // Speed up tests and better match how they run in Storybook itself
          // https://vitest.dev/config/#isolate
          // Consider removing this if you have flaky tests
          isolate: false,
          setupFiles: ["./.storybook/vitest.setup.ts"],
        },
      },
    ],
  },
})
