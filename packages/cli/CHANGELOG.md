# @jongh/cli

## 6.20261216.1

### Patch Changes

- 9f15dd3: Report the document and field when an installed UI package provides incompatible token or component guide data.

## 6.20261208.1

### Major Changes

- 179a965: Read token and component references and shared patterns from the @jongh/ui package installed in the current project. To use these guide commands, install a UI release that includes dist/docs lookup data. Project-local patterns remain available with --project.

## 5.20261207.1

### Minor Changes

- 8bef0e7: Query design tokens with `guide <category> [section]` and public React components with `guide component <name> [section]`. The CLI includes the guides generated from the matching UI version and works offline. UI and CLI now share a release version. UI consumers on the 2.x line can update their dependency range to 5.x to receive this release.

## 5.20260905.1

### Patch Changes

- cc56c6f: Fixes distributed UI recipe modules failing during import with `p is not a function` by ensuring Panda runtime helpers are initialized independently of the public entry. The CLI package is republished with the corresponding updated package artifacts. No migration is required.

## 5.20260902.1

### Major Changes

- 4527f23: Simplify the CLI around the generated component registry. `init` no longer creates Panda or Tailwind configuration, and the public `guide` and MCP commands are removed. Configure the styling framework in the consuming project and replace any guide or MCP command usage before upgrading.

## 4.1.0

### Minor Changes

- db77ba9: Add component guide registry generation and the guide lookup command.

## 4.0.0

### Major Changes

- f029e2b: Rename Tailwind typography utilities from `text-style-*` to `typo-*` to avoid `tailwind-merge` conflicts with `text-*` color and size utilities.

## 3.0.0

### Major Changes

- Add Tailwind CSS style support to the CLI registry, init, and add flows.

## 2.1.0

### Minor Changes

- acd5ddd: change baseURL

## 2.0.0

### Major Changes

- 503ffb9: change theme template and add mcp

## 1.6.0

### Minor Changes

- fa2d9cc: reorganize preset color system

## 1.5.0

### Minor Changes

- b642c86: remove package installation in add command

## 1.4.0

### Minor Changes

- a93a200: fix esm error
- 68cbbd8: improve resolving alias and handling error
- 9391c11: version update

## 1.3.2

### Minor Changes

- a93a200: fix esm error
- 9391c11: version update

## 1.3.0

### Minor Changes

- 6e16f2b: add error handle process

  fix build error

## 1.2.0

### Minor Changes

- bf6f544: implement radix-ui-import codemod

## 1.1.0

### Minor Changes

- cb4aefa: test changeset ci build issue
