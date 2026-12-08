import { relative } from "node:path"

import ts from "typescript"

import type { ComponentGuide } from "./data"

function symbolFor(checker: ts.TypeChecker, node: ts.Node) {
  const symbol = checker.getSymbolAtLocation(node)
  return symbol && symbol.flags & ts.SymbolFlags.Alias
    ? checker.getAliasedSymbol(symbol)
    : symbol
}

function storyObject(
  expression: ts.Expression,
  checker: ts.TypeChecker,
): ts.ObjectLiteralExpression | undefined {
  while (
    ts.isSatisfiesExpression(expression) ||
    ts.isAsExpression(expression) ||
    ts.isParenthesizedExpression(expression)
  )
    expression = expression.expression
  if (ts.isIdentifier(expression)) {
    const decl = symbolFor(checker, expression)?.valueDeclaration
    if (
      decl &&
      ts.isVariableDeclaration(decl) &&
      decl.initializer &&
      !ts.isIdentifier(decl.initializer)
    )
      return storyObject(decl.initializer, checker)
  }
  return ts.isObjectLiteralExpression(expression) ? expression : undefined
}

function property(object: ts.ObjectLiteralExpression, name: string) {
  const node = object.properties.find((prop) => prop.name?.getText() === name)
  return node && ts.isPropertyAssignment(node) ? node.initializer : undefined
}

// Keep local helpers and imports used by the rendered example. Storybook play functions are separate.
function exampleSetup(
  nodes: ts.Node[],
  file: ts.SourceFile,
  checker: ts.TypeChecker,
  publicNames: Map<ts.Symbol, string>,
  rendered: Set<string>,
  internalImports: Set<string>,
  uiRoot: string,
) {
  const statements = new Set<ts.Node>()
  function visit(node: ts.Node) {
    if (ts.isJsxOpeningElement(node) || ts.isJsxSelfClosingElement(node)) {
      let tag: ts.Node = node.tagName
      while (ts.isPropertyAccessExpression(tag)) tag = tag.expression
      const symbol = symbolFor(checker, tag)
      const name = symbol && publicNames.get(symbol)
      if (name) rendered.add(name)
    }
    if (ts.isIdentifier(node)) {
      const symbol = ts.isShorthandPropertyAssignment(node.parent)
        ? checker.getShorthandAssignmentValueSymbol(node.parent)
        : checker.getSymbolAtLocation(node)
      for (const declaration of symbol?.declarations ?? []) {
        if (declaration.getSourceFile() !== file) continue
        let top: ts.Node = declaration
        while (top.parent && top.parent !== file) top = top.parent
        if (
          statements.has(top) ||
          nodes.some((root) => root.pos >= top.pos && root.end <= top.end)
        )
          continue
        if (
          !ts.isImportDeclaration(top) &&
          !ts.isVariableStatement(top) &&
          !ts.isFunctionDeclaration(top) &&
          !ts.isTypeAliasDeclaration(top) &&
          !ts.isInterfaceDeclaration(top)
        )
          continue
        statements.add(top)
        if (!ts.isImportDeclaration(top)) ts.forEachChild(top, visit)
      }
    }
    ts.forEachChild(node, visit)
  }
  nodes.forEach(visit)
  return [...statements]
    .sort((a, b) => a.pos - b.pos)
    .map((node) => {
      if (!ts.isImportDeclaration(node) || !node.importClause)
        return node.getText(file)
      const bindings = node.importClause.namedBindings
      const names: ts.Identifier[] = []
      if (node.importClause.name) names.push(node.importClause.name)
      if (bindings && ts.isNamespaceImport(bindings)) names.push(bindings.name)
      else if (bindings)
        names.push(...bindings.elements.map((element) => element.name))
      const specifiers = []
      for (const name of names) {
        const symbol = symbolFor(checker, name)
        const exported = symbol && publicNames.get(symbol)
        if (!exported) {
          const module = checker.getSymbolAtLocation(node.moduleSpecifier)
          const source = module?.declarations?.[0]?.getSourceFile()
          if (source && source.fileName.startsWith(uiRoot + "/")) {
            internalImports.add((node.moduleSpecifier as ts.StringLiteral).text)
          }
          return node.getText(file)
        }
        const typeOnly =
          node.importClause.isTypeOnly ||
          (ts.isImportSpecifier(name.parent) && name.parent.isTypeOnly)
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
  checker: ts.TypeChecker,
  files: ts.SourceFile[],
  uiRoot: string,
) {
  for (const file of files) {
    const assignment = file.statements.find(ts.isExportAssignment)
    if (!assignment) continue
    const meta = storyObject(assignment.expression, checker)
    if (!meta) continue
    const component = property(meta, "component")
    const owners = new Set<string>()
    const register = (node: ts.Node) => {
      const symbol = symbolFor(checker, node)
      const name = symbol && publicNames.get(symbol)
      if (name && Object.hasOwn(guide, name)) owners.add(name)
    }
    if (component) register(component)
    else {
      // A namespace such as Select can be the subject of Meta<typeof Select>.
      const metaExpression = ts.isIdentifier(assignment.expression)
        ? symbolFor(checker, assignment.expression)?.valueDeclaration
        : assignment.expression
      function findSubject(node: ts.Node) {
        if (ts.isTypeQueryNode(node)) register(node.exprName)
        else ts.forEachChild(node, findSubject)
      }
      if (metaExpression) findSubject(metaExpression)
    }
    if (component && !owners.size) continue

    for (const statement of file.statements) {
      if (
        !ts.isVariableStatement(statement) ||
        !statement.modifiers?.some(
          (m) => m.kind === ts.SyntaxKind.ExportKeyword,
        )
      )
        continue
      for (const decl of statement.declarationList.declarations) {
        if (!decl.initializer) continue
        const story = storyObject(decl.initializer, checker)
        if (!story) continue
        const args = [property(meta, "args"), property(story, "args")].filter(
          (node): node is ts.Expression => !!node,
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
