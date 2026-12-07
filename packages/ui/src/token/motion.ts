import { defineTokens } from "../../panda/token"

export const durations = defineTokens.durations({
  description: [
    "### Scale",
    "",
    "`d1`–`d6`는 모션이 끝나기까지 걸리는 시간입니다. 숫자가 클수록 오래 걸립니다.",
    "",
    "### Role",
    "",
    "두 역할은 기본 시간 단계를 참조합니다.",
    "",
    "- `color.transition` — 색상이 바뀌는 데 걸리는 시간입니다.",
    "- `pressed.scale` — 요소를 누를 때 크기가 변하는 데 걸리는 시간입니다.",
  ].join("\n"),
  bestPractices: {
    do: [
      "색상 전환이나 누를 때의 크기 변화에는 해당 역할의 지속시간을 사용합니다.",
      "별도의 역할이 없는 짧은 변화는 `d1`–`d4`에서 고릅니다. 입력 포커스처럼 반응이 빨라야 하는 경우가 여기에 해당합니다.",
      "페이지나 시트 전체가 전환되어 움직임을 따라볼 시간이 필요하면 `d5`–`d6`에서 고릅니다.",
    ],
  },
  d1: {
    value: "50ms",
  },
  d2: {
    value: "100ms",
  },
  d3: {
    value: "150ms",
  },
  d4: {
    value: "200ms",
  },
  d5: {
    value: "250ms",
  },
  d6: {
    value: "300ms",
  },
  color: {
    transition: {
      value: "{durations.d3}",
    },
  },
  pressed: {
    scale: {
      value: "{durations.d3}",
    },
  },
})

export const easings = defineTokens.easings({
  description: [
    "각 곡선은 모션이 진행되는 동안 속도가 어떻게 달라지는지를 정합니다. 값은 베지에 곡선의 제어점 두 개입니다.",
    "",
    "### Curve",
    "",
    "- `linear` — 처음부터 끝까지 일정한 속도로 움직입니다.",
    "- `easing` — 일반적인 상태 변화에 쓰는 곡선입니다.",
    "- `pressed.scale` — 요소를 누를 때 크기가 변하는 곡선입니다.",
    "",
    "### Enter · Exit",
    "",
    "- `enter` — 요소가 나타나면서 서서히 감속합니다.",
    "- `enter.expressive` — `enter`보다 초반에 빠르게 움직입니다.",
    "- `exit` — 요소가 사라지면서 가속합니다.",
    "- `exit.expressive` — `exit`보다 끝부분의 속도 변화가 두드러집니다.",
  ].join("\n"),
  bestPractices: {
    do: [
      "짧은 포커스 변화에는 `easing`을 사용합니다.",
      "시트가 나타날 때는 `enter`, 사라질 때는 `exit`을 사용합니다. 등장이나 퇴장 동작을 강조할 때는 해당 방향의 `expressive`를 선택합니다.",
      "요소를 누를 때의 축소 효과에는 `pressed.scale`을 사용합니다.",
      "움직이는 내내 속도가 일정해야 할 때는 `linear`를 사용합니다.",
    ],
  },
  linear: {
    value: [0, 0, 1, 1],
  },
  easing: {
    value: [0.35, 0, 0.35, 1],
  },
  enter: {
    DEFAULT: {
      value: [0, 0, 0.15, 1],
    },
    expressive: {
      value: [0.03, 0.4, 0.1, 1],
    },
  },
  exit: {
    DEFAULT: {
      value: [0.35, 0, 1, 1],
    },
    expressive: {
      value: [0.35, 0, 0.95, 0.55],
    },
  },
  pressed: {
    scale: {
      value: [0, 0, 0.15, 1],
    },
  },
})
