import { defineSlotRecipe } from "../../../panda/component"

export const tabsRecipe = defineSlotRecipe({
  className: "tabs",
  description:
    "같은 영역에 여러 패널을 두고 선택한 탭에 해당하는 내용을 표시합니다.",
  bestPractices: {
    do: ["각 Tabs.Trigger와 대응하는 Tabs.Content에 같은 value를 지정합니다."],
  },
  slots: ["root", "list", "trigger", "indicator", "content"],
  base: {
    list: {
      position: "relative",
      display: "flex",
      minH: "[2.5rem]",
      alignItems: "center",
      overflowX: "auto",
      bg: "bg.layer",
      borderBottomWidth: "[1px]",
      borderColor: "stroke.neutral.muted",
      scrollbarWidth: "[none]",

      "&::-webkit-scrollbar": {
        display: "none",
      },
    },
    trigger: {
      position: "relative",
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      minH: "[2.5rem]",
      whiteSpace: "nowrap",
      px: "2.5",
      py: "2.5",
      color: "fg.neutral.subtle",
      textStyle: "t4.bold",
      outline: "2px solid transparent",
      outlineOffset: "[-2px]",
      transitionProperty: "[outline-color]",
      transitionDuration: "d3",
      transitionTimingFunction: "easing",
      cursor: "pointer",

      _focusVisible: {
        outlineColor: "stroke.focus.ring",
      },

      _disabled: {
        pointerEvents: "none",
        color: "fg.disabled",
      },

      "&:is([data-state=active])": {
        color: "fg.neutral",
      },
    },
    indicator: {
      position: "absolute",
      bottom: "[0]",
      left: "[var(--tabs-indicator-left)]",
      w: "[var(--tabs-indicator-width)]",
      h: "[2px]",
      bg: "fg.neutral",
      pointerEvents: "none",
      transitionProperty: "[left,width]",
      transitionDuration: "d4",
      transitionTimingFunction: "easing",
    },
    content: {
      mt: "2",
    },
  },
})
