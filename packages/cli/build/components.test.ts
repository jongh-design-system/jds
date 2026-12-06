import { resolve } from "node:path"

import { beforeAll, expect, it } from "vitest"

import type { ComponentGuide } from "../src/commands/guide/components"
import { createComponentGuide } from "./components"

let guide: ComponentGuide
beforeAll(() => {
  guide = createComponentGuide(resolve("../ui"))
}, 30000)

it("reads the public props and the defaults declared by Panda", () => {
  expect(guide.Button.props?.[0].variant).toMatchObject({
    options: expect.arrayContaining(["primary", "secondary", "destructive"]),
    default: "primary",
  })
  expect(guide.Checkbox.props?.[0].onCheckedChange.type).toContain(
    "checked: boolean",
  )
  expect(guide.TextField.props?.[0].id.required).toBe(true)
  const modes = guide.Calendar.parts?.Root.map((props) => props.type?.type)
  expect(modes).toEqual(expect.arrayContaining(['"single"', '"range"']))
})

it("keeps style slots separate from publicly exported JSX components", () => {
  expect(guide.Checkbox.slots).toContain("input")
  expect(guide.Checkbox.parts).toBeUndefined()
  expect(guide.Select.parts?.Item[0].value).toMatchObject({
    required: true,
    type: "string",
  })
  expect(guide.Select.parts).not.toHaveProperty("itemIndicator")
  expect(guide.Select.slots).toContain("itemIndicator")
  expect(guide.Accordion.parts).toHaveProperty("Root")
  expect(guide.Box.overview).not.toEqual(guide.HStack.overview)
})

it("reads examples from Storybook and includes the JSX dependencies without the play tests", () => {
  const select = guide.Select.examples?.find(
    (example) => example.name === "Primary",
  )
  expect(select?.code).toContain('import { Select } from "@jongh/ui"')
  expect(select?.code).toContain("const arr = Array.from")
  expect(select?.code).toContain("<Select.Item ")
  expect(
    guide.Button.examples?.find((ex) => ex.name === "Primary")?.code,
  ).not.toContain("play:")
  expect(guide.Button.examples?.map((example) => example.source)).not.toContain(
    "src/stories/checkbox.stories.tsx",
  )
})
