import assert from "node:assert/strict"
import test from "node:test"

import { assembleReleasePlan } from "@changesets/assemble-release-plan"
import { readConfig } from "@changesets/config"
import { getPackages } from "@manypkg/get-packages"

import { nextDateVersion } from "./date-version.js"

test("a changeset for either package releases both at the same date version", async () => {
  const root = process.cwd()
  const workspace = await getPackages(root)
  const { config } = await readConfig(root, workspace)
  const previous = { "@jongh/ui": "2.20260914.1", "@jongh/cli": "5.20260905.1" }
  for (const { packageJson } of workspace.packages) {
    if (previous[packageJson.name])
      packageJson.version = previous[packageJson.name]
  }
  for (const name of Object.keys(previous)) {
    const changeset = {
      id: "guide",
      summary: "Guide",
      releases: [{ name, type: "minor" }],
    }
    const { releases } = assembleReleasePlan([changeset], workspace, config)
    assert.deepEqual(
      Object.fromEntries(
        releases
          .filter((r) => r.type !== "none")
          .map((r) => [r.name, nextDateVersion(r, "20261207")]),
      ),
      {
        "@jongh/ui": "5.20261207.1",
        "@jongh/cli": "5.20261207.1",
      },
    )
  }
})

test("same-day releases increment the sequence and a new date resets it", () => {
  const release = { oldVersion: "5.20261207.2", type: "patch" }
  assert.equal(nextDateVersion(release, "20261207"), "5.20261207.3")
  assert.equal(nextDateVersion(release, "20261208"), "5.20261208.1")
  assert.throws(() => nextDateVersion(release, "20261206"), /precedes/)
})

test("a breaking change increments the shared major", () => {
  assert.equal(
    nextDateVersion({ oldVersion: "5.20261207.2", type: "major" }, "20261207"),
    "6.20261207.1",
  )
})
