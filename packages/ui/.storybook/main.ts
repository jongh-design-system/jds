// This file has been automatically migrated to valid ESM format by Storybook.
import { createRequire } from "node:module"
import { dirname, join } from "node:path"
import { defineMain } from "@storybook/react-vite/node"
import { runnerImport } from "vite"

const require = createRequire(import.meta.url)

export default defineMain({
  experimental_docgenProvider: (providers = []) => [
    ...providers,
    { moduleSpecifier: join(import.meta.dirname, "docgen.ts") },
  ],
  stories: async () => {
    const {
      module: { tokenDocs },
    } = await runnerImport<typeof import("../build/docs/tokens")>(
      "./build/docs/tokens.ts",
    )
    return [
      ...(await tokenDocs()),
      "../src/**/*.mdx",
      "../src/**/*.stories.@(js|jsx|mjs|ts|tsx)",
    ]
  },
  addons: [
    getAbsolutePath("@storybook/addon-links"),
    getAbsolutePath("@chromatic-com/storybook"),
    getAbsolutePath("@storybook/addon-a11y"),
    getAbsolutePath("@storybook/addon-vitest"),
    getAbsolutePath("@storybook/addon-themes"),
    getAbsolutePath("@storybook/addon-docs"),
  ],
  framework: {
    name: getAbsolutePath("@storybook/react-vite"),
    options: {},
  },
})

function getAbsolutePath(value: string): any {
  return dirname(require.resolve(join(value, "package.json")))
}
