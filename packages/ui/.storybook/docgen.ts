import type { DocgenMiddleware } from "storybook/internal/types"

type ReactProp = {
  type: { name: string }
  parent?: unknown
  declarations?: unknown
}

type ReactMeta = {
  props: Record<string, ReactProp>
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
    }
    return doc
  }
}
