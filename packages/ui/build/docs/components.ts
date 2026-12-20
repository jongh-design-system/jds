import { dirname, join, relative, resolve, sep } from "node:path"

import ts from "typescript"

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
  file: ts.SourceFile,
  program: ts.Program,
  checker: ts.TypeChecker,
) {
  const source = program.getSourceFile(join(dirname(file.fileName), "style.ts"))
  const module = source && checker.getSymbolAtLocation(source)
  if (!module) return
  const localStyles = new Set(
    checker.getExportsOfModule(module).map((symbol) => symbol.name),
  )
  for (const node of file.statements) {
    if (
      !ts.isImportDeclaration(node) ||
      !ts.isStringLiteral(node.moduleSpecifier) ||
      node.moduleSpecifier.text !== "@styled-system/recipes"
    )
      continue
    const imports = node.importClause?.namedBindings
    if (!imports || !ts.isNamedImports(imports)) continue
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
  checker: ts.TypeChecker,
  symbol: ts.Symbol,
  markdownProps: Set<Prop>,
  style?: Style,
): Props {
  const decl = symbol.valueDeclaration
  if (!decl) return []
  const component = checker.getTypeOfSymbolAtLocation(symbol, decl)
  const members = component.isUnion() ? component.types : [component]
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
      for (const branch of type.isUnion() ? type.types : [type])
        propTypes.add(branch)
    }
  }
  if (!propTypes.size) return withoutProps ? [{}] : []
  return [...propTypes].map((branch) =>
    Object.fromEntries(
      checker.getPropertiesOfType(branch).map((prop) => {
        const name = prop.getName()
        const options = style?.variants?.[name]
        const field: Prop = {
          type: checker.typeToString(
            checker.getTypeOfSymbolAtLocation(prop, decl),
            decl,
            ts.TypeFormatFlags.NoTruncation |
              ts.TypeFormatFlags.UseAliasDefinedOutsideCurrentScope,
          ),
          required: !(prop.flags & ts.SymbolFlags.Optional),
          ...(options && {
            options: Object.keys(options),
            default: style?.defaultVariants?.[name],
          }),
        }
        // Markdown lists component-specific props. JSON exposes the complete public API.
        if (
          options ||
          prop.declarations?.some((declaration) => {
            const file = declaration.getSourceFile().fileName
            return (
              !file.includes("/@types/react/") &&
              !file.includes("/styled-system/")
            )
          })
        )
          markdownProps.add(field)
        return [name, field]
      }),
    ),
  )
}

export function createComponentGuide(uiRoot: string) {
  const path = join(uiRoot, "tsconfig.json")
  const config = ts.readConfigFile(path, ts.sys.readFile)
  if (config.error)
    throw new Error(
      ts.flattenDiagnosticMessageText(config.error.messageText, "\n"),
    )
  const parsed = ts.parseJsonConfigFileContent(
    config.config,
    ts.sys,
    uiRoot,
    {},
    path,
  )
  const entryPath = resolve(uiRoot, "src/index.ts")
  const stories = parsed.fileNames.filter((name) =>
    name.endsWith(".stories.tsx"),
  )
  const error = parsed.errors.find(
    (diagnostic) => diagnostic.category === ts.DiagnosticCategory.Error,
  )
  if (error)
    throw new Error(ts.flattenDiagnosticMessageText(error.messageText, "\n"))
  const program = ts.createProgram(
    [entryPath, join(uiRoot, "src/recipes.ts"), ...stories],
    parsed.options,
  )
  const checker = program.getTypeChecker()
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
    const name = exported.getName()
    publicNames.set(symbol, name)
    const declaration = symbol.valueDeclaration
    if (!declaration || !componentName.test(name)) continue
    const file = declaration.getSourceFile()
    const location = relative(join(uiRoot, "src"), file.fileName).split(sep)
    if (
      location[0] !== "component" &&
      !(location[0] === "icon" && location[1] !== "generated")
    )
      continue
    const diagnostics = program.getSemanticDiagnostics(file)
    if (diagnostics.length)
      throw new Error(
        `Cannot extract ${name} props: ${ts.flattenDiagnosticMessageText(diagnostics[0].messageText, "\n")}`,
      )
    const style = componentStyle(file, program, checker)
    const overview =
      style?.description ??
      ts.displayPartsToString(symbol.getDocumentationComment(checker))
    const item: ComponentEntry = { overview }
    if (ts.isSourceFile(declaration)) {
      item.parts = {}
      for (const member of checker.getExportsOfModule(symbol)) {
        const part =
          member.flags & ts.SymbolFlags.Alias
            ? checker.getAliasedSymbol(member)
            : member
        if (!part.valueDeclaration || !componentName.test(member.name)) continue
        const props = componentProps(
          checker,
          part,
          markdownProps,
          member.name === "Root" ? style : undefined,
        )
        if (props.length) item.parts[member.name] = props
      }
      if (!Object.keys(item.parts).length) continue
    } else {
      item.props = componentProps(checker, symbol, markdownProps, style)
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
