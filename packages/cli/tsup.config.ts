import { writeFile } from "node:fs/promises"
import { resolve } from "node:path"

import { defineConfig } from "tsup"

import * as declarations from "../ui/src/token"
import { createComponentGuide } from "./build/components"
import { createTokenGuide } from "./build/tokens"

export default defineConfig({
  entry: ["src/index.ts"],
  format: ["esm"],
  clean: true,
  sourcemap: false,
  minify: true,
  target: "esnext",
  treeshake: true,
  async onSuccess() {
    const tokens = createTokenGuide(declarations)
    const components = createComponentGuide(resolve("../ui"))
    await Promise.all([
      writeFile("dist/tokens.json", JSON.stringify(tokens, null, 2) + "\n"),
      writeFile("dist/components.json", JSON.stringify(components) + "\n"),
    ])
  },
})
