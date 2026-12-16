import base from "@jongh/lint/base"

export default {
  ...base,
  ignorePatterns: [...base.ignorePatterns, "**/*.astro", ".astro/**", "out/**"],
}
