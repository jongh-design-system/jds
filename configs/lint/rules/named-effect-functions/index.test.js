import { test } from "node:test"

import { RuleTester } from "oxlint/plugins-dev"

import rule from "./index.js"

RuleTester.it = test
new RuleTester().run("named-effect-functions", rule, {
  valid: [],
  invalid: [
    {
      filename: "sample.jsx",
      code: `import React, { useEffect as run } from "react"
import { useEffect as foreign } from "another-library"
run(function a() { return function b() {} })
run(function anyName() { if (!active) return; [1].map(() => () => {}); return undefined })
run(() => { return () => {} })
React.useEffect(function () {})
React["useEffect"](function a() { if (active) return function () {} })
function start() { return () => {} }
run(start)
function stop() {}
run(function whatever() { return stop })
run(function a() { return active ? function b() {} : () => {} })
foreign(() => () => {})
function shadow(run) { run(() => () => {}) }
const { useEffect: fromObject } = React
fromObject(() => () => {})
`,
      errors: [
        { messageId: "setup", line: 5 },
        { messageId: "cleanup", line: 5 },
        { messageId: "setup", line: 6 },
        { messageId: "cleanup", line: 7 },
        { messageId: "cleanup", line: 8 },
        { messageId: "cleanup", line: 12 },
        { messageId: "setup", line: 16 },
        { messageId: "cleanup", line: 16 },
      ],
    },
  ],
})
