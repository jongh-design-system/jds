import { defineSemanticTokens } from "../../panda/token"

export const gradients = defineSemanticTokens.gradients({
  description: [
    "### Effect",
    "",
    "- `glow.magic` — AI 기능의 배경을 은은하게 물들이는 그라디언트입니다.",
    "- `highlight.magic` — AI 기능의 아이콘이나 도형을 채우는 그라디언트입니다.",
    "- `shimmer.neutral` — 일반 콘텐츠를 불러오는 동안 스켈레톤 위를 지나는 빛입니다.",
    "- `shimmer.magic` — AI 결과를 기다리는 동안 스켈레톤 위를 지나는 빛입니다.",
    "",
    "### State",
    "",
    "`glow.magic`과 `highlight.magic`에는 두 상태가 있습니다.",
    "",
    "- `DEFAULT` — 평소에 보이는 그라디언트입니다.",
    "- `pressed` — 요소를 누르고 있는 동안 보이는 그라디언트입니다.",
    "",
    "### Mode",
    "",
    "`light`와 `dark` 각각에 그라디언트의 방향과 색이 바뀌는 지점이 정해져 있습니다.",
  ].join("\n"),
  bestPractices: {
    do: [
      "AI 기능을 배경에서 드러낼 때는 glow.magic, 아이콘이나 도형 자체에 색을 입힐 때는 highlight.magic을 고릅니다.",
      "로딩 중인 스켈레톤에는 shimmer.neutral을 쓰고, 기다리고 있는 대상이 AI 기능의 결과라면 shimmer.magic을 고릅니다.",
    ],
  },
  glow: {
    magic: {
      DEFAULT: {
        description: "반짝이는 것처럼 느껴지는 배경에 쓰이는 ai 컬러입니다.",
        value: {
          base: {
            type: "linear" as const,
            placement: "88deg",
            stops: ["#fef6f7 0%", "#fef0e7 80%", "#f9f7f5 100%"],
          },
          _dark: {
            type: "linear" as const,
            placement: "88deg",
            stops: ["#2d252d 0%", "#3a312b 80%", "#333232 100%"],
          },
        },
      },
      pressed: {
        description:
          "반짝이는 것처럼 느껴지는 배경에 쓰이는 ai 컬러의 pressed컬러입니다.",
        value: {
          base: {
            type: "linear" as const,
            placement: "88deg",
            stops: ["#fbf0f2 0%", "#ffe8db 80%", "#f5f2ef 100%"],
          },
          _dark: {
            type: "linear" as const,
            placement: "88deg",
            stops: ["#3e333e 0%", "#51453e 80%", "#434242 100%"],
          },
        },
      },
    },
  },
  highlight: {
    magic: {
      DEFAULT: {
        description:
          "아이콘 및 shape 영역에서 AI 기능을 표현할 때 사용하는 컬러입니다.",
        value: {
          base: {
            type: "linear" as const,
            placement: "90deg",
            stops: ["#ff6600 20%", "#d25aca 100%"],
          },
          _dark: {
            type: "linear" as const,
            placement: "90deg",
            stops: ["#ff6600 20%", "#d25aca 100%"],
          },
        },
      },
      pressed: {
        value: {
          base: {
            type: "linear" as const,
            placement: "90deg",
            stops: ["#e14f00 20%", "#ae58bf 100%"],
          },
          _dark: {
            type: "linear" as const,
            placement: "90deg",
            stops: ["#ff9e65 20%", "#e89bee 100%"],
          },
        },
      },
    },
  },
  shimmer: {
    magic: {
      description: "Skeleton AI shimmer",
      value: {
        base: {
          type: "linear" as const,
          placement: "90deg",
          stops: [
            "#fff9f500 0%",
            "#fff9f5cc 46%",
            "#fff9f5cc 54%",
            "#fff9f500 100%",
          ],
        },
        _dark: {
          type: "linear" as const,
          placement: "90deg",
          stops: [
            "#fff9f500 0%",
            "#fff9f51a 46%",
            "#fff9f51a 54%",
            "#fff9f500 100%",
          ],
        },
      },
    },
    neutral: {
      description: "Skeleton shimmer",
      value: {
        base: {
          type: "linear" as const,
          placement: "90deg",
          stops: [
            "#ffffff00 0%",
            "#ffffffab 46%",
            "#ffffffab 54%",
            "#ffffff00 100%",
          ],
        },
        _dark: {
          type: "linear" as const,
          placement: "90deg",
          stops: [
            "#ffffff00 0%",
            "#ffffff1a 46%",
            "#ffffff1a 54%",
            "#ffffff00 100%",
          ],
        },
      },
    },
  },
})
