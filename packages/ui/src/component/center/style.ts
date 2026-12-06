import { defineRecipe } from "../../../panda/component"

export const centerRecipe = defineRecipe({
  className: "center",
  description: "자식 요소를 가로축, 세로축 또는 두 축의 가운데에 배치합니다.",
  variants: {
    axis: {
      both: {
        alignItems: "center",
        justifyContent: "center",
      },
      horizontal: {
        justifyContent: "center",
      },
      vertical: {
        alignItems: "center",
      },
    },
  },
  defaultVariants: {
    axis: "both",
  },
})
