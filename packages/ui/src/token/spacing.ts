import { defineTokens } from "../../panda/token"

export const spacing = defineTokens.spacing({
  description: [
    "### Scale",
    "",
    "요소 사이의 간격과 요소 안쪽의 여백을 `px` 단위로 정의합니다. 숫자가 클수록 간격이 넓습니다.",
    "",
    "- `0.5`–`5` — 작은 간격을 세밀하게 조절할 수 있도록 `0.5`씩 나뉩니다.",
    "- `6`–`16` — 더 넓은 간격을 위한 정수 단계입니다.",
  ].join("\n"),
  bestPractices: {
    do: [
      "제목과 보조 문구처럼 한 묶음으로 읽는 텍스트를 위아래로 배치할 때는 1.5를 사용합니다.",
      "컴포넌트를 세로로 쌓을 때는 두 요소 사이에 정해진 간격을 우선합니다. 별도 기준이 없으면 3을 기본으로 합니다.",
      "화면의 좌우 콘텐츠 여백은 4를 기본으로 두어 제목, 본문, 목록의 시작선을 맞춥니다.",
    ],
  },
  0.5: {
    value: "2px",
  },
  1: {
    value: "4px",
  },
  1.5: {
    value: "6px",
  },
  2: {
    value: "8px",
  },
  2.5: {
    value: "10px",
  },
  3: {
    value: "12px",
  },
  3.5: {
    value: "14px",
  },
  4: {
    value: "16px",
  },
  4.5: {
    value: "18px",
  },
  5: {
    value: "20px",
  },
  6: {
    value: "24px",
  },
  7: {
    value: "28px",
  },
  8: {
    value: "32px",
  },
  9: {
    value: "36px",
  },
  10: {
    value: "40px",
  },
  12: {
    value: "48px",
  },
  13: {
    value: "52px",
  },
  14: {
    value: "56px",
  },
  16: {
    value: "64px",
  },
})
