import { readFileSync } from "node:fs"
import { createRequire } from "node:module"
import { join } from "node:path"

import { program } from "commander"

import type { ComponentGuide, TokenGuide } from "../../../../ui/build/docs/data"

export function resolveUiDoc(file: string) {
  const fromProject = createRequire(join(process.cwd(), "package.json"))
  try {
    return fromProject.resolve(`@jongh/ui/docs/${file}`)
  } catch (error) {
    const { code } = error as NodeJS.ErrnoException
    if (code !== "MODULE_NOT_FOUND" && code !== "ERR_PACKAGE_PATH_NOT_EXPORTED")
      throw error
    return program.error(
      `현재 프로젝트에서 @jongh/ui/docs/${file}을 찾을 수 없습니다. 이 문서가 포함된 @jongh/ui 버전을 설치하세요.`,
    )
  }
}

type UiData = { "tokens.json": TokenGuide; "components.json": ComponentGuide }

export function readUiData<File extends keyof UiData>(
  file: File,
): UiData[File] {
  return JSON.parse(readFileSync(resolveUiDoc(file), "utf8"))
}

export function formatPractices(practices: Record<string, string[]>) {
  return Object.entries(practices)
    .map(
      ([key, items]) =>
        `### ${key}\n\n${items.map((item) => `- ${item}`).join("\n")}`,
    )
    .join("\n\n")
}
