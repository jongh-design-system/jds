import { test } from "node:test"
import { fileURLToPath } from "node:url"

import { RuleTester } from "oxlint/plugins-dev"

import rule from "./index.js"

const filename = fileURLToPath(new URL("./sample.tsx", import.meta.url))

RuleTester.it = test
new RuleTester().run("no-aria-prop-alias", rule, {
  valid: [
    {
      filename,
      code: 'import type { AriaAttributes } from "react"; function Toggle(props: Pick<AriaAttributes, "aria-selected">) {}',
    },
  ],
  invalid: [
    {
      filename,
      code: 'import "react"\nfunction Toggle(props: Pick<HTMLElement, "ariaSelected">) {}',
      errors: [
        {
          messageId: "alias",
          line: 2,
          column: 9,
          endColumn: 15,
          data: { name: "ariaSelected", canonical: "aria-selected" },
        },
      ],
    },
    {
      filename,
      code: `
    import { Component, forwardRef, memo, type ComponentProps } from "react"

    interface Options extends ComponentProps<"button"> { ariaExpanded?: boolean }
    function Toggle(p: Options) { return <button /> }
    const Wrapped = memo(Toggle)
    const Field = forwardRef<HTMLInputElement, { ariaDescribedBy: string }>(() => <input />)
    const Pane = (p: { kind: "open"; ariaHidden: boolean } | { kind: "closed" }) => null
    class Notice extends Component<{ ariaLive: string }> { render() { return null } }

    function Link({ "aria-current": ariaCurrent }: ComponentProps<"a">) { return <a /> }
    const Other = (p: { ariaSettings?: string; isBusy?: boolean; tabindex?: number }) => null
    const data = { ariaAtomic: true }
    function read(p: { ariaSelected: boolean }) { return p.ariaSelected }
  `,
      errors: [
        {
          messageId: "alias",
          line: 4,
          data: { name: "ariaExpanded", canonical: "aria-expanded" },
        },
        {
          messageId: "alias",
          line: 7,
          data: { name: "ariaDescribedBy", canonical: "aria-describedby" },
        },
        {
          messageId: "alias",
          line: 8,
          data: { name: "ariaHidden", canonical: "aria-hidden" },
        },
        {
          messageId: "alias",
          line: 9,
          data: { name: "ariaLive", canonical: "aria-live" },
        },
      ],
    },
  ],
})
