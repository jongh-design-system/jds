import { defineSlotRecipe } from "../../../panda/component"

export const tooltipRecipe = defineSlotRecipe({
  className: "tooltip",
  description: "특정 요소에 대한 짧은 보충 설명을 말풍선으로 표시합니다.",
  bestPractices: {
    do: ["대상의 의미나 기능을 한 문장으로 간결하게 설명합니다."],
    avoid: ["작업을 완료하는 데 필요한 정보를 툴팁에만 표시하지 않습니다."],
  },
  slots: ["content", "arrow"],
  base: {
    content: {
      zIndex: "1001",
      maxW: "[min(20rem,var(--radix-tooltip-content-available-width))]",
      px: "2.5",
      py: "1.5",
      rounded: "r1_5",
      bg: "bg.neutral.inverted",
      color: "fg.neutral.inverted",
      textStyle: "t3.medium",
      wordBreak: "keep-all",
      overflowWrap: "anywhere",
      transformOrigin: "var(--radix-tooltip-content-transform-origin)",
      "@media (prefers-reduced-motion: no-preference)": {
        "&[data-state=instant-open], &[data-state=delayed-open]": {
          animationName: "selectContentShow",
          animationDuration: "d3",
          animationTimingFunction: "enter",
        },
        "&[data-state=closed]": {
          animationName: "selectContentHide",
          animationDuration: "d2",
          animationTimingFunction: "exit",
        },
      },
    },
    arrow: {
      width: "[10px]",
      height: "[4px]",
      fill: "bg.neutral.inverted",
    },
  },
})
