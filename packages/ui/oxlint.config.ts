import react from "@jongh/lint/react"

export default {
  ...react,
  ignorePatterns: [
    ...react.ignorePatterns,
    "**/styled-system/**",
    "**/storybook-static/**",
    ".storybook/**",
    "postcss.config.*",
    "src/icon/generated/**",
  ],
}
