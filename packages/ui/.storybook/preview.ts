import type { Preview, ReactRenderer } from "@storybook/react-vite"
import { withThemeByClassName } from "@storybook/addon-themes"
import { getTheme, injectTheme } from "@styled-system/themes"
import "./index.css"

const preview: Preview = {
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
}

export default preview
