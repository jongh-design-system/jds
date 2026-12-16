import { ReferenceTracker } from "@eslint-community/eslint-utils"

import { reactUseEffect } from "../react-use-effect.js"

export default {
  meta: {
    type: "problem",
    schema: [],
    messages: {
      direct:
        "useEffect 없이 구현할 수 있는지 먼저 검토하세요. 예외가 필요하다면 이 컴포넌트에서 직접 사용해야 하는 이유와 근거가 되는 공식 문서 또는 참고 구현의 링크를 주석에 남기고, 해당 호출에만 예외를 적용하세요.",
    },
  },
  create({ sourceCode, report }) {
    return {
      Program() {
        for (const { node } of reactUseEffect(
          sourceCode,
          ReferenceTracker.READ,
        )) {
          if (node.type === "ImportSpecifier") {
            const [binding] = sourceCode.getDeclaredVariables(node)
            for (const ref of binding.references) {
              if (
                ref.isRead() &&
                ref.isValueReference !== false &&
                !sourceCode
                  .getAncestors(ref.identifier)
                  .some((n) => n.type === "TSTypeQuery")
              ) {
                report({ node: ref.identifier, messageId: "direct" })
              }
            }
          } else if (
            node.type !== "ExportAllDeclaration" &&
            node.exportKind !== "type" &&
            node.parent.exportKind !== "type"
          ) {
            report({ node, messageId: "direct" })
          }
        }
      },
    }
  },
}
