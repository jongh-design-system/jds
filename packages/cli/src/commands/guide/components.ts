import { readFileSync } from "node:fs"

import { Command } from "commander"

import { formatPractices } from "./data"

export type Prop = {
  type: string
  required: boolean
  options?: string[]
  default?: unknown
}
export type Props = Array<Record<string, Prop>>
export type StoryExample = { name: string; source: string; code: string }
export type ComponentEntry = {
  overview: string
  props?: Props
  parts?: Record<string, Props>
  slots?: string[]
  "best-practices"?: Record<string, string[]>
  examples?: StoryExample[]
}
export type ComponentGuide = Record<string, ComponentEntry>

function publicProps(props: Props) {
  return props.length === 1 ? props[0] : props
}

export const componentCommand = new Command("component")
  .description("공개 컴포넌트의 가이드와 API를 조회합니다.")
  .argument("[name]", "컴포넌트 이름 또는 Select.Item 같은 공개 항목")
  .argument(
    "[section]",
    "overview, props, parts, slots, best-practices, examples",
  )
  .action((name?: string, section?: string) => {
    const guide: ComponentGuide = JSON.parse(
      readFileSync(new URL("./components.json", import.meta.url), "utf8"),
    )
    if (!name) {
      console.log(Object.keys(guide).join("\n"))
      return
    }
    const [component, part, ...rest] = name.split(".")
    if (!Object.hasOwn(guide, component)) {
      return componentCommand.error(`알 수 없는 컴포넌트 '${name}'`)
    }
    const entry = guide[component]
    if (part !== undefined) {
      if (rest.length || !entry.parts || !Object.hasOwn(entry.parts, part)) {
        return componentCommand.error(`공개 항목 '${name}'을 찾을 수 없습니다.`)
      }
      if (section && section !== "props")
        return componentCommand.error(
          `'${name}'에서 조회할 수 있는 섹션은 props입니다.`,
        )
      console.log(JSON.stringify(publicProps(entry.parts[part]), null, 2))
      return
    }
    const sections = Object.keys(entry)
    if (entry.parts) sections.push("props")
    if (!section) {
      console.log(sections.join("\n"))
      return
    }
    if (section === "props") {
      const props = entry.props
        ? publicProps(entry.props)
        : Object.fromEntries(
            Object.entries(entry.parts ?? {}).map(([key, value]) => [
              key,
              publicProps(value),
            ]),
          )
      console.log(JSON.stringify(props, null, 2))
    } else if (section === "parts" && entry.parts) {
      console.log(
        Object.keys(entry.parts)
          .map((key) => `${component}.${key}`)
          .join("\n"),
      )
    } else if (section === "overview") {
      console.log(entry.overview)
    } else if (section === "slots" && entry.slots) {
      console.log(entry.slots.join("\n"))
    } else if (section === "examples" && entry.examples) {
      console.log(
        entry.examples
          .map(
            (ex) =>
              `### ${ex.name}\n\n${ex.source}\n\n\`\`\`tsx\n${ex.code}\n\`\`\``,
          )
          .join("\n\n"),
      )
    } else if (section === "best-practices" && entry["best-practices"]) {
      console.log(formatPractices(entry["best-practices"]))
    } else {
      componentCommand.error(
        `'${name}'에서 조회 가능한 섹션: ${sections.join(", ")}`,
      )
    }
  })
