import { createProjectService } from "@typescript-eslint/project-service"
import ts from "typescript"

let service

export default {
  meta: {
    type: "problem",
    schema: [],
    messages: {
      alias:
        "React는 '{{canonical}}'을 제공합니다. ComponentProps에서 그대로 꺼내 쓰면 이 컴포넌트를 사용하는 사람도 '{{name}}'이라는 별도 이름을 기억할 필요가 없습니다.",
    },
  },
  create(context) {
    service ??= createProjectService().service
    service.openClientFile(context.filename, context.sourceCode.text)
    const program = service
      .getDefaultProjectForFile(context.filename, true)
      .getLanguageService()
      .getProgram()
    const file = program.getSourceFile(context.filename)
    const checker = program.getTypeChecker()
    const react = checker.resolveName(
      "React",
      undefined,
      ts.SymbolFlags.Namespace,
      false,
    )
    if (!react) return {}
    const aria = checker
      .getExportsOfModule(
        react.flags & ts.SymbolFlags.Alias
          ? checker.getAliasedSymbol(react)
          : react,
      )
      .find((symbol) => symbol.name === "AriaAttributes")
    if (!aria) return {}
    const attributes = checker.getDeclaredTypeOfSymbol(aria)
    const reported = new Set()

    return {
      ":matches(FunctionDeclaration, TSDeclareFunction, VariableDeclarator, ClassDeclaration)[id.name=/^[A-Z]/]"({
        id,
      }) {
        const location = ts.getTokenAtPosition(file, id.range[0])
        const component = checker.getTypeOfSymbolAtLocation(
          checker.getSymbolAtLocation(location),
          location,
        )
        const inputs = [
          ...component
            .getCallSignatures()
            .map((signature) => signature.getParameters()[0]),
          ...component.getConstructSignatures().map((signature) => {
            const instance = signature.getReturnType()
            return (
              instance.getProperty("render") && instance.getProperty("props")
            )
          }),
        ]
        for (const input of inputs) {
          if (!input) continue
          const type = checker.getTypeOfSymbolAtLocation(input, location)
          for (const branch of type.isUnion() ? type.types : [type]) {
            for (const prop of branch.getProperties()) {
              if (!/^aria/i.test(prop.name)) continue
              const canonical =
                "aria-" + prop.name.slice(4).replaceAll("-", "").toLowerCase()
              if (prop.name === canonical || !attributes.getProperty(canonical))
                continue

              const declaration = prop.declarations?.[0]?.name
              const [start, end] =
                declaration?.getSourceFile() === file
                  ? [declaration.getStart(file), declaration.end]
                  : id.range
              const diagnostic = start + ":" + prop.name
              if (reported.has(diagnostic)) continue
              reported.add(diagnostic)
              context.report({
                loc: {
                  start: context.sourceCode.getLocFromIndex(start),
                  end: context.sourceCode.getLocFromIndex(end),
                },
                messageId: "alias",
                data: { canonical, name: prop.name },
              })
            }
          }
        }
      },
    }
  },
}
