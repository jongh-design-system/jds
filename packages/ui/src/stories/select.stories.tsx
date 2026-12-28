import { expect, within } from "storybook/test"

import { Select } from "@/index"

import preview from "../../.storybook/preview"

const meta = preview.meta({
  title: "Base/Select",
  component: Select.Root,
  subcomponents: {
    Trigger: Select.Trigger,
    Value: Select.Value,
    Content: Select.Content,
    Viewport: Select.Viewport,
    Group: Select.Group,
    Label: Select.Label,
    Item: Select.Item,
    Indicator: Select.Indicator,
    Separator: Select.Separator,
    ScrollUpButton: Select.ScrollUpButton,
    ScrollDownButton: Select.ScrollDownButton,
  },
})

const arr = Array.from({ length: 100 }, (_, i) => i)
//부모 요소의 width 고정값 or Trigger의 width 고정값 필요
export const Primary = meta.story({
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
})
