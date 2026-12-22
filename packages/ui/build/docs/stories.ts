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

function storyObject(
  expression: ast.Expression,
  checker: ts.Checker,
): ast.ObjectLiteralExpression | undefined {
  while (
    ast.isSatisfiesExpression(expression) ||
    ast.isAsExpression(expression) ||
    ast.isParenthesizedExpression(expression)
  )
    expression = expression.expression
  if (ast.isIdentifier(expression)) {
    const decl = symbolFor(checker, expression)?.valueDeclaration?.resolve()
    if (
      decl &&
      ast.isVariableDeclaration(decl) &&
      decl.initializer &&
      !ast.isIdentifier(decl.initializer)
    )
      return storyObject(decl.initializer, checker)
  }
  return ast.isObjectLiteralExpression(expression) ? expression : undefined
}

function property(object: ast.ObjectLiteralExpression, name: string) {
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
    const assignment = file.statements.find(ast.isExportAssignment)
    if (!assignment) continue
    const meta = storyObject(assignment.expression, checker)
    if (!meta) continue
    const component = property(meta, "component")
    const owners = new Set<string>()
    const register = (node: ast.Node) => {
      const symbol = symbolFor(checker, node)
      const name = symbol && publicNames.get(symbol)
      if (name && Object.hasOwn(guide, name)) owners.add(name)
    }
    if (component) register(component)
    else {
      // A namespace such as Select can be the subject of Meta<typeof Select>.
      const metaExpression = ast.isIdentifier(assignment.expression)
        ? symbolFor(checker, assignment.expression)?.valueDeclaration?.resolve()
        : assignment.expression
      function findSubject(node: ast.Node) {
        if (ast.isTypeQueryNode(node)) register(node.exprName)
        else node.forEachChild(findSubject)
      }
      if (metaExpression) findSubject(metaExpression)
    }
    if (component && !owners.size) continue

    for (const statement of file.statements) {
      if (
        !ast.isVariableStatement(statement) ||
        !statement.modifiers?.some(
          (m) => m.kind === ast.SyntaxKind.ExportKeyword,
        )
      )
        continue
      for (const decl of statement.declarationList.declarations) {
        if (!decl.initializer) continue
        const story = storyObject(decl.initializer, checker)
        if (!story) continue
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
        for (const owner of owners.size ? owners : rendered) {
          if (Object.hasOwn(guide, owner))
            (guide[owner].examples ??= []).push(example)
        }
      }
    }
  }
}
