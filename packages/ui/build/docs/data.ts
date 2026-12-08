import type { BestPracticesSchema } from "../../panda/practices"

export type ScaleEntry = { name: string; value: unknown; description?: string }

export type TokenGuide = Record<
  string,
  {
    overview: string
    scale: ScaleEntry[]
    "best-practices"?: BestPracticesSchema
    themes?: Record<string, { scale: ScaleEntry[] }>
  }
>

export type Prop = {
  type: string
  required: boolean
  options?: string[]
  default?: unknown
}
export type Props = Array<Record<string, Prop>>
export type StoryExample = {
  name: string
  source: string
  code: string
  internalImports?: string[]
}
export type ComponentEntry = {
  overview: string
  props?: Props
  parts?: Record<string, Props>
  slots?: string[]
  "best-practices"?: BestPracticesSchema
  examples?: StoryExample[]
}
export type ComponentGuide = Record<string, ComponentEntry>
