import { basename } from "node:path"

export default {
  meta: {
    type: "suggestion",
    messages: {
      filename: "파일명은 대문자로 시작할 수 없습니다.",
      variable: "변수명은 camelCase, PascalCase 또는 UPPER_CASE를 사용하세요.",
      fn: "함수명은 camelCase 또는 PascalCase를 사용하세요.",
      type: "타입 이름은 PascalCase를 사용하세요.",
    },
  },
  create(context) {
    return {
      Program() {
        const filename = basename(context.filename)
        if (/^[A-Z].*\.(?:js|jsx|ts|tsx|mjs|mts|cjs|cts)$/.test(filename)) {
          context.report({ loc: { line: 1, column: 0 }, messageId: "filename" })
        }
      },
      VariableDeclarator(node) {
        for (const binding of context.sourceCode.getDeclaredVariables(node)) {
          const name = binding.name.replace(/^_/, "")
          if (
            name.includes("_") &&
            (name !== name.toUpperCase() || /^_|__|_$/.test(name))
          ) {
            context.report({
              node: binding.identifiers[0],
              messageId: "variable",
            })
          }
        }
      },
      ":matches(FunctionDeclaration, FunctionExpression, TSDeclareFunction) > Identifier.id[name=/_/]"(
        node,
      ) {
        context.report({ node, messageId: "fn" })
      },
      ":matches(TSInterfaceDeclaration, TSTypeAliasDeclaration) > Identifier.id"(
        node,
      ) {
        if (
          node.name[0] !== node.name[0].toUpperCase() ||
          node.name.includes("_")
        ) {
          context.report({ node, messageId: "type" })
        }
      },
    }
  },
}
