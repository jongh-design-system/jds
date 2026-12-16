import { fileURLToPath } from "node:url"

import { defineConfig } from "oxlint"

import base from "./base.ts"

export default defineConfig({
  ...base,
  overrides: [
    {
      files: ["**/*.{js,jsx,ts,tsx,mjs,mts,cjs,cts}"],
      plugins: ["typescript", "react"],
      rules: {
        "react/jsx-key": "error",
        "react/jsx-no-duplicate-props": "error",
        "react/jsx-no-undef": "error",
        "react/jsx-no-target-blank": "error",
        "react/no-children-prop": "error",
        "react/no-danger-with-children": "error",
        "react/no-direct-mutation-state": "error",
        "react/no-unescaped-entities": "error",
        "react/rules-of-hooks": "error",
        "react/exhaustive-deps": "warn",
        "custom/no-direct-use-effect": "error",
        "custom/named-effect-functions": "error",
      },
    },
    {
      files: ["**/*.{ts,tsx}"],
      jsPlugins: [fileURLToPath(import.meta.resolve("./rules/typed.js"))],
      rules: { "typed/no-aria-prop-alias": "error" },
    },
    {
      files: ["**/hooks/**"],
      rules: {
        "custom/no-direct-use-effect": "off",
        "custom/named-effect-functions": "off",
      },
    },
    {
      files: ["**/*.{story,stories}.{ts,tsx,js,jsx,mjs,cjs}"],
      plugins: ["typescript", "react"],
      jsPlugins: [
        fileURLToPath(import.meta.resolve("eslint-plugin-storybook")),
      ],
      rules: {
        "react/rules-of-hooks": "off",
        "storybook/await-interactions": "error",
        "storybook/context-in-play-function": "error",
        "storybook/default-exports": "error",
        "storybook/hierarchy-separator": "warn",
        "storybook/no-redundant-story-name": "warn",
        "storybook/no-renderer-packages": "error",
        "storybook/prefer-pascal-case": "warn",
        "storybook/story-exports": "error",
        "storybook/use-storybook-expect": "error",
        "storybook/use-storybook-testing-library": "error",
      },
    },
  ],
})
