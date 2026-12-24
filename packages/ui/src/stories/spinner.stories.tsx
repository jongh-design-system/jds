import { expect, waitFor, within } from "storybook/test"

import { HStack } from "@/component/h-stack"
import { Spinner } from "@/component/spinner"

import preview from "../../.storybook/preview"

const meta = preview.meta({
  title: "Base/Spinner",
  component: Spinner,
})

export const Default = meta.story({
  play: async ({ canvasElement }) => {
    const status = within(canvasElement).getByRole("status", {
      name: "로딩 중",
    })
    await expect(status).toBeVisible()
  },
})

export const Sizes = meta.story({
  render: () => (
    <HStack gap="3" align="center">
      <Spinner size="sm" aria-label="댓글 불러오는 중" />
      <Spinner size="md" aria-label="목록 불러오는 중" />
      <Spinner size="lg" aria-label="사진 불러오는 중" />
    </HStack>
  ),
  play: async ({ canvasElement }) => {
    const spinners = within(canvasElement).getAllByRole("status")
    await waitFor(() => {
      const sizes = spinners.map((spinner) => spinner.offsetWidth)
      return expect(sizes).toEqual([14, 16, 20])
    })
  },
})

export const WithText = meta.story({
  render: () => (
    <HStack role="status" align="center" gap="2" color="fg.brand">
      <Spinner aria-hidden="true" />
      파일 업로드 중
    </HStack>
  ),
})
