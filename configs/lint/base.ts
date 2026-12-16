import { fileURLToPath } from "node:url"

import { defineConfig } from "oxlint"

export default defineConfig({
  plugins: ["typescript"],
  jsPlugins: [
    fileURLToPath(import.meta.resolve("./rules/index.js")),
    fileURLToPath(import.meta.resolve("eslint-plugin-simple-import-sort")),
  ],
  env: { browser: true, node: true },
  ignorePatterns: ["**/dist/**", "**/.turbo/**"],
  rules: {
    "custom/no-void-call": "error",
    "custom/naming-convention": "error",
    "simple-import-sort/imports": "error",
    "simple-import-sort/exports": "error",
    "typescript/no-explicit-any": "warn",
    "typescript/no-inferrable-types": "warn",
    "typescript/array-type": ["error", { default: "array-simple" }],
    "no-unused-vars": [
      "error",
      { ignoreRestSiblings: true, caughtErrors: "none", args: "after-used" },
    ],
    "prefer-object-has-own": "error",
  },
})
