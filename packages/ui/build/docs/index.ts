import { glob, readFile } from "node:fs/promises"
import { join } from "node:path"

import type { BestPracticesSchema } from "../../panda/practices"
import * as declarations from "../../src/token"
import { createComponentGuide } from "./components"
import type { Prop, Props, ScaleEntry } from "./data"
import { createTokenGuide } from "./tokens"

function practices(value?: BestPracticesSchema) {
  if (!value) return []
  return [
    "## Best practices",
    ...Object.entries(value).map(
      ([key, items]) =>
        `### ${key === "do" ? "Do" : "Avoid"}\n\n${items.map((item) => "- " + item).join("\n")}`,
    ),
  ]
}

function scale(entries: ScaleEntry[]) {
  const rows = entries.map(({ name, value, description }) => {
    const literal = typeof value === "string" ? value : JSON.stringify(value)
    return [`\`${name}\``, `\`${literal}\``, description ?? ""]
      .map((cell) => cell.replaceAll("|", "\\|").replaceAll("\n", "<br>"))
      .join(" | ")
  })
  return ["Token | Value | Description", "--- | --- | ---", ...rows].join("\n")
}

function props(branches: Props, markdownProps: ReadonlySet<Prop>) {
  return branches.flatMap((branch, i) => {
    const fields = Object.entries(branch).filter(([, prop]) =>
      markdownProps.has(prop),
    )
    if (!fields.length) return []
    const lines = fields.map(([name, prop]) => {
      const notes = []
      if (prop.options) notes.push(prop.options.join(", "))
      if (prop.default !== undefined)
        notes.push(`기본값 ${JSON.stringify(prop.default)}`)
      const hint = notes.length ? ` // ${notes.join(" · ")}` : ""
      return `  ${JSON.stringify(name)}${prop.required ? "" : "?"}: ${prop.type}${hint}`
    })
    return [
      ...(branches.length > 1 ? [`**조합 ${i + 1}**`] : []),
      ["```ts", "{", ...lines, "}", "```"].join("\n"),
    ]
  })
}

export async function buildDocs(uiRoot: string) {
  const files = new Map<string, string>()
  const index = ["# @jongh/ui", "", "## Tokens", ""]
  function page(path: string, title: string, sections: string[]) {
    files.set(path, [`# ${title}`, ...sections].join("\n\n") + "\n")
    index.push(`- [${title}](./${path})`)
  }
  const tokens = createTokenGuide(declarations)
  files.set("tokens.json", JSON.stringify(tokens))
  for (const [name, token] of Object.entries(tokens)) {
    const sections = [
      "## Overview",
      token.overview,
      ...practices(token["best-practices"]),
      "## Scale",
      scale(token.scale),
    ]
    for (const [theme, values] of Object.entries(token.themes ?? {})) {
      sections.push(`## Theme · ${theme}`, scale(values.scale))
    }
    page(`tokens/${name}.md`, name, sections)
  }
  index.push("", "## Components", "")

  const { components, markdownProps } = createComponentGuide(uiRoot)
  files.set("components.json", JSON.stringify(components))
  for (const [name, component] of Object.entries(components)) {
    const sections = [
      component.overview,
      ...practices(component["best-practices"]),
    ]
    if (component.slots)
      sections.push(
        "## Slots",
        component.slots.map((slot) => `\`${slot}\``).join(", "),
      )
    sections.push("## API", "[전체 TypeScript 선언](../../index.d.ts)")
    if (component.props) sections.push(...props(component.props, markdownProps))
    for (const [part, fields] of Object.entries(component.parts ?? {})) {
      sections.push(`### ${name}.${part}`, ...props(fields, markdownProps))
    }
    if (component.examples?.length) {
      sections.push("## Examples")
      for (const example of component.examples) {
        sections.push(
          `### ${example.name}`,
          ...(example.internalImports?.length
            ? [
                `JDS 저장소에서만 쓰는 모듈 · ${example.internalImports.map((name) => "`" + name + "`").join(", ")}`,
              ]
            : []),
          ["```tsx", example.code, "```"].join("\n"),
        )
      }
    }
    page(`components/${name}.md`, name, sections)
  }
  index.push("", "## Patterns", "")

  const patterns = join(uiRoot, "patterns")
  const paths = await Array.fromAsync(
    glob("**/*.pattern.md", { cwd: patterns }),
  )
  for (const path of paths.sort()) {
    const source = await readFile(join(patterns, path), "utf8")
    const file = "patterns/" + path.replace(/\.pattern\.md$/, ".md")
    files.set(file, source)
    const title = source.split("\n", 1)[0].replace(/^#\s+/, "")
    index.push(`- [${title}](./${file})`)
  }
  files.set("index.md", index.join("\n") + "\n")
  return files
}
