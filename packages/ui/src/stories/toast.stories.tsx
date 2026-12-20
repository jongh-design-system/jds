import type { Meta, StoryObj } from "@storybook/react-vite"
import { useState } from "react"
import {
  expect,
  screen,
  userEvent,
  waitForElementToBeRemoved,
  within,
} from "storybook/test"

import { Button } from "@/component/button"
import { HStack } from "@/component/h-stack"
import * as Toast from "@/component/toast"

const meta = {
  title: "Base/Toast",
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: `Toast는 사용자가 하던 일을 이어가면서 읽을 수 있는 짧은 안내에 사용합니다. \`toast.add({ message: "링크를 복사했어요" })\`처럼 메시지만 전달하면 배지와 닫기 버튼이 함께 표시됩니다.

기본 표시 시간은 3초입니다. 사용자가 그 안에 반응할 필요가 없도록 닫기 버튼만 제공합니다.`,
      },
    },
  },
} satisfies Meta<typeof Toast>

export default meta
type Story = StoryObj<typeof meta>

export const Primary: Story = {
  render: () => {
    const [toast] = useState(Toast.createToastManager)
    return (
      <Toast.Provider toastManager={toast}>
        <HStack gap="2">
          <Button onClick={() => toast.add({ message: "링크를 복사했어요" })}>
            안내
          </Button>
          <Button
            onClick={() =>
              toast.add({ message: "저장했어요", type: "success" })
            }
          >
            성공
          </Button>
          <Button
            onClick={() =>
              toast.add({
                message: "저장에 실패했어요",
                type: "error",
                duration: 5000,
              })
            }
          >
            오류
          </Button>
        </HStack>
        <Toast.Portal>
          <Toast.Viewport />
        </Toast.Portal>
      </Toast.Provider>
    )
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const trigger = canvas.getByRole("button", { name: "안내" })
    const viewport = within(await screen.findByRole("status"))
    await expect(viewport.queryByRole("group")).not.toBeInTheDocument()

    await userEvent.click(trigger)
    const toast = await viewport.findByRole("group")
    await expect(toast).toBeVisible()
    await expect(toast).toHaveTextContent("링크를 복사했어요")
    await waitForElementToBeRemoved(toast, { timeout: 4000 })
  },
}

function QueueButton() {
  const manager = Toast.useToastManager()
  return (
    <Button
      onClick={() => {
        manager.add({ message: "업로드를 시작했어요" })
        manager.add({
          message: "사진을 저장했어요",
          type: "success",
          badge: false,
        })
        manager.add({ message: "동영상 저장에 실패했어요", type: "error" })
      }}
    >
      알림 3개 연속으로 띄우기
    </Button>
  )
}

export const Queue: Story = {
  parameters: {
    docs: {
      description: {
        story:
          "여러 메시지를 연달아 추가하면 등록한 순서대로 하나씩 표시합니다. 앞선 메시지가 사라진 뒤 다음 메시지의 표시 시간이 시작됩니다.",
      },
    },
  },
  render: () => {
    const [manager] = useState(Toast.createToastManager)
    return (
      <Toast.Provider toastManager={manager}>
        <QueueButton />
        <Toast.Portal>
          <Toast.Viewport />
        </Toast.Portal>
      </Toast.Provider>
    )
  },
  play: async ({ canvasElement }) => {
    const viewport = within(await screen.findByRole("status"))
    await userEvent.click(
      within(canvasElement).getByRole("button", {
        name: "알림 3개 연속으로 띄우기",
      }),
    )
    for (const message of [
      /^업로드를 시작했어요$/,
      /^사진을 저장했어요$/,
      /^동영상 저장에 실패했어요$/,
    ]) {
      const toast = await viewport.findByRole("group")
      await expect(toast).toHaveTextContent(message)
      const close = within(toast).getByRole("button", { name: "알림 닫기" })
      const removal = waitForElementToBeRemoved(toast)
      await userEvent.click(close)
      await removal
    }
    await expect(viewport.queryByRole("group")).not.toBeInTheDocument()
  },
}

const customDuration = 2000

export const PauseOnHover: Story = {
  parameters: {
    docs: {
      description: {
        story:
          "마우스를 올리거나 닫기 버튼에 포커스를 두면 자동 닫기가 일시 정지됩니다. 마우스와 포커스가 모두 벗어나면 남은 시간만큼 더 표시합니다.",
      },
    },
  },
  render: () => {
    const [toast] = useState(Toast.createToastManager)
    return (
      <Toast.Provider toastManager={toast}>
        <Button
          onClick={() =>
            toast.add({
              message: "마우스를 올리면 잠시 멈춰요",
              duration: customDuration,
            })
          }
        >
          알림 띄우기
        </Button>
        <Toast.Portal>
          <Toast.Viewport />
        </Toast.Portal>
      </Toast.Provider>
    )
  },
  play: async ({ canvasElement }) => {
    const trigger = within(canvasElement).getByRole("button", {
      name: "알림 띄우기",
    })
    const viewport = within(await screen.findByRole("status"))
    await userEvent.click(trigger)
    const toast = await viewport.findByRole("group")
    await userEvent.hover(toast)
    await expect(
      waitForElementToBeRemoved(toast, { timeout: customDuration + 1000 }),
    ).rejects.toThrow(/Timed out in waitForElementToBeRemoved/)
    await expect(toast).toBeVisible()
    await userEvent.unhover(toast)
    await waitForElementToBeRemoved(toast, { timeout: customDuration + 1000 })
  },
}

export const WithoutBadge: Story = {
  parameters: {
    docs: {
      description: {
        story: "`badge: false`로 추가한 메시지에만 배지를 숨깁니다.",
      },
    },
  },
  render: () => {
    const [manager] = useState(Toast.createToastManager)
    return (
      <Toast.Provider toastManager={manager}>
        <Button
          onClick={() =>
            manager.add({ message: "링크를 복사했어요", badge: false })
          }
        >
          배지 없이 띄우기
        </Button>
        <Toast.Portal>
          <Toast.Viewport />
        </Toast.Portal>
      </Toast.Provider>
    )
  },
}
