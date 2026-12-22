import type { Meta, StoryObj } from "@storybook/react-vite"
import { expect, screen, userEvent, waitFor, within } from "storybook/test"

import { Button } from "@/component/button"
import { Tooltip } from "@/component/tooltip"

const meta = {
  title: "Base/Tooltip",
  component: Tooltip,
  tags: ["autodocs"],
  argTypes: { children: { control: false } },
} satisfies Meta<typeof Tooltip>

export default meta
type Story = StoryObj<typeof meta>

export const Primary: Story = {
  args: {
    message: "변경한 내용을 저장합니다",
    children: <Button>저장</Button>,
  },
  play: async ({ canvasElement }) => {
    const button = within(canvasElement).getByRole("button")
    await expect(screen.queryByRole("tooltip")).not.toBeInTheDocument()
    await userEvent.hover(button)
    const tooltip = await screen.findByRole("tooltip")
    await expect(tooltip).toHaveAttribute("data-side", "bottom")
    await expect(button).toHaveAccessibleDescription("변경한 내용을 저장합니다")
    await userEvent.hover(tooltip)
    await waitFor(() => expect(tooltip).toBeVisible())
    await userEvent.keyboard("{Escape}")
    await waitFor(() => expect(tooltip).not.toBeInTheDocument())

    await userEvent.tab()
    await expect(button).toHaveFocus()
    await waitFor(() => expect(screen.getByRole("tooltip")).toBeVisible())
    await userEvent.tab()
    await waitFor(() =>
      expect(screen.queryByRole("tooltip")).not.toBeInTheDocument(),
    )
  },
}

export const Click: Story = {
  args: {
    message: "버튼을 다시 누르면 툴팁이 닫힙니다.",
    trigger: "click",
    placement: "top",
    children: <Button variant="outline">툴팁 열기</Button>,
  },
  render: (args) => (
    <div style={{ paddingTop: 64 }}>
      <Tooltip {...args} />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const button = within(canvasElement).getByRole("button")
    await userEvent.tab()
    await expect(screen.queryByRole("tooltip")).not.toBeInTheDocument()
    await userEvent.keyboard("{Enter}")
    const tooltip = await screen.findByRole("tooltip")
    await waitFor(() => expect(tooltip).toHaveAttribute("data-side", "top"))
    await userEvent.keyboard("{Escape}")
    await waitFor(() => expect(tooltip).not.toBeInTheDocument())
    await expect(button).toHaveFocus()

    await userEvent.click(button)
    await waitFor(() => expect(screen.getByRole("tooltip")).toBeVisible())
    await userEvent.click(button)
    await waitFor(() =>
      expect(screen.queryByRole("tooltip")).not.toBeInTheDocument(),
    )
  },
}

export const DefaultOpen: Story = {
  args: {
    message: "새로운 기능을 확인해 보세요",
    trigger: "click",
    defaultOpen: true,
    children: <Button>새 기능 안내</Button>,
  },
  play: async ({ canvasElement }) => {
    const tooltip = await screen.findByRole("tooltip")
    await userEvent.click(canvasElement)
    await waitFor(() => expect(tooltip).not.toBeInTheDocument())
  },
}
