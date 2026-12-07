import { defineTokens } from "../../panda/token"

export const radii = defineTokens.radii({
  description: [
    "### Radius",
    "",
    "- `r0_5`–`r6` — 모서리의 반지름을 `px`로 고정합니다. 이름의 `_5`는 반 단계를 뜻합니다.",
    "- `full` — 정사각형은 원이 되고, 가로로 긴 요소는 양 끝이 반원이 됩니다.",
  ].join("\n"),
  bestPractices: {
    do: [
      "요소 크기가 바뀌어도 모서리의 반지름이 같아야 하면 고정 단계를 선택합니다.",
      "너비가 달라져도 양 끝이 둥근 형태를 유지해야 하면 `full`을 선택합니다.",
    ],
  },
  r0_5: {
    value: "2px",
  },
  r1: {
    value: "4px",
  },
  r1_5: {
    value: "6px",
  },
  r2: {
    value: "8px",
  },
  r2_5: {
    value: "10px",
  },
  r3: {
    value: "12px",
  },
  r3_5: {
    value: "14px",
  },
  r4: {
    value: "16px",
  },
  r5: {
    value: "20px",
  },
  r6: {
    value: "24px",
  },
  full: {
    value: "9999px",
  },
})
