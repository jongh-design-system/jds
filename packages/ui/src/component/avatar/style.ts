import { defineSlotRecipe } from "../../../panda/component"

export const avatarRecipe = defineSlotRecipe({
  className: "avatar",
  description:
    "사람이나 계정을 이미지로 식별합니다. 이미지를 표시할 수 없을 때는 Fallback이 그 자리를 채웁니다.",
  bestPractices: {
    do: [
      "이미지가 없어도 누구인지 구분할 수 있도록 Fallback에 이름이나 이니셜을 넣습니다.",
    ],
  },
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
