import addonA11y from "@storybook/addon-a11y"
import addonDocs from "@storybook/addon-docs"
import addonLinks from "@storybook/addon-links"
import { withThemeByClassName } from "@storybook/addon-themes"
import { definePreview, type ReactRenderer } from "@storybook/react-vite"
import { getTheme, injectTheme } from "@styled-system/themes"
import "./index.css"

export default definePreview({
  tags: ["autodocs"],
  async beforeAll() {
    injectTheme(document.documentElement, await getTheme("default"))
  },
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },

    layout: "centered",

    a11y: {
      // 'todo' - show a11y violations in the test UI only
      // 'error' - fail CI on a11y violations
      // 'off' - skip a11y checks entirely
      test: "todo",
    },
  },
  decorators: [
    withThemeByClassName<ReactRenderer>({
      themes: {
        light: "",
        dark: "dark",
      },
      defaultTheme: "light",
    }),
  ],
  addons: [addonLinks(), addonA11y(), addonDocs()],
})
