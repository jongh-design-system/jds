import assert from "node:assert/strict"
import { execFileSync } from "node:child_process"
import { createHash } from "node:crypto"
import { existsSync } from "node:fs"
import {
  cp,
  mkdir,
  mkdtemp,
  readFile,
  realpath,
  rm,
  symlink,
  writeFile,
} from "node:fs/promises"
import { createRequire } from "node:module"
import { tmpdir } from "node:os"
import { basename, dirname, join, resolve } from "node:path"
import { parseArgs } from "node:util"

import { chromium } from "playwright"
import { build, preview } from "vite"

import { probe } from "./profile.mjs"

const { values } = parseArgs({
  options: {
    candidate: { type: "string" },
    project: { type: "string" },
    baseline: { type: "string" },
    output: { type: "string" },
    "self-test": { type: "boolean" },
  },
})
const here = import.meta.dirname
const dependencies = resolve(values.project ?? here, "node_modules")
const submission = values.candidate
  ? resolve(values.candidate)
  : values.project
    ? resolve(values.project, "App.tsx")
    : join(here, "reference.tsx")
const require = createRequire(import.meta.url)
const directory = await realpath(await mkdtemp(join(tmpdir(), "jds-consumer-")))
const outputRoot = resolve(values.output ?? join(here, "results"))
await mkdir(outputRoot, { recursive: true })
const output = await mkdtemp(join(outputRoot, "run-"))
const ui = await realpath(join(dependencies, "@jongh/ui"))
const manifest = JSON.parse(await readFile(join(ui, "package.json"), "utf8"))
const report = {
  task: "프로필 이름 편집",
  version: manifest.version,
  source: values.project ? "installed project" : "workspace build",
  candidate: submission,
  candidateSha256: createHash("sha256")
    .update(await readFile(submission))
    .digest("hex"),
  checks: [],
  screens: {},
}
if (values.project) {
  const lock = JSON.parse(
    await readFile(resolve(values.project, "package-lock.json"), "utf8"),
  )
  const { version, resolved, integrity } =
    lock.packages["node_modules/@jongh/ui"]
  report.packages = { "@jongh/ui": { version, resolved, integrity } }
}
const config = {
  configFile: false,
  root: directory,
  logLevel: "error",
  resolve: { dedupe: ["react", "react-dom"] },
}
const app = join(directory, "App.tsx")
const tsc = () =>
  execFileSync(
    process.execPath,
    [require.resolve("typescript/bin/tsc"), "-p", directory],
    { encoding: "utf8", stdio: "pipe" },
  )
let server
let browser
try {
  const installed = join(directory, "node_modules/@jongh/ui")
  if (values.project) {
    await cp(resolve(values.project), directory, {
      recursive: true,
      filter: (path) =>
        !["node_modules", ".git", "dist"].includes(basename(path)) &&
        !path.endsWith(".tgz"),
    })
    await symlink(dependencies, join(directory, "node_modules"), "dir")
  } else {
    await mkdir(installed, { recursive: true })
    await cp(join(ui, "package.json"), join(installed, "package.json"))
    await cp(join(ui, "dist"), join(installed, "dist"), { recursive: true })
    const fromPackage = createRequire(join(ui, "package.json"))
    for (const name of Object.keys(manifest.dependencies)) {
      const root = fromPackage.resolve
        .paths(name)
        .map((dir) => join(dir, name))
        .find((dir) => existsSync(join(dir, "package.json")))
      if (!root)
        throw new Error(`설치된 런타임 의존성을 찾을 수 없습니다: ${name}`)
      const target = join(directory, "node_modules", name)
      await mkdir(dirname(target), { recursive: true })
      await symlink(await realpath(root), target)
    }
    for (const name of ["react", "react-dom", "@types", "vite"]) {
      await symlink(
        join(dependencies, name),
        join(directory, "node_modules", name),
      )
    }
  }
  await cp(join(here, "starter"), directory, { recursive: true })
  if (values["self-test"]) {
    await writeFile(
      app,
      'import "missing-eval-control"; import { Button } from "@jongh/ui"; export default () => <Button imaginary />',
    )
    assert.throws(tsc, (error) => error.stdout.includes("imaginary"))
    await assert.rejects(build(config))
    report.checks.push("음성 대조군 · 잘못된 타입과 import를 각각 거부")
  }
  await cp(submission, app)
  try {
    tsc()
    report.typecheck = { pass: true }
    report.checks.push("공개 타입 검사")
  } catch (error) {
    if (error.status !== 2 && error.status !== 1) throw error
    report.typecheck = { pass: false, error: error.stdout }
  }
  const bundle = await build(config)
  report.checks.push("소비자 프로덕션 빌드")
  const uiDist = await realpath(join(installed, "dist"))
  const uiModules = bundle.output
    .filter((file) => file.type === "chunk")
    .flatMap((file) => Object.entries(file.modules))
    .filter(
      ([path, module]) =>
        path.startsWith(uiDist + "/") &&
        path.endsWith(".js") &&
        module.renderedLength > 0,
    )
  assert.ok(
    uiModules.length,
    "제출물 번들에서 사용한 @jongh/ui 컴포넌트를 찾을 수 없습니다",
  )
  report.checks.push("공개 UI 모듈 사용")
  server = await preview({ ...config, preview: { host: "127.0.0.1", port: 0 } })
  const url = `http://127.0.0.1:${server.httpServer.address().port}`
  browser = await chromium.launch()
  report.chromium = browser.version()
  for (const viewport of [
    { width: 1280, height: 800 },
    { width: 390, height: 844 },
  ]) {
    report.screens[viewport.width] = await probe(
      browser,
      url,
      viewport,
      output,
      values.baseline,
    )
  }
  report.pass =
    report.typecheck.pass &&
    Object.values(report.screens)
      .flat()
      .every((check) => check.pass)
} catch (error) {
  report.pass = false
  report.error = error.stdout || error.message
} finally {
  await browser?.close()
  await server?.close()
  await rm(directory, { recursive: true, force: true })
  await writeFile(
    join(output, "report.json"),
    JSON.stringify(report, null, 2) + "\n",
  )
}
for (const [width, checks] of Object.entries(report.screens)) {
  console.log(
    `${width}px: ${checks.filter((c) => c.pass).length}/${checks.length}`,
  )
  for (const check of checks.filter((c) => !c.pass))
    console.error(check.label, check.violations ?? check.error)
}
if (report.error) console.error(report.error)
if (report.typecheck?.error) console.error(report.typecheck.error)
console.log(output)
if (!report.pass) process.exitCode = 1
