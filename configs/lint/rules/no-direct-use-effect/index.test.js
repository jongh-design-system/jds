import { test } from "node:test"

import { RuleTester } from "oxlint/plugins-dev"

import rule from "./index.js"

RuleTester.it = test
new RuleTester().run("no-direct-use-effect", rule, {
  valid: [],
  invalid: [
    {
      filename: "sample.ts",
      code: `import R, { useEffect as effect } from "react"
import * as Namespace from "react"
import { useEffect as unused } from "react"
import { useEffect as foreign } from "another-library"
type Hook = typeof effect
effect(function a() {})
const copied = R.useEffect
Namespace["useEffect"](function b() {})
const { useEffect: extracted } = R
foreign(() => {})
function example(effect, R) { effect(); R.useEffect() }
const copyNamed = effect
`,
      errors: [
        { messageId: "direct", line: 6 },
        { messageId: "direct", line: 7 },
        { messageId: "direct", line: 8 },
        { messageId: "direct", line: 9 },
        { messageId: "direct", line: 12 },
      ],
    },
  ],
})
