import assert from "node:assert/strict"
import { execFileSync, spawnSync } from "node:child_process"
import { createHash } from "node:crypto"
import {
  cp,
  mkdir,
  mkdtemp,
  readFile,
  readdir,
  rename,
  rm,
  writeFile,
} from "node:fs/promises"
import { createRequire } from "node:module"
import { tmpdir } from "node:os"
import { basename, join, resolve } from "node:path"
import { parseArgs } from "node:util"

import { prepareProject } from "./prepare.mjs"

const { values } = parseArgs({
  options: { replay: { type: "string" }, version: { type: "string" } },
})
if (values.replay && values.version) {
  throw new Error(
    "--replay는 저장된 버전을 사용합니다. 새 버전을 비교하려면 --version만 지정하세요.",
  )
}
const here = import.meta.dirname
const previous = values.replay && resolve(values.replay)
const results = join(here, "results")
await mkdir(results, { recursive: true })
const output = await mkdtemp(join(results, "compare-"))
const scratch = await mkdtemp(join(tmpdir(), "jds-compare-"))
const evaluator = join(output, "evaluator")
const require = createRequire(import.meta.url)
async function sha256(path) {
  return createHash("sha256")
    .update(await readFile(path))
    .digest("hex")
}
const summary = {
  node: process.version,
  platform: process.platform,
  arch: process.arch,
  tools: Object.fromEntries(
    ["playwright", "axe-core", "typescript", "vite"].map((name) => [
      name,
      require(name + "/package.json").version,
    ]),
  ),
  lockSha256: await sha256(join(here, "../../pnpm-lock.yaml")),
  variants: {},
}

try {
  let publishedVersion
  if (previous) {
    await cp(join(previous, "evaluator"), evaluator, { recursive: true })
  } else {
    publishedVersion =
      values.version ??
      execFileSync("npm", ["view", "@jongh/ui", "dist-tags.latest"], {
        encoding: "utf8",
      }).trim()
    await mkdir(evaluator)
    for (const file of ["grade.mjs", "profile.mjs", "starter"]) {
      await cp(join(here, file), join(evaluator, file), { recursive: true })
    }
  }
  for (const variant of ["before", "after"]) {
    const project = join(scratch, variant)
    const variantDir = join(output, variant)
    const snapshot = join(variantDir, "project")
    await mkdir(variantDir)
    if (previous) {
      await cp(join(previous, variant, "project"), project, { recursive: true })
      execFileSync("npm", ["ci", "--no-audit", "--no-fund"], {
        cwd: project,
        stdio: "inherit",
      })
    } else {
      await prepareProject(
        project,
        variant === "before" ? publishedVersion : undefined,
      )
      await cp(join(here, "reference.tsx"), join(project, "App.tsx"))
    }
    await cp(project, snapshot, {
      recursive: true,
      filter: (path) => basename(path) !== "node_modules",
    })
    const candidate = join(snapshot, "App.tsx")
    const grade = spawnSync(
      process.execPath,
      [
        join(evaluator, "grade.mjs"),
        "--project",
        project,
        "--candidate",
        candidate,
        "--output",
        variantDir,
      ],
      { stdio: ["ignore", "ignore", "inherit"] },
    )
    if (grade.error) throw grade.error
    const run = (await readdir(variantDir)).find((name) =>
      name.startsWith("run-"),
    )
    assert.ok(run, `채점 결과를 저장하지 못했습니다: ${variant}`)
    const artifacts = join(variantDir, "evaluation")
    await rename(join(variantDir, run), artifacts)
    const reportPath = join(variant, "evaluation", "report.json")
    const report = JSON.parse(await readFile(join(output, reportPath), "utf8"))
    assert.equal(grade.status, report.pass ? 0 : 1)
    summary.variants[variant] = {
      report: reportPath,
      candidateSha256: report.candidateSha256,
      taskSha256: await sha256(join(snapshot, "TASK.md")),
      packages: report.packages,
      typecheck: report.typecheck?.pass ?? null,
      chromium: report.chromium ?? null,
      checks: report.checks,
      screens: Object.fromEntries(
        Object.entries(report.screens).map(([width, checks]) => [
          width,
          Object.fromEntries(checks.map(({ label, pass }) => [label, pass])),
        ]),
      ),
      accessibility: Object.fromEntries(
        Object.entries(report.screens).map(([width, checks]) => [
          width,
          checks
            .flatMap((check) =>
              (check.violations ?? []).flatMap(({ rule, nodes }) =>
                nodes.map(({ target }) => JSON.stringify([rule, target])),
              ),
            )
            .sort(),
        ]),
      ),
      pass: report.pass,
      screenshots: {},
    }
    for (const file of (await readdir(artifacts)).filter((name) =>
      name.endsWith(".png"),
    )) {
      summary.variants[variant].screenshots[file] = await sha256(
        join(artifacts, file),
      )
    }
  }
  const { before, after } = summary.variants
  assert.equal(before.candidateSha256, after.candidateSha256)
  assert.equal(before.taskSha256, after.taskSha256)
  const regressions = []
  if (!before.chromium || !after.chromium)
    regressions.push("브라우저 평가 미완료")
  if (before.typecheck && !after.typecheck) regressions.push("공개 타입 검사")
  for (const [width, checks] of Object.entries(before.screens)) {
    for (const [label, passed] of Object.entries(checks)) {
      if (passed && !after.screens[width]?.[label])
        regressions.push(`${width}px · ${label}`)
    }
    for (const issue of after.accessibility[width] ?? []) {
      if (!before.accessibility[width].includes(issue))
        regressions.push(`${width}px · ${issue}`)
    }
  }
  if (regressions.length) {
    console.error("배포본 대비 회귀", regressions)
    process.exitCode = 1
  }
  await writeFile(
    join(output, "comparison.json"),
    JSON.stringify(summary, null, 2) + "\n",
  )
  for (const [name, variant] of Object.entries(summary.variants)) {
    const screens = Object.entries(variant.screens).map(([width, checks]) => {
      const results = Object.values(checks)
      return `${width}px ${results.filter(Boolean).length}/${results.length}`
    })
    console.log(
      [
        name,
        `tsc ${variant.typecheck === null ? "미실행" : variant.typecheck ? "통과" : "실패"}`,
        ...screens,
      ].join(" | "),
    )
  }
  console.log(join(output, "comparison.json"))
  if (previous) {
    const original = JSON.parse(
      await readFile(join(previous, "comparison.json"), "utf8"),
    )
    assert.deepEqual(
      summary,
      original,
      "저장한 환경 또는 재실행 결과가 달라졌습니다",
    )
  }
} finally {
  await rm(scratch, { recursive: true, force: true })
}
