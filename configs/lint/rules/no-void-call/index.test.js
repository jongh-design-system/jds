import { test } from "node:test"

import { RuleTester } from "oxlint/plugins-dev"

import rule from "./index.js"

RuleTester.it = test
new RuleTester().run("no-void-call", rule, {
  valid: [
    {
      filename: "types.ts",
      code: "type Handler = () => void; function save(): Promise<void> { return Promise.resolve() }",
    },
    "void 0",
    "void handler",
  ],
  invalid: [
    { code: "void save()", errors: [{ messageId: "discarded" }] },
    { code: "void save?.()", errors: [{ messageId: "discarded" }] },
    { code: "void events?.close()", errors: [{ messageId: "discarded" }] },
  ],
})
