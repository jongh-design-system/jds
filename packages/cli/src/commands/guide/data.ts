import { readFileSync } from "node:fs"

export type ScaleEntry = { name: string; value: unknown; description?: string }

export type TokenGuide = Record<
  string,
  {
    overview: string
    scale: ScaleEntry[]
    "best-practices"?: Record<string, string[]>
    themes?: Record<string, { scale: ScaleEntry[] }>
  }
>

export function readTokenGuide(): TokenGuide {
  return JSON.parse(
    readFileSync(new URL("./tokens.json", import.meta.url), "utf8"),
  )
}

export function formatPractices(practices: Record<string, string[]>) {
  return Object.entries(practices)
    .map(
      ([key, items]) =>
        `### ${key}\n\n${items.map((item) => `- ${item}`).join("\n")}`,
    )
    .join("\n\n")
}
