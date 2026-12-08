import { execFileSync } from "node:child_process"
import { cp, mkdtemp, readFile, writeFile } from "node:fs/promises"
import { createRequire } from "node:module"
import { tmpdir } from "node:os"
import { join } from "node:path"
import { parseArgs } from "node:util"

const here = import.meta.dirname
const root = join(here, "../..")
const require = createRequire(import.meta.url)

export async function prepareProject(project, version) {
  await cp(join(here, "starter"), project, { recursive: true })
  await cp(join(here, "task.md"), join(project, "TASK.md"))
  const dependencies = {}
  for (const name of [
    "react",
    "react-dom",
    "@types/react",
    "@types/react-dom",
    "@types/node",
    "typescript",
    "vite",
  ]) {
    dependencies[name] = JSON.parse(
      await readFile(require.resolve(name + "/package.json"), "utf8"),
    ).version
  }
  if (version) {
    dependencies["@jongh/ui"] = version
  } else {
    execFileSync(
      "pnpm",
      ["--filter", "@jongh/ui", "pack", "--out", join(project, "ui.tgz")],
      {
        cwd: root,
        stdio: "pipe",
      },
    )
    dependencies["@jongh/ui"] = "file:./ui.tgz"
  }
  await writeFile(
    join(project, "package.json"),
    JSON.stringify(
      {
        name: "jds-evaluation-task",
        private: true,
        type: "module",
        scripts: {
          dev: "vite",
          check: "tsc",
          build: "tsc && vite build",
        },
        dependencies,
      },
      null,
      2,
    ),
  )
  execFileSync("npm", ["install", "--no-audit", "--no-fund"], {
    cwd: project,
    stdio: "inherit",
  })
}

if (import.meta.main) {
  const { values } = parseArgs({ options: { version: { type: "string" } } })
  const project = await mkdtemp(join(tmpdir(), "jds-task-"))
  await prepareProject(project, values.version)
  console.log(project)
}
