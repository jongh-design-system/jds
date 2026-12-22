import { dirname, join, relative, resolve, sep } from "node:path"

import * as ast from "@typescript/native/ast"
import * as ts from "@typescript/native/sync"

import { ComponentGuideSchema } from "../../panda/component"
import { recipes, slotRecipes } from "../../src/recipes"
import type { ComponentEntry, ComponentGuide, Prop, Props } from "./data"
import { addStoryExamples } from "./stories"

type Style = Partial<ComponentGuideSchema> & {
  slots?: readonly string[]
  variants?: Record<string, Record<string, unknown>>
  defaultVariants?: Record<string, unknown>
}
const styles: Record<string, Style> = { ...recipes, ...slotRecipes }
const componentName = /^[A-Z]/

function componentStyle(
  file: ast.SourceFile,
  program: ts.Program,
  checker: ts.Checker,
) {
  const source = program.getSourceFile(join(dirname(file.fileName), "style.ts"))
  const module = source && checker.getSymbolAtLocation(source)
  if (!module) return
  const localStyles = new Set(
    checker.getExportsOfModule(module).map((symbol) => symbol.name),
  )
  for (const node of file.statements) {
    if (
      !ast.isImportDeclaration(node) ||
      !ast.isStringLiteral(node.moduleSpecifier) ||
      node.moduleSpecifier.text !== "@styled-system/recipes"
    )
      continue
    const imports = node.importClause?.namedBindings
    if (!imports || !ast.isNamedImports(imports)) continue
    for (const item of imports.elements) {
      if (item.isTypeOnly) continue
      const name = (item.propertyName ?? item.name).text
      if (!localStyles.has(name)) continue
      const style = styles[name]
      if (style?.description) {
        ComponentGuideSchema.parse(style)
        return style
      }
    }
  }
}

function componentProps(
  api: ts.API,
  checker: ts.Checker,
  symbol: ts.Symbol,
  markdownProps: Set<Prop>,
  style?: Style,
): Props {
  const decl = symbol.valueDeclaration?.resolve()
  if (!decl) return []
  const component = checker.getTypeOfSymbolAtLocation(symbol, decl)
  const members = component.isUnionType() ? component.getTypes() : [component]
  const propTypes = new Set<ts.Type>()
  let withoutProps = false
  for (const member of members) {
    const signatures = [
      ...member.getCallSignatures(),
      ...member.getConstructSignatures(),
    ]
    for (const signature of signatures) {
      const parameter = signature.getParameters()[0]
      if (!parameter) {
        withoutProps = true
        continue
      }
      const type = checker.getTypeOfSymbolAtLocation(parameter, decl)
      for (const branch of type.isUnionType() ? type.getTypes() : [type])
        propTypes.add(branch)
    }
  }
  if (!propTypes.size) return withoutProps ? [{}] : []
  return [...propTypes].map((branch) => {
    const props = checker.getPropertiesOfType(branch)
    // Batch native compiler requests per branch instead of round-tripping per prop.
    const types = api.batch(
      ...props.map((prop) => checker.getTypeOfSymbolAtLocation.gen(prop, decl)),
    )
    const typeNames = api.batch(
      ...types.map((type) =>
        checker.typeToString.gen(
          type,
          decl,
          ts.TypeFormatFlags.NoTruncation |
            ts.TypeFormatFlags.UseAliasDefinedOutsideCurrentScope,
        ),
      ),
    )
    return Object.fromEntries(
      props.map((prop, index) => {
        const name = prop.name
        const options = style?.variants?.[name]
        const field: Prop = {
          type: typeNames[index],
          required: !(prop.flags & ts.SymbolFlags.Optional),
          ...(options && {
            options: Object.keys(options),
            default: style?.defaultVariants?.[name],
          }),
        }
        // Markdown lists component-specific props. JSON exposes the complete public API.
        if (
          options ||
          prop.declarations.some(
            ({ path }) =>
              !path.includes("/@types/react/") &&
              !path.includes("/styled-system/"),
          )
        )
          markdownProps.add(field)
        return [name, field]
      }),
    )
  })
}

export function createComponentGuide(uiRoot: string) {
  using api = new ts.API()
  const parsed = api.parseConfigFile(join(uiRoot, "tsconfig.json"))
  const entryPath = resolve(uiRoot, "src/index.ts")
  const stories = parsed.fileNames.filter((name) =>
    name.endsWith(".stories.tsx"),
  )
  const error = parsed.errors.find(
    (diagnostic) => diagnostic.category === ts.DiagnosticCategory.Error,
  )
  if (error) throw new Error(ts.flattenDiagnosticMessage(error, "\n"))
  using program = api.createProgram(
    [entryPath, join(uiRoot, "src/recipes.ts"), ...stories],
    parsed.options,
  )
  const checker = program.getProject().checker
  const entry = program.getSourceFile(entryPath)!
  const guide: ComponentGuide = {}
  const markdownProps = new Set<Prop>()
  const publicNames = new Map<ts.Symbol, string>()

  for (const exported of checker.getExportsOfModule(
    checker.getSymbolAtLocation(entry)!,
  )) {
    const symbol =
      exported.flags & ts.SymbolFlags.Alias
        ? checker.getAliasedSymbol(exported)
        : exported
    const name = exported.name
    publicNames.set(symbol, name)
    const declaration = symbol.valueDeclaration?.resolve()
    if (!declaration || !componentName.test(name)) continue
    const file = declaration.getSourceFile()
    const location = relative(join(uiRoot, "src"), file.fileName).split(sep)
    if (
      location[0] !== "component" &&
      !(location[0] === "icon" && location[1] !== "generated")
    )
      continue
    const diagnostics = program.getSemanticDiagnostics(file.fileName)
    if (diagnostics.length)
      throw new Error(
        `Cannot extract ${name} props: ${ts.flattenDiagnosticMessage(diagnostics[0], "\n")}`,
      )
    const style = componentStyle(file, program, checker)
    const overview =
      style?.description ?? symbol.getDocumentationComment(checker)
    const item: ComponentEntry = { overview }
    if (ast.isSourceFile(declaration)) {
      item.parts = {}
      for (const member of checker.getExportsOfModule(symbol)) {
        const part =
          member.flags & ts.SymbolFlags.Alias
            ? checker.getAliasedSymbol(member)
            : member
        if (!part.valueDeclaration || !componentName.test(member.name)) continue
        const props = componentProps(
          api,
          checker,
          part,
          markdownProps,
          member.name === "Root" ? style : undefined,
        )
        if (props.length) item.parts[member.name] = props
      }
      if (!Object.keys(item.parts).length) continue
    } else {
      item.props = componentProps(api, checker, symbol, markdownProps, style)
      if (!item.props.length) continue
    }
    if (!overview) throw new Error(`Missing component description: ${name}`)
    if (style?.slots) item.slots = [...style.slots]
    if (style?.bestPractices) item["best-practices"] = style.bestPractices
    guide[name] = item
  }
  addStoryExamples(
    guide,
    publicNames,
    checker,
    stories.map((path) => program.getSourceFile(path)!),
    uiRoot,
  )
  return { components: guide, markdownProps }
}
