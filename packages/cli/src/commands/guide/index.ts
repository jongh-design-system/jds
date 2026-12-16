import { Command } from "commander"

import { componentCommand } from "./components"
import { formatPractices, readUiData } from "./data"
import { patternCommand } from "./patterns"
import { tokenGuideSchema } from "./schema"

export const guideCommand = new Command("guide")
  .description("토큰, 컴포넌트, 패턴을 조회합니다.")
  .addCommand(componentCommand)
  .addCommand(patternCommand)
  .argument("[category]", "토큰 카테고리")
  .argument("[section]", "overview, scale, best-practices")
  .option("--theme <name>", "scale에 적용할 테마")
  .action(
    (
      categoryName: string | undefined,
      section: string | undefined,
      options: { theme?: string },
    ) => {
      const guide = readUiData("tokens.json", tokenGuideSchema)
      if (options.theme && section !== "scale") {
        guideCommand.error("--theme은 scale 조회에서 사용할 수 있습니다.")
      }
      if (!categoryName) {
        console.log(Object.keys(guide).join("\n"))
        return
      }
      if (!Object.hasOwn(guide, categoryName)) {
        guideCommand.error(
          `알 수 없는 카테고리 '${categoryName}'. 조회 가능: ${Object.keys(guide).join(", ")}`,
        )
      }
      const category = guide[categoryName]
      const sections = ["overview", "scale"]
      const practices = category["best-practices"]
      if (practices) sections.push("best-practices")
      if (!section) {
        console.log(sections.join("\n"))
        if (category.themes)
          console.log(`themes: ${Object.keys(category.themes).join(", ")}`)
        return
      }
      if (section === "overview") {
        console.log(category.overview)
      } else if (section === "scale") {
        const theme = options.theme
        let scale = category.scale
        if (theme) {
          const variants = category.themes
          if (!variants || !Object.hasOwn(variants, theme)) {
            return guideCommand.error(
              `'${categoryName}'에 '${theme}' 테마가 없습니다.`,
            )
          }
          scale = variants[theme].scale
        }
        console.log(JSON.stringify(scale, null, 2))
      } else if (section === "best-practices" && practices) {
        console.log(formatPractices(practices))
      } else {
        guideCommand.error(
          `'${categoryName}'에서 조회 가능한 섹션: ${sections.join(", ")}`,
        )
      }
    },
  )
