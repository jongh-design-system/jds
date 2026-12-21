import { readFile } from "node:fs/promises"

import { expect, test } from "@playwright/test"

test("전체 CSS를 따로 불러오지 않아도 테마와 컴포넌트 스타일이 적용된다", async ({
  page,
}) => {
  await page.goto("/")
  const badge = page.getByTestId("brand-badge")
  await expect(badge).toHaveCSS("background-color", "rgb(239, 246, 255)")
  await expect(page.getByRole("button", { name: "저장" })).toHaveCSS(
    "background-color",
    "rgb(94, 152, 254)",
  )

  const stack = page.locator('[data-slot="h-stack"]')
  await page.setViewportSize({ width: 390, height: 800 })
  await expect(stack).toHaveCSS("gap", "8px")
  await page.setViewportSize({ width: 1024, height: 800 })
  await expect(stack).toHaveCSS("gap", "16px")
})

test("설치된 패키지의 Dialog와 Toast가 동작한다", async ({ page }) => {
  await page.goto("/")
  await page.getByRole("button", { name: "저장" }).click()
  await expect(page.getByRole("dialog")).toHaveCSS("position", "fixed")
  await page.getByRole("button", { name: "확인" }).click()
  await expect(page.getByText("저장했어요")).toBeVisible()
})

for (const order of [
  ["center", "layout"],
  ["layout", "center"],
]) {
  test(`분리된 CSS 순서와 무관하게 가운데 정렬된다 (${order.join(" → ")})`, async ({
    page,
  }) => {
    const entry = import.meta.resolve("@jongh/ui")
    const files = [
      "base.css",
      ...order.map((name) => `recipes/${name}-recipe.css`),
    ]
    const styles = await Promise.all(
      files.map((file) => readFile(new URL(file, entry), "utf8")),
    )
    await page.route("**/*.css", (route) =>
      route.fulfill({ contentType: "text/css", body: styles.join("\n") }),
    )
    await page.goto("/")
    const center = page.locator('[data-slot="center"]')
    await expect(center).toHaveCSS("align-items", "center")
    await expect(center).toHaveCSS("justify-content", "center")
  })
}
