import { relative } from "node:path"

import * as ast from "@typescript/native/ast"
import * as ts from "@typescript/native/sync"

import type { ComponentGuide } from "./data"

function symbolFor(checker: ts.Checker, node: ast.Node) {
  const symbol = checker.getSymbolAtLocation(node)
  return symbol && symbol.flags & ts.SymbolFlags.Alias
    ? checker.getAliasedSymbol(symbol)
    : symbol
}

function factoryCall(decl: ast.VariableDeclaration, method: "meta" | "story") {
  const call = decl.initializer
  if (
    call &&
    ast.isCallExpression(call) &&
    ast.isPropertyAccessExpression(call.expression) &&
    call.expression.name.getText() === method
  )
    return call
}

function property(object: ast.Expression | undefined, name: string) {
  if (!object || !ast.isObjectLiteralExpression(object)) return
  for (const prop of object.properties) {
    if (ast.isPropertyAssignment(prop) && prop.name.getText() === name)
      return prop.initializer
  }
}

// Keep local helpers and imports used by the rendered example. Storybook play functions are separate.
function exampleSetup(
  nodes: ast.Node[],
  file: ast.SourceFile,
  checker: ts.Checker,
  publicNames: Map<ts.Symbol, string>,
  rendered: Set<string>,
  internalImports: Set<string>,
  uiRoot: string,
) {
  const statements = new Set<ast.Node>()
  function visit(node: ast.Node) {
    if (ast.isJsxOpeningElement(node) || ast.isJsxSelfClosingElement(node)) {
      let tag: ast.Node = node.tagName
      while (ast.isPropertyAccessExpression(tag)) tag = tag.expression
      const symbol = symbolFor(checker, tag)
      const name = symbol && publicNames.get(symbol)
      if (name) rendered.add(name)
    }
    if (ast.isIdentifier(node)) {
      const symbol = ast.isShorthandPropertyAssignment(node.parent)
        ? checker.getShorthandAssignmentValueSymbol(node.parent)
        : checker.getSymbolAtLocation(node)
      for (const handle of symbol?.declarations ?? []) {
        const declaration = handle.resolve()
        if (declaration?.getSourceFile() !== file) continue
        let top: ast.Node = declaration
        while (top.parent && top.parent !== file) top = top.parent
        if (
          statements.has(top) ||
          nodes.some((root) => root.pos >= top.pos && root.end <= top.end)
        )
          continue
        if (
          !ast.isImportDeclaration(top) &&
          !ast.isVariableStatement(top) &&
          !ast.isFunctionDeclaration(top) &&
          !ast.isTypeAliasDeclaration(top) &&
          !ast.isInterfaceDeclaration(top)
        )
          continue
        statements.add(top)
        if (!ast.isImportDeclaration(top)) top.forEachChild(visit)
      }
    }
    node.forEachChild(visit)
  }
  nodes.forEach(visit)
  return [...statements]
    .sort((a, b) => a.pos - b.pos)
    .map((node) => {
      if (!ast.isImportDeclaration(node) || !node.importClause)
        return node.getText(file)
      const bindings = node.importClause.namedBindings
      const names: ast.Identifier[] = []
      if (node.importClause.name) names.push(node.importClause.name)
      if (bindings && ast.isNamespaceImport(bindings)) names.push(bindings.name)
      else if (bindings)
        names.push(...bindings.elements.map((element) => element.name))
      const specifiers = []
      for (const name of names) {
        const symbol = symbolFor(checker, name)
        const exported = symbol && publicNames.get(symbol)
        if (!exported) {
          const module = checker.getSymbolAtLocation(node.moduleSpecifier)
          const source = module?.declarations[0]?.resolve()?.getSourceFile()
          if (source && source.fileName.startsWith(uiRoot + "/")) {
            internalImports.add(
              (node.moduleSpecifier as ast.StringLiteral).text,
            )
          }
          return node.getText(file)
        }
        const typeOnly = ast.isTypeOnlyImportDeclaration(name.parent)
        specifiers.push(
          (typeOnly ? "type " : "") +
            (name.text === exported ? exported : exported + " as " + name.text),
        )
      }
      return `import { ${specifiers.join(", ")} } from "@jongh/ui"`
    })
}

export function addStoryExamples(
  guide: ComponentGuide,
  publicNames: Map<ts.Symbol, string>,
  checker: ts.Checker,
  files: ast.SourceFile[],
  uiRoot: string,
) {
  for (const file of files) {
    const meta = file.statements
      .filter(ast.isVariableStatement)
      .flatMap((statement) => statement.declarationList.declarations)
      .map((decl) => factoryCall(decl, "meta"))
      .find(Boolean)?.arguments[0]
    if (!meta) continue
    const component = property(meta, "component")
    const symbol = component && symbolFor(checker, component)
    const componentName = symbol && publicNames.get(symbol)
    if (component && !componentName) continue
    const title = property(meta, "title")
    const subject =
      title && ast.isStringLiteral(title) && title.text.split("/").at(-1)

    for (const statement of file.statements) {
      if (
        !ast.isVariableStatement(statement) ||
        !statement.modifiers?.some(
          (m) => m.kind === ast.SyntaxKind.ExportKeyword,
        )
      )
        continue
      for (const decl of statement.declarationList.declarations) {
        const call = factoryCall(decl, "story")
        if (!call) continue
        const story = call.arguments[0]
        const args = [property(meta, "args"), property(story, "args")].filter(
          (node): node is ast.Expression => !!node,
        )
        const render = property(story, "render") ?? property(meta, "render")
        if (!render && !component) continue
        const nodes = [
          ...args,
          ...(render ? [render] : component ? [component] : []),
        ]
        const fields = []
        if (args.length)
          fields.push(
            "args: " +
              (args.length === 1
                ? args[0].getText()
                : "{ " +
                  args.map((a) => "..." + a.getText()).join(", ") +
                  " }"),
          )
        fields.push(
          "render: " +
            (render?.getText() ??
              `(args) => <${component!.getText()} {...args} />`),
        )
        const name = decl.name.getText()
        const rendered = new Set<string>()
        const internalImports = new Set<string>()
        const code = [
          ...exampleSetup(
            nodes,
            file,
            checker,
            publicNames,
            rendered,
            internalImports,
            uiRoot,
          ),
          `export const ${name} = {\n  ${fields.join(",\n  ")}\n}`,
        ].join("\n\n")
        const example = {
          name,
          source: relative(uiRoot, file.fileName).replaceAll("\\", "/"),
          code,
          ...(internalImports.size && {
            internalImports: [...internalImports],
          }),
        }
        // Compound stories can render other components alongside the one named in the title.
        const primary =
          componentName ??
          (subject && rendered.has(subject) ? subject : undefined)
        for (const owner of primary ? [primary] : rendered) {
          if (Object.hasOwn(guide, owner))
            (guide[owner].examples ??= []).push(example)
        }
      }
    }
  }
}
