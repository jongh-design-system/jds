import { glob, readFile } from "node:fs/promises"
import { join, resolve } from "node:path"

import type {
  DocsManifestRefEntry,
  JsonRef,
  MdxDocPayload,
} from "storybook/internal/core-server"
import type { DocgenPayload, StoryDocsPayload } from "storybook/internal/types"

type ComponentEntry = { name: string; docgen: JsonRef; stories: JsonRef }

export async function buildDocs(uiRoot: string, publicExports: string[]) {
  const root = join(uiRoot, "storybook-static/manifests")
  const files = new Map<string, string>()

  async function readJson(path: string) {
    return JSON.parse(await readFile(resolve(root, path), "utf8"))
  }

  async function dereference<T>({ $ref }: JsonRef): Promise<T> {
    const [file, pointer] = $ref.split("#/")
    const document = await readJson(file)
    return pointer.split("/").reduce((value, key) => value[key], document)
  }

  const { components } = await readJson("components.json")
  for (const { name, docgen, stories } of Object.values<ComponentEntry>(
    components,
  )) {
    const component = name.split(".")[0]
    if (!publicExports.includes(component)) continue
    const dir = "components/" + component
    const api = await dereference<DocgenPayload>(docgen)
    const examples = await dereference<StoryDocsPayload>(stories)
    for (const part of [api, ...Object.values(api.subcomponents ?? {})]) {
      if (!part.reactComponentMeta)
        throw new Error(
          `${part.path}: ${part.error?.message ?? "Missing React metadata"}`,
        )
    }
    files.set(`${dir}/docgen.json`, JSON.stringify(api, null, 2))
    files.set(`${dir}/stories.json`, JSON.stringify(examples, null, 2))
  }

  const { docs } = await readJson("docs.json")
  for (const { title, mdx } of Object.values<DocsManifestRefEntry>(docs)) {
    if (!title?.startsWith("Token/")) continue
    const name = title.slice("Token/".length).toLowerCase()
    const doc = await dereference<MdxDocPayload>(mdx)
    if (!doc.content)
      throw new Error(`${title}: ${doc.error?.message ?? "Missing MDX"}`)
    files.set(`tokens/${name}.mdx`, doc.content)
  }

  const patterns = join(uiRoot, "patterns")
  for await (const path of glob("**/*.pattern.md", { cwd: patterns })) {
    const file = "patterns/" + path.replace(/\.pattern\.md$/, ".md")
    files.set(file, await readFile(join(patterns, path), "utf8"))
  }
  return files
}
