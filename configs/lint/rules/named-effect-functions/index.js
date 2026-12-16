import { findVariable, ReferenceTracker } from "@eslint-community/eslint-utils"

import { reactUseEffect } from "../react-use-effect.js"

export default {
  meta: {
    type: "suggestion",
    schema: [],
    messages: {
      setup: "의미 있는 함수명을 붙이세요.",
      cleanup: "의미 있는 함수명을 붙이세요.",
    },
  },
  create({ sourceCode, report }) {
    const effects = new Set()

    function check(node, role) {
      if (!node) return
      switch (node.type) {
        case "TSAsExpression":
        case "TSTypeAssertion":
        case "TSNonNullExpression":
        case "TSSatisfiesExpression":
          return check(node.expression, role)
        case "ConditionalExpression":
          check(node.consequent, role)
          return check(node.alternate, role)
        case "Identifier": {
          if (role === "setup") {
            const definition = findVariable(sourceCode.getScope(node), node)
              ?.defs[0]?.node
            const fn =
              definition?.type === "VariableDeclarator"
                ? definition.init
                : definition
            if (fn) effects.add(fn)
          }
          return
        }
        case "FunctionExpression":
        case "ArrowFunctionExpression":
          if (role === "setup") effects.add(node)
          if (node.id) return
          break
        case "MemberExpression":
          if (!node.computed || typeof node.property.value === "string") return
          break
        case "UnaryExpression":
          if (role === "cleanup" && node.operator === "void") return
          break
      }
      report({ node, messageId: role })
    }

    return {
      Program() {
        for (const { node } of reactUseEffect(
          sourceCode,
          ReferenceTracker.CALL,
        )) {
          check(node.arguments[0], "setup")
        }
      },
      ReturnStatement(node) {
        if (effects.has(sourceCode.getScope(node).variableScope.block)) {
          check(node.argument, "cleanup")
        }
      },
      "ArrowFunctionExpression[expression=true]"(node) {
        if (
          effects.has(node) &&
          [
            "ArrowFunctionExpression",
            "FunctionExpression",
            "ConditionalExpression",
          ].includes(node.body.type)
        ) {
          check(node.body, "cleanup")
        }
      },
    }
  },
}
