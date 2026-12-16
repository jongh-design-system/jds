import { ReferenceTracker } from "@eslint-community/eslint-utils"

export function* reactUseEffect(sourceCode, access) {
  const tracker = new ReferenceTracker(sourceCode.getScope(sourceCode.ast), {
    mode: "legacy",
  })
  const react = { react: { useEffect: { [access]: true } } }
  yield* tracker.iterateEsmReferences(react)
  yield* tracker.iterateCjsReferences(react)
}
