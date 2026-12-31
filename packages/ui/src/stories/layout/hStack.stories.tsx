import type { CSSProperties } from "react"
import { expect } from "storybook/test"

import { HStack } from "@/component/h-stack"

import preview from "../../../.storybook/preview"

const meta = preview.meta({
  title: "stories/layout/HStack",
  component: HStack,
})

export const Responsive = meta.story({
  render: () => (
    <div
      data-testid="breakpoint-scope"
      style={{ "--breakpoint-active": "base" } as CSSProperties}
    >
      <style>{`.consumer-h-stack-override { justify-content: flex-end; }`}</style>
      <HStack
        aria-label="Horizontal stack"
        className="consumer-h-stack-override"
        gap={{ base: "2", md: "4" }}
        align="stretch"
        justify="space-between"
        wrap
        shrink={0}
      >
        <span>H1</span>
        <span>H2</span>
      </HStack>
    </div>
  ),
  play: async ({ canvas }) => {
    const scope = canvas.getByTestId("breakpoint-scope")
    const hStack = canvas.getByLabelText("Horizontal stack")

    await expect(getComputedStyle(hStack).display).toBe("flex")
    await expect(getComputedStyle(hStack).flexDirection).toBe("row")
    await expect(getComputedStyle(hStack).gap).toBe("8px")
    await expect(getComputedStyle(hStack).alignItems).toBe("stretch")
    await expect(getComputedStyle(hStack).justifyContent).toBe("flex-end")
    await expect(getComputedStyle(hStack).flexWrap).toBe("wrap")
    await expect(getComputedStyle(hStack).flexShrink).toBe("0")

    scope.style.setProperty("--breakpoint-active", "md")

    await expect(getComputedStyle(hStack).gap).toBe("16px")

    scope.style.setProperty("--breakpoint-active", "lg")

    await expect(getComputedStyle(hStack).gap).toBe("16px")
  },
})
