import { defineSlotRecipe } from "../../../panda/component"

export const avatarRecipe = defineSlotRecipe({
  className: "avatar",
  description: "이미지와 대체 콘텐츠를 같은 크기의 원 안에 표시합니다.",
  slots: ["root", "image", "fallback"],
  base: {
    root: {
      position: "relative",
      display: "flex",
      h: "[3rem]",
      w: "[3rem]",
      flexShrink: "0",
      overflow: "hidden",
      rounded: "full",

      _after: {
        content: '""',
        position: "absolute",
        inset: "[0]",
        borderWidth: "[1px]",
        borderStyle: "solid",
        borderColor: "stroke.neutral.subtle",
        rounded: "full",
        pointerEvents: "none",
      },
    },
    image: {
      display: "block",
      aspectRatio: "square",
      h: "[100%]",
      w: "[100%]",
      objectFit: "cover",
    },
    fallback: {
      display: "flex",
      h: "[100%]",
      w: "[100%]",
      alignItems: "center",
      justifyContent: "center",
      rounded: "full",
      bg: "bg.neutral.weak",
      color: "fg.neutral",
    },
  },
})
