import { expect, it } from "vitest"

import { createTokenGuide } from "./tokens"

it("keeps inherited tokens and applies the declared theme to the same token names", () => {
  const declaration = {
    description: "Type scale",
    t1: {
      DEFAULT: { value: "1rem", description: "Scalable" },
      static: { value: "16px" },
    },
  }
  const compact = { t1: { DEFAULT: { value: "0.875rem" } } }
  const { fontSizes } = createTokenGuide({
    fontSizes: { ...declaration, themes: { compact } },
  })

  expect(fontSizes.scale.map(({ name, value }) => [name, value])).toEqual([
    ["t1", "1rem"],
    ["t1.static", "16px"],
  ])
  expect(fontSizes.themes?.compact.scale).toEqual([
    { name: "t1", value: "0.875rem", description: "Scalable" },
    { name: "t1.static", value: "16px" },
  ])
})
