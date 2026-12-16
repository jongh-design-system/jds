import { test } from "node:test"

import { RuleTester } from "oxlint/plugins-dev"

import rule from "./index.js"

RuleTester.it = test
new RuleTester().run("naming-convention", rule, {
  valid: [
    {
      filename: "sample.ts",
      code: "type Shape = string; interface Size {} const KEY_NAME = 0; function Read() {}",
    },
  ],
  invalid: [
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
