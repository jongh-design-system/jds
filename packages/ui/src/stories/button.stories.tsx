import type { Meta, StoryObj } from "@storybook/react-vite"
import { type ComponentProps, useState } from "react"
import { expect, fn, userEvent, waitFor, within } from "storybook/test"

import { Button } from "@/component/button"
import { HStack } from "@/component/h-stack"
import { Icon, IconChevronRightLine } from "@/icon"

export default {
  title: "Base/Button",
  tags: ["autodocs"],
  component: Button,
} as Meta<typeof Button>

type Story = StoryObj<ComponentProps<typeof Button>>

export const Primary: Story = {
  args: {
    children: "click",
    onClick: fn(),
  },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)
    const button = canvas.getByRole("button")
    await userEvent.click(button)
    await expect(args.onClick).toHaveBeenCalled()
  },
}

export const Secondary: Story = {
  args: {
    children: "click",
    variant: "secondary",
  },
}

export const Outline: Story = {
  args: {
    children: "취소",
    variant: "outline",
  },
}

export const Ghost: Story = {
  args: {
    children: "더보기",
    variant: "ghost",
  },
}

export const Loading: Story = {
  args: {
    children: "변경사항 저장",
    loading: true,
    onClick: fn(),
  },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)
    const button = canvas.getByRole("button", { name: "변경사항 저장" })
    await expect(button).toBeDisabled()
    await expect(button).toHaveAttribute("aria-busy", "true")
    await expect(
      within(button).getByRole("status", { hidden: true }),
    ).toBeVisible()
    await expect(canvas.queryByRole("status")).not.toBeInTheDocument()
    await userEvent.click(button)
    await expect(args.onClick).not.toHaveBeenCalled()
  },
}

export const LoadingToggle: Story = {
  render: () => {
    const [loading, setLoading] = useState(false)
    return (
      <HStack gap="2">
        <Button loading={loading} onClick={() => setLoading(true)}>
          다음 단계
          <Icon svg={IconChevronRightLine} size={16} />
        </Button>
        <Button variant="ghost" onClick={() => setLoading(false)}>
          로딩 종료
        </Button>
      </HStack>
    )
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const button = canvas.getByRole("button", { name: "다음 단계" })
    const content = within(button)
    await expect(button).toBeEnabled()
    await expect(button).not.toHaveAttribute("aria-busy")
    await expect(
      content.queryByRole("status", { hidden: true }),
    ).not.toBeInTheDocument()
    await expect(canvas.getByText("다음 단계")).toBeVisible()
    await waitFor(() => expect(button).toHaveStyle({ cursor: "pointer" }))
    await button.ownerDocument.fonts.ready
    const initialWidth = button.offsetWidth

    await userEvent.click(button)
    const spinner = content.getByRole("status", { hidden: true })
    await waitFor(() => expect(canvas.getByText("다음 단계")).not.toBeVisible())
    await expect(spinner).toBeVisible()
    await expect(button).toBeDisabled()
    await expect(button).toHaveAttribute("aria-busy", "true")
    await expect(button).toHaveAccessibleName("다음 단계")
    await expect(button.offsetWidth).toBe(initialWidth)

    await userEvent.click(canvas.getByRole("button", { name: "로딩 종료" }))
    await expect(
      content.queryByRole("status", { hidden: true }),
    ).not.toBeInTheDocument()
    await expect(canvas.getByText("다음 단계")).toBeVisible()
    await expect(button.offsetWidth).toBe(initialWidth)
    await expect(button).toBeEnabled()
    await expect(button).not.toHaveAttribute("aria-busy")
  },
}

export const LoadingAsChild: Story = {
  args: { onClick: fn() },
  render: ({ onClick }) => (
    <Button asChild loading variant="link" onClick={onClick}>
      <a href="#download">다운로드</a>
    </Button>
  ),
  play: async ({ args, canvasElement }) => {
    const link = within(canvasElement).getByRole("link", { name: "다운로드" })
    await expect(link).toHaveAttribute("aria-disabled", "true")
    await expect(
      within(link).getByRole("status", { hidden: true }),
    ).toBeVisible()
    await userEvent.click(link)
    await expect(args.onClick).not.toHaveBeenCalled()
  },
}

export const Disabled: Story = {
  args: {
    disabled: true,
    children: "disabled",
    onClick: fn(),
  },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)
    const button = canvas.getByRole("button")
    await userEvent.click(button)
    await expect(args.onClick).not.toHaveBeenCalled()
  },
}
