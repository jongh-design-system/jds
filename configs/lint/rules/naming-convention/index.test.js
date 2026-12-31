import { test } from "node:test"

import { RuleTester } from "oxlint/plugins-dev"

import rule from "./index.js"

RuleTester.it = test
new RuleTester().run("naming-convention", rule, {
  valid: [
    { filename: "Layout/hStack.stories.tsx", code: "export const HStack = 1" },
    { filename: "Guide.md", code: "" },
    {
      filename: "sample.ts",
      code: "type Shape = string; interface Size {} const KEY_NAME = 0; function Read() {}",
    },
  ],
  invalid: [
    ...["js", "jsx", "ts", "tsx", "mjs", "mts", "cjs", "cts"].map((ext) => ({
      filename: `layout/Box.stories.${ext}`,
      code: `// Box.stories.${ext}`,
      errors: [{ messageId: "filename" }],
    })),
    {
      filename: "sample.ts",
      code: "type shape = string; interface bad_type {} const { bad_name } = input; function read_item() {}",
      errors: [
        { messageId: "type" },
        { messageId: "type" },
        { messageId: "variable" },
        { messageId: "fn" },
      ],
    },
  ],
})
