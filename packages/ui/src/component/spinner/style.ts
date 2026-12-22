import { defineRecipe } from "../../../panda/component"

export const spinnerRecipe = defineRecipe({
  className: "spinner",
  description: "작업이 진행 중임을 표시합니다.",
  bestPractices: {
    do: [
      "단독으로 쓸 때는 `aria-label`로 진행 중인 작업을 설명합니다.",
      "같은 내용을 옆에 텍스트로 표시하면 Spinner에 `aria-hidden`을 지정합니다.",
    ],
  },
  base: {
    display: "inline-flex",
    flexShrink: 0,
    verticalAlign: "middle",
    "& > svg": {
      width: "[100%]",
      height: "[100%]",
      "@media (prefers-reduced-motion: no-preference)": {
        animationName: "spinnerRotate",
        animationDuration: "[800ms]",
        animationTimingFunction: "linear",
        animationIterationCount: "infinite",
      },
    },
  },
  variants: {
    size: {
      sm: { width: "[0.875rem]", height: "[0.875rem]" },
      md: { width: "[1rem]", height: "[1rem]" },
      lg: { width: "[1.25rem]", height: "[1.25rem]" },
    },
  },
  defaultVariants: { size: "md" },
})
