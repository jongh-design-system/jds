import { useState } from "react"
import { expect, userEvent, within } from "storybook/test"

import { Tabs } from "@/index"

import preview from "../../.storybook/preview"

const data = [
  { value: "1", label: "Tab 1", content: "1번" },
  { value: "2", label: "Tab 2", content: "2번" },
  { value: "3", label: "Tab 3", content: "3번" },
]

const meta = preview.meta({
  title: "Base/Tabs",
  component: Tabs.Root,
  subcomponents: {
    List: Tabs.List,
    Trigger: Tabs.Trigger,
    Indicator: Tabs.Indicator,
    Content: Tabs.Content,
  },
  render: (args) => {
    return (
      <Tabs.Root {...args}>
        <Tabs.List>
          {data.map((item) => (
            <Tabs.Trigger key={item.value} value={item.value}>
              {item.label}
            </Tabs.Trigger>
          ))}
          <Tabs.Indicator />
        </Tabs.List>
        {data.map((item) => (
          <Tabs.Content key={item.value} value={item.value}>
            {item.content}
          </Tabs.Content>
        ))}
      </Tabs.Root>
    )
  },
})

export const Primary = meta.story({
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    // 초기 렌더링 테스트
    expect(canvas.getByText("Tab 1")).toBeDefined()

    // 클릭 테스트
    const user = userEvent.setup()
    await user.click(canvas.getByText("Tab 2"))
    expect(canvas.getByText("2번")).toBeDefined()

    // 키보드 테스트
    await user.click(canvas.getByText("Tab 2"))
    await user.keyboard("{ArrowLeft}")
    expect(document.activeElement).toBe(canvas.getByText("Tab 1"))
  },
})

export const Pill = meta.story({
  args: {
    variant: "pill",
    defaultValue: "1",
  },
})

// 제어 컴포넌트 예시
export const Controlled = meta.story({
  render: (args) => {
    const [value, setValue] = useState("2")
    return (
      <Tabs.Root value={value} onValueChange={setValue} {...args}>
        <Tabs.List>
          {data.map((item) => (
            <Tabs.Trigger key={item.value} value={item.value}>
              {item.label}
            </Tabs.Trigger>
          ))}
          <Tabs.Indicator />
        </Tabs.List>
        {data.map((item) => (
          <Tabs.Content key={item.value} value={item.value}>
            {item.content}
          </Tabs.Content>
        ))}
      </Tabs.Root>
    )
  },
})
