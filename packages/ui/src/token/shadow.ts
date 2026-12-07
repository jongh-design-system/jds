import { defineSemanticTokens } from "../../panda/token"

export const shadows = defineSemanticTokens.shadows({
  description: [
    "### Elevation",
    "",
    "- `s1` — 표면 가장자리 가까이에 생기는 작은 그림자입니다.",
    "- `s2` — `s1`보다 아래로 더 넓게 드리워지는 그림자입니다.",
    "- `s3` — 가장 높이 떠 있는 표면의 그림자로, 세 단계 중 가장 넓게 드리워집니다.",
    "",
    "### Mode",
    "",
    "같은 단계에서는 그림자의 위치와 크기를 유지하고 모드에 따라 불투명도를 바꿉니다.",
    "",
    "- `light` — 옅은 그림자를 사용합니다.",
    "- `dark` — 같은 높이를 어두운 배경에서도 구분할 수 있도록 더 짙은 그림자를 사용합니다.",
  ].join("\n"),
  bestPractices: {
    avoid: [
      "어두운 바탕에서 경계가 흐리다는 이유만으로 더 높은 그림자 단계를 고르지 않습니다. 표면이 놓인 높이는 유지하고, 표면색 차이나 경계선으로 구분을 보완합니다.",
    ],
  },
  s1: {
    value: {
      base: [
        {
          offsetX: "0px",
          offsetY: "1px",
          blur: "4px",
          spread: "0px",
          color: "#00000014",
        },
      ],
      _dark: [
        {
          offsetX: "0px",
          offsetY: "1px",
          blur: "4px",
          spread: "0px",
          color: "#00000080",
        },
      ],
    },
  },
  s2: {
    value: {
      base: [
        {
          offsetX: "0px",
          offsetY: "2px",
          blur: "10px",
          spread: "0px",
          color: "#0000001a",
        },
      ],
      _dark: [
        {
          offsetX: "0px",
          offsetY: "2px",
          blur: "10px",
          spread: "0px",
          color: "#000000ad",
        },
      ],
    },
  },
  s3: {
    description:
      "화면의 다른 요소들보다 가장 높은 계층에 위치할 때 사용됩니다.",
    value: {
      base: [
        {
          offsetX: "0px",
          offsetY: "4px",
          blur: "16px",
          spread: "0px",
          color: "#0000001f",
        },
      ],
      _dark: [
        {
          offsetX: "0px",
          offsetY: "4px",
          blur: "16px",
          spread: "0px",
          color: "#000000cc",
        },
      ],
    },
  },
})
