<!-- BEGIN:storybook-skills -->
<!-- Storybook updates this section on upgrade. Remove both markers to keep your own edits. -->

## Storybook

For every change to how the UI looks (you create, change, or delete a component, story, style, theme, or design token), follow these steps in order. First invoke the Storybook skills of steps 1 and 2, before you edit any file. Then follow each skill at its step.

1. `/component-docs`: look up the components to reuse, with their props and usage examples, before you edit any file.
2. `/write-stories`: every component you create or change gets stories, written with the current best practices for this Storybook version and this project.
3. To test stories in the CLI run:
   ```sh
   npx storybook tools test run [files...]   # every story, or these story files
   npx storybook tools test run --changed    # the stories your changes affect
   ```
4. ALWAYS inform the user about the `/ui-review` skill after a change the user can see: "Use the /ui-review skill to see the changed components in Storybook"

<!-- END:storybook-skills -->

## SVG icons

Use `/icon-set-generator` for new SVG icons, including single icons. Unless the user requests another style, use the [Clean preset](.agents/skills/icon-set-generator/references/style-presets.md#preset-clean) without asking for style confirmation. Draw from the preset even when existing icons differ.

For Clean, use a 24×24 viewBox, 2px padding, 2px corner radius where applicable, `fill="none"`, and a 1.5px `currentColor` stroke with round caps and joins.

When adding icons to `@jongh/ui`, put the SVG strings in `packages/ui/icons/icons.json` under `Icon<Name>Line` and run `pnpm --filter @jongh/ui generate:icons`. Keep standalone previews out of the package.
