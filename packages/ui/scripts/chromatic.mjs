import { execFileSync } from "node:child_process"
import { relative, resolve } from "node:path"

import { bundleConfig } from "@pandacss/config"
import { run } from "chromatic/node"

const cwd = process.cwd()
const root = execFileSync("git", ["rev-parse", "--show-toplevel"], {
  encoding: "utf8",
}).trim()
const { path, dependencies } = await bundleConfig({ cwd })

// Panda reads these files when it generates CSS, outside Storybook's module graph.
const externals = [path, ...dependencies]
  .map((file) => relative(root, resolve(cwd, file)).replaceAll("\\", "/"))
  .filter((file) => !file.split("/").includes("node_modules"))

const build = await run({ flags: { externals } })
process.exitCode = build.exitCode ?? 1
