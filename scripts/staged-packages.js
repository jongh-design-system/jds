import { resolve, sep } from "node:path"

import { getPackages } from "@manypkg/get-packages"

export async function getStagedPackages(files) {
  const { packages } = await getPackages(process.cwd())
  packages.sort((a, b) => b.dir.length - a.dir.length)
  const names = new Set()
  for (const file of files) {
    const path = resolve(file)
    const owner = packages.find(({ dir }) => path.startsWith(dir + sep))
    if (owner) names.add(owner.packageJson.name)
  }
  return [...names]
}
