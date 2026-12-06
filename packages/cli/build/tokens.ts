import { type TokenGroupSchema, tokenValues } from "../../ui/panda/token"
import type { ScaleEntry, TokenGuide } from "../src/commands/guide/data"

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
