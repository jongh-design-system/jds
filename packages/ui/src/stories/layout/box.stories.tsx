import { Box } from "@/component/box"

import preview from "../../../.storybook/preview"

const meta = preview.meta({
  title: "stories/layout/Box",
  component: Box,
})

export const Padding = meta.story({
  args: {
    padding: "4",
    children: "콘텐츠 영역",
  },
})
