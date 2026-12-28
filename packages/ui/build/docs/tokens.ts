import { glob, readFile, writeFile } from "node:fs/promises"

import { values as groups } from "../../panda/values"
import { colors } from "../../src/token/color"

function tokenList(name: string) {
  if (!Object.hasOwn(groups, name)) {
    throw new Error(`Unknown token group: ${name}`)
  }

  const tokens = new Map<string, string>()

  function collect(tree: object, path: string[]) {
    if ("value" in tree) {
      const key = path.join(".")
      if ("description" in tree && typeof tree.description === "string") {
        tokens.set(key, tree.description)
      } else if (!tokens.has(key)) {
        tokens.set(key, "")
      }
      return
    }

    const entries = Object.entries(tree)
    if (entries.every(([key]) => Number.isFinite(Number(key)))) {
      entries.sort(([a], [b]) => Number(a) - Number(b))
    }
    for (const [key, child] of entries) {
      collect(child, key === "DEFAULT" ? path : [...path, key])
    }
  }

  collect(groups[name as keyof typeof groups], [])
  if (name === "colors") {
    for (const theme of Object.values(colors.themes)) collect(theme, [])
  }

  return Array.from(
    tokens,
    ([key, description]) =>
      `- \`${key}\`${description ? " — " + description : ""}`,
  ).join("\n")
}

// Storybook stores the MDX source in its manifest, before evaluating JSX.
export async function tokenDocs() {
  const paths = []
  for await (const file of glob("docs/**/*.mdx", {
    exclude: ["**/*.generated.mdx"],
  })) {
    const source = await readFile(file, "utf8")
    const content = source.replace(
      /^\{\/\* @tokens (\w+) \*\/\}$/gm,
      (_, name) => tokenList(name),
    )
    const target = file.replace(/\.mdx$/, ".generated.mdx")
    if (content !== (await readFile(target, "utf8").catch(() => null))) {
      await writeFile(target, content)
    }
    paths.push("../" + target)
  }
  return paths
}
