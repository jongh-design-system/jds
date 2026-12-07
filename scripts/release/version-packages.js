import applyReleasePlan from "@changesets/apply-release-plan"
import assembleReleasePlan from "@changesets/assemble-release-plan"
import { readConfig } from "@changesets/config"
import readChangesets from "@changesets/read"
import { getPackages } from "@manypkg/get-packages"

import { nextDateVersion } from "./date-version.js"

const repositoryRoot = process.cwd()
const packages = await getPackages(repositoryRoot)
const configResult = await readConfig(repositoryRoot, packages)
for (const warning of configResult.warnings) console.warn(warning)
if (!configResult.config) {
  throw new Error(
    `Invalid Changesets config:\n${configResult.errors.join("\n")}`,
  )
}
const config = configResult.config
const changesets = await readChangesets(repositoryRoot)
const releasePlan = assembleReleasePlan(changesets, packages, config, undefined)

if (releasePlan.changesets.length === 0 || releasePlan.releases.length === 0) {
  throw new Error("Date versioning requires at least one non-empty Changeset")
}

const dateParts = new Intl.DateTimeFormat("en-US", {
  timeZone: "Asia/Seoul",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
}).formatToParts(new Date())
const dateFields = Object.fromEntries(
  dateParts.map((part) => [part.type, part.value]),
)
const date = `${dateFields.year}${dateFields.month}${dateFields.day}`

for (const release of releasePlan.releases) {
  if (release.type !== "none")
    release.newVersion = nextDateVersion(release, date)
}

await applyReleasePlan(releasePlan, packages, config)

console.table(
  releasePlan.releases
    .filter((release) => release.type !== "none")
    .map((release) => ({
      package: release.name,
      type: release.type,
      version: release.newVersion,
    })),
)
