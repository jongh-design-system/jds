import type { DocgenMiddleware } from "storybook/internal/types"

type ReactProp = {
  name: string
  type: { name: string }
  required: boolean
  description: string
  defaultValue: unknown
  parent?: unknown
  declarations?: unknown
}

type ReactMeta = {
  props: Record<string, ReactProp>
  hiddenProps?: { fileName: string; count: number }[]
}

export function createDocgenProvider(): DocgenMiddleware {
  return (next) => async (input) => {
    const doc = await next(input)
    if (!doc || input.detail === "basic") return doc

    for (const part of [doc, ...Object.values(doc.subcomponents ?? {})]) {
      const meta = part.reactComponentMeta as ReactMeta | undefined
      if (!meta) continue

      for (const [key, prop] of Object.entries(meta.props)) {
        // Panda's mapped conditions have no prop declaration of their own.
        if (
          prop.type.name === "SystemStyleObject" &&
          !prop.parent &&
          !prop.declarations
        ) {
          delete meta.props[key]
          delete part.argTypes?.[key]
        }
      }

      // Storybook groups inherited React props instead of listing them individually.
      const inherited = meta.hiddenProps?.find(({ fileName }) =>
        fileName.includes("@types/react/"),
      )
      for (const prop of part.jsDocTags?.prop ?? []) {
        const match = /^\{(.+?)\} \[([\w-]+)\] - (.+)$/.exec(prop)
        if (!match) throw new Error(`${part.name}: invalid @prop ${prop}`)
        const [, type, name, description] = match
        if (Object.hasOwn(meta.props, name)) continue
        meta.props[name] = {
          name,
          type: { name: type },
          required: false,
          description,
          defaultValue: null,
        }
        if (inherited) inherited.count--
        part.argTypes ??= {}
        part.argTypes[name] ??= {
          name,
          description,
          table: { type: { summary: type } },
        }
      }
    }
    return doc
  }
}
