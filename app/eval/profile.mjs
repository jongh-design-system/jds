import assert from "node:assert/strict"
import { readFile } from "node:fs/promises"
import { createRequire } from "node:module"
import { join } from "node:path"

const require = createRequire(import.meta.url)

export async function probe(browser, url, viewport, output, baseline) {
  const context = await browser.newContext({
    viewport,
    reducedMotion: "reduce",
    locale: "ko-KR",
  })
  const page = await context.newPage()
  page.setDefaultTimeout(4000)
  const checks = []
  const errors = []
  page.on("pageerror", (error) => errors.push(error.message))
  await context.route("**/*", (route) =>
    new URL(route.request().url()).origin === new URL(url).origin
      ? route.continue()
      : route.abort(),
  )
  const trigger = page.getByRole("button", { name: "이름 편집", exact: true })
  const dialog = page.getByRole("dialog", { name: "이름 편집" })
  const name = dialog.getByRole("textbox", { name: "이름", exact: true })
  const save = dialog.getByRole("button", { name: "저장", exact: true })
  const cancel = dialog.getByRole("button", { name: "취소", exact: true })
  async function open() {
    await page.goto(url)
    await trigger.click()
    await dialog.waitFor()
    await name.waitFor()
  }
  async function saveAndReopen(value) {
    await name.fill(value)
    await save.click()
    await dialog.waitFor({ state: "hidden" })
    await page.getByText(`현재 이름: ${value}`, { exact: true }).waitFor()
    await trigger.click()
    assert.equal(await name.inputValue(), value)
  }
  async function check(label, run) {
    try {
      const violations = await run()
      if (violations?.length) checks.push({ label, pass: false, violations })
      else checks.push({ label, pass: true })
    } catch (error) {
      checks.push({ label, pass: false, error: error.message })
    }
  }
  async function screenshot(state) {
    const filename = `${viewport.width}-${state}.png`
    const image = await page.screenshot({
      path: join(output, filename),
      animations: "disabled",
      caret: "hide",
    })
    if (baseline) {
      const expected = await readFile(join(baseline, filename))
      assert.ok(image.equals(expected), `승인한 화면과 다릅니다: ${filename}`)
    }
  }
  try {
    await check("열기 · 저장된 값과 설명 연결", async () => {
      await page.goto(url)
      await page.getByText("현재 이름: 민서", { exact: true }).waitFor()
      await trigger.click()
      assert.equal(await name.inputValue(), "민서")
      const missing = await name.evaluate((input) =>
        (input.getAttribute("aria-describedby") ?? "")
          .split(/\s+/)
          .filter((id) => id && !document.getElementById(id)),
      )
      assert.deepEqual(missing, [], "입력이 참조한 설명 요소가 없습니다")
    })
    await check("레이아웃 · 입력과 동작이 화면 안에 표시됨", async () => {
      await open()
      for (const control of [dialog, name, cancel, save]) {
        const box = await control.boundingBox()
        assert.ok(
          box &&
            box.width > 0 &&
            box.height > 0 &&
            box.x >= -1 &&
            box.x + box.width <= viewport.width + 1,
          "가로 화면을 벗어난 컨트롤",
        )
      }
      assert.ok(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= window.innerWidth,
        ),
      )
      await screenshot("open")
    })
    await check(
      "오류 · 빈 값으로 제출하면 포커스와 수정 안내 제공",
      async () => {
        await open()
        await name.fill("  ")
        await save.click()
        await dialog.getByText("이름을 입력하세요.", { exact: true }).waitFor()
        assert.ok(
          await name.evaluate((input) => input === document.activeElement),
        )
        const description = await name.evaluate((input) => {
          const ids = [
            input.getAttribute("aria-describedby"),
            input.getAttribute("aria-errormessage"),
          ]
            .filter(Boolean)
            .join(" ")
          return [
            input.getAttribute("aria-description"),
            ...ids
              .split(/\s+/)
              .map((id) => document.getElementById(id)?.textContent),
          ].join(" ")
        })
        assert.ok(
          description.includes("이름을 입력하세요."),
          "필드와 오류 안내가 연결되지 않았습니다",
        )
        await screenshot("invalid")
      },
    )
    await check("접근성 · 오류 화면 WCAG A/AA 자동 검사", async () => {
      await open()
      await name.fill("")
      await save.click()
      await dialog.getByText("이름을 입력하세요.", { exact: true }).waitFor()
      await page.addScriptTag({ path: require.resolve("axe-core/axe.min.js") })
      return page.evaluate(async () => {
        const result = await window.axe.run(document, {
          runOnly: {
            type: "tag",
            values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"],
          },
        })
        return result.violations.map((v) => ({
          rule: v.id,
          nodes: v.nodes.map(({ target, failureSummary }) => ({
            target,
            failureSummary,
          })),
        }))
      })
    })
    await check("저장 · 확인 후 닫고 새 값을 유지", async () => {
      await open()
      await saveAndReopen("지우")
      await saveAndReopen("서윤")
    })
    for (const action of ["취소", "Escape"]) {
      await check(`${action} · 초안 폐기 및 포커스 복귀`, async () => {
        await open()
        const saved = "지우"
        await saveAndReopen(saved)
        await name.fill("초안")
        if (action === "취소") await cancel.click()
        else await name.press("Escape")
        await dialog.waitFor({ state: "hidden" })
        assert.ok(await trigger.evaluate((el) => el === document.activeElement))
        await trigger.click()
        assert.equal(await name.inputValue(), saved)
      })
    }
    await check("런타임 · 처리되지 않은 브라우저 오류", () =>
      assert.deepEqual(errors, []),
    )
  } finally {
    await context.close()
  }
  return checks
}
