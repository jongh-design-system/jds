import type { Meta, StoryObj } from "@storybook/react-vite"
import { expect, within } from "storybook/test"

import * as Select from "@/component/select"

export default {
  title: "Base/Select",
  tags: ["autodocs"],
} satisfies Meta<typeof Select>

type Story = StoryObj<typeof Select>

const arr = Array.from({ length: 100 }, (_, i) => i)
//부모 요소의 width 고정값 or Trigger의 width 고정값 필요
export const Primary: Story = {
  render: () => {
    return (
      <div style={{ width: "300px" }}>
        <Select.Root>
          <Select.Trigger>
            <Select.Value placeholder="Select a fruit" />
          </Select.Trigger>
          <Select.Content>
            <Select.Group>
              {arr.map((num) => (
                <Select.Item key={num} value={num.toString()}>
                  {num}
                </Select.Item>
              ))}
            </Select.Group>
          </Select.Content>
        </Select.Root>
      </div>
    )
  },
  play: async ({ canvasElement }) => {
    const trigger = within(canvasElement).getByRole("combobox")

    await expect(trigger).toHaveTextContent("Select a fruit")
    await expect(trigger.querySelector("svg")).toBeVisible()
  },
}
