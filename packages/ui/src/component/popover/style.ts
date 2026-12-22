import { defineSlotRecipe } from "../../../panda/component"

export const popoverRecipe = defineSlotRecipe({
  className: "popover",
  description: "트리거 옆에 입력하거나 선택할 수 있는 패널을 엽니다.",
  bestPractices: {
    do: [
      "트리거의 문구만으로 패널의 용도를 알기 어려울 때는 제목을 붙입니다.",
      "여러 항목을 함께 선택할 때는 선택을 마칠 때까지 패널을 열어 둡니다.",
    ],
    avoid: ["짧은 설명만 보여 줄 때는 Popover 대신 Tooltip을 사용합니다."],
  },
  slots: ["content", "title"],
  base: {
    content: {
      zIndex: "1000",
      maxW: "var(--radix-popover-content-available-width)",
      maxH: "var(--radix-popover-content-available-height)",
      overflow: "auto",
      overscrollBehavior: "contain",
      p: "4",
      rounded: "r1_5",
      borderWidth: "[1px]",
      borderStyle: "solid",
      borderColor: "stroke.neutral.weak",
      boxShadow: "s2",
      bg: "bg.layer.floating",
      color: "fg.neutral",
      transformOrigin: "var(--radix-popover-content-transform-origin)",
      "@media (prefers-reduced-motion: no-preference)": {
        "&[data-state=open]": {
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
    title: {
      mb: "2",
      textStyle: "t5.bold",
      wordBreak: "keep-all",
      overflowWrap: "anywhere",
    },
  },
})
