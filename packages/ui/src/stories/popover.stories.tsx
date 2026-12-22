import type { Meta, StoryObj } from "@storybook/react-vite"
import { useState } from "react"
import { expect, screen, userEvent, waitFor, within } from "storybook/test"

import { Button } from "@/component/button"
import { Checkbox } from "@/component/checkbox"
import { Popover } from "@/component/popover"
import { TextField } from "@/component/textfield"
import { VStack } from "@/component/v-stack"

const meta: Meta<typeof Popover> = {
  title: "Base/Popover",
  component: Popover,
  tags: ["autodocs"],
  argTypes: { children: { control: false }, content: { control: false } },
}

export default meta
type Story = StoryObj<typeof meta>

export const Primary: Story = {
  args: {
    children: <Button variant="outline">열 선택</Button>,
    title: "표시할 열",
    content: (
      <>
        <Checkbox label="담당자" />
        <Checkbox label="마감일" />
      </>
    ),
  },
  play: async ({ canvasElement }) => {
    const trigger = within(canvasElement).getByRole("button")
    await expect(trigger).toHaveAttribute("aria-expanded", "false")
    await userEvent.click(trigger)
    const panel = await screen.findByRole("dialog", { name: "표시할 열" })
    const title = within(panel).getByRole("heading", { name: "표시할 열" })
    await expect(panel).toHaveAttribute("aria-labelledby", title.id)
    await waitFor(() => expect(panel).toHaveAttribute("data-side", "bottom"))
    await expect(trigger).toHaveAttribute("aria-controls", panel.id)
    await userEvent.click(within(panel).getByText("마감일"))
    await expect(within(panel).getByLabelText("마감일")).toBeChecked()
    await expect(trigger).toHaveAttribute("aria-expanded", "true")
    await userEvent.click(trigger)
    await waitFor(() => expect(panel).not.toBeInTheDocument())
    await userEvent.click(trigger)
    await screen.findByRole("dialog")
    await userEvent.click(canvasElement)
    await waitFor(() =>
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument(),
    )
  },
}

export const DefaultOpen: Story = {
  args: {
    children: (
      <Button variant="outline" id="search-trigger">
        검색
      </Button>
    ),
    content: <TextField id="search-query" label="검색어" />,
    placement: "top",
    defaultOpen: true,
  },
  render: (args) => (
    <div style={{ paddingTop: 144 }}>
      <Popover {...args} />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const trigger = within(canvasElement).getByRole("button")
    const panel = await screen.findByRole("dialog", { name: "검색" })
    await expect(panel).toHaveAttribute("aria-labelledby", "search-trigger")
    await expect(within(panel).queryByRole("heading")).not.toBeInTheDocument()
    await waitFor(() => expect(panel).toHaveAttribute("data-side", "top"))
    await waitFor(() =>
      expect(within(panel).getByRole("textbox")).toHaveFocus(),
    )
    await userEvent.keyboard("{Escape}")
    await waitFor(() => expect(panel).not.toBeInTheDocument())
    await waitFor(() => expect(trigger).toHaveFocus())
    await userEvent.keyboard("{Enter}")
    await waitFor(() => expect(screen.getByRole("dialog")).toBeVisible())
  },
}

export const Controlled: Story = {
  render: () => {
    const [open, setOpen] = useState(false)

    return (
      <Popover
        open={open}
        onOpenChange={setOpen}
        content={
          <VStack gap="2">
            <Checkbox label="완료한 항목 숨기기" />
            <Button variant="outline" onClick={() => setOpen(false)}>
              닫기
            </Button>
          </VStack>
        }
      >
        <Button variant="outline">보기 설정</Button>
      </Popover>
    )
  },
  play: async ({ canvasElement }) => {
    const trigger = within(canvasElement).getByRole("button")
    await userEvent.click(trigger)
    const panel = await screen.findByRole("dialog", { name: "보기 설정" })
    await expect(panel).toHaveAttribute("aria-labelledby", trigger.id)
    await userEvent.click(within(panel).getByRole("button", { name: "닫기" }))
    await waitFor(() => expect(panel).not.toBeInTheDocument())
    await expect(trigger).toHaveAttribute("aria-expanded", "false")
  },
}
