import type { CSSProperties } from "react"
import { expect } from "storybook/test"

import { VStack } from "@/component/v-stack"

import preview from "../../../.storybook/preview"

const meta = preview.meta({
  title: "stories/layout/VStack",
  component: VStack,
})

export const Responsive = meta.story({
  render: () => (
    <div
      data-testid="breakpoint-scope"
      style={{ "--breakpoint-active": "base" } as CSSProperties}
    >
      <VStack
        asChild
        gap={{ base: "2", md: "4" }}
        align="center"
        justify="space-between"
        grow
      >
        <section aria-label="Vertical stack">
          <span>V1</span>
          <span>V2</span>
        </section>
      </VStack>
    </div>
  ),
  play: async ({ canvas }) => {
    const scope = canvas.getByTestId("breakpoint-scope")
    const vStack = canvas.getByRole("region", { name: "Vertical stack" })

    await expect(vStack.tagName).toBe("SECTION")
    await expect(getComputedStyle(vStack).display).toBe("flex")
    await expect(getComputedStyle(vStack).flexDirection).toBe("column")
    await expect(getComputedStyle(vStack).gap).toBe("8px")
    await expect(getComputedStyle(vStack).alignItems).toBe("center")
    await expect(getComputedStyle(vStack).justifyContent).toBe("space-between")
    await expect(getComputedStyle(vStack).flexGrow).toBe("1")

    scope.style.setProperty("--breakpoint-active", "md")

    await expect(getComputedStyle(vStack).gap).toBe("16px")

    scope.style.setProperty("--breakpoint-active", "lg")

    await expect(getComputedStyle(vStack).gap).toBe("16px")
  },
})
