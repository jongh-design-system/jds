import { readFileSync, statSync } from "node:fs"
import { dirname, join, resolve } from "node:path"

import { Command } from "commander"
import glob from "fast-glob"

import { resolveUiDoc } from "./data"

function readPatterns(directory: string, suffix: string) {
  const files = glob
    .sync(`**/*${suffix}`, {
      cwd: directory,
      onlyFiles: true,
      followSymbolicLinks: false,
      ignore: ["**/node_modules/**"],
    })
    .sort()
  return Object.fromEntries(
    files.map((file) => [
      file.slice(0, -suffix.length),
      readFileSync(join(directory, file), "utf8"),
    ]),
  )
}

export const patternCommand = new Command("pattern")
  .description("화면 조합과 사용자 흐름에 대한 패턴을 조회합니다.")
  .argument("[name]", "목록에 표시된 패턴 경로")
  .option(
    "--project <directory>",
    "해당 프로덕트의 src에 있는 패턴을 조회합니다.",
  )
  .action((name: string | undefined, { project }: { project?: string }) => {
    const directory = project && resolve(project, "src")
    if (
      directory &&
      !statSync(directory, { throwIfNoEntry: false })?.isDirectory()
    )
      return patternCommand.error(
        `프로덕트의 src 디렉터리를 찾을 수 없습니다: ${directory}`,
      )
    const patterns: Record<string, string> = directory
      ? readPatterns(directory, ".pattern.md")
      : readPatterns(join(dirname(resolveUiDoc("index.md")), "patterns"), ".md")
    if (!name) {
      const entries = Object.entries(patterns).map(([key, markdown]) =>
        [key, /^# (.+)$/m.exec(markdown)?.[1]].filter(Boolean).join("  "),
      )
      console.log(entries.join("\n") || "등록된 패턴이 없습니다.")
      return
    }
    if (!Object.hasOwn(patterns, name))
      return patternCommand.error(`알 수 없는 패턴: ${name}`)
    console.log(patterns[name].trimEnd())
  })
