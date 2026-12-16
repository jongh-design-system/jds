import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs"
import { tmpdir } from "node:os"
import { join } from "node:path"

import { program } from "commander"
import { afterEach, beforeEach, expect, test, vi } from "vitest"

import { guideCommand } from "@/commands/guide"

let project: string
let docs: string

beforeEach(() => {
  project = mkdtempSync(join(tmpdir(), "jds-guide-"))
  const ui = join(project, "node_modules/@jongh/ui")
  docs = join(ui, "dist/docs")
  mkdirSync(docs, { recursive: true })
  writeFileSync(
    join(ui, "package.json"),
    JSON.stringify({ exports: { "./docs/*": "./dist/docs/*" } }),
  )
  vi.spyOn(process, "cwd").mockReturnValue(project)
  vi.spyOn(program, "error").mockImplementation((message) => {
    throw new Error(message)
  })
})

afterEach(() => {
  vi.restoreAllMocks()
  rmSync(project, { recursive: true, force: true })
})

test("소비자 프로젝트에서 테마 토큰과 컴포넌트 파트의 props를 읽는다", () => {
  const log = vi.spyOn(console, "log").mockImplementation(() => {})
  const scale = [{ name: "brand", value: "#fff", extra: "metadata" }]
  const prop = { type: "string", required: false, default: "sm", extra: 1 }
  writeFileSync(
    join(docs, "tokens.json"),
    JSON.stringify({
      color: { overview: "", scale: [], themes: { blue: { scale } } },
    }),
  )
  writeFileSync(
    join(docs, "components.json"),
    JSON.stringify({
      Select: { overview: "", parts: { Item: [{ size: prop }] } },
    }),
  )

  guideCommand.parse(["color", "scale", "--theme", "blue"], { from: "user" })
  expect(log).toHaveBeenLastCalledWith(JSON.stringify(scale, null, 2))
  guideCommand.parse(["component", "Select.Item", "props"], { from: "user" })
  expect(log).toHaveBeenLastCalledWith(JSON.stringify({ size: prop }, null, 2))
})

test.each([
  {
    file: "tokens.json",
    args: ["color", "overview"],
    data: { color: { overview: {}, scale: [] } },
    field: "color.overview",
  },
  {
    file: "components.json",
    args: ["component", "Button", "examples"],
    data: {
      Button: {
        overview: "",
        examples: [{ name: "Demo", source: "", code: 1 }],
      },
    },
    field: "Button.examples.0.code",
  },
])(
  "$file 형식이 잘못되면 파일과 필드를 알린다",
  ({ file, args, data, field }) => {
    writeFileSync(join(docs, file), JSON.stringify(data))
    expect(() => guideCommand.parse(args, { from: "user" })).toThrow(
      `${file} (${field})`,
    )
  },
)
