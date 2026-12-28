import { glob, readFile, writeFile } from "node:fs/promises"

import { type TokenGroupSchema, tokenValues } from "../../panda/token"
import { values as groups } from "../../panda/values"
import { colors } from "../../src/token/color"
import type { ScaleEntry, TokenGuide } from "./data"

function readScale(tree: object, path: string[] = []): ScaleEntry[] {
  if ("value" in tree) {
    const description =
      "description" in tree && typeof tree.description === "string"
        ? tree.description
        : undefined
    return [{ name: path.join("."), value: tree.value, description }]
  }

  const children = Object.entries(tree)
  if (children.every(([key]) => Number.isFinite(Number(key)))) {
    children.sort(([a], [b]) => Number(a) - Number(b))
  }
  return children.flatMap(([key, child]) =>
    readScale(child, key === "DEFAULT" ? path : [...path, key]),
  )
}

export function createTokenGuide(
  declarations: Record<string, TokenGroupSchema>,
): TokenGuide {
  const guide: TokenGuide = {}
  for (const [name, declaration] of Object.entries(declarations)) {
    const { themes } = declaration
    const scale = readScale(tokenValues(declaration))
    const category: TokenGuide[string] = {
      overview: declaration.description,
      scale,
      "best-practices": declaration.bestPractices,
    }
    if (themes) {
      const base = new Map(scale.map((entry) => [entry.name, entry]))
      category.themes = Object.fromEntries(
        Object.entries(themes).map(([theme, tree]) => {
          const entries = new Map(base)
          for (const entry of readScale(tree)) {
            entries.set(entry.name, {
              ...entry,
              description:
                entry.description ?? base.get(entry.name)?.description,
            })
          }
          return [theme, { scale: [...entries.values()] }]
        }),
      )
    }
    guide[name] = category
  }
  return guide
}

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
