import namedEffectFunctions from "./named-effect-functions/index.js"
import namingConvention from "./naming-convention/index.js"
import noAriaPropAlias from "./no-aria-prop-alias/index.js"
import noDirectUseEffect from "./no-direct-use-effect/index.js"
import noVoidCall from "./no-void-call/index.js"

export default {
  meta: { name: "custom" },
  rules: {
    "no-void-call": noVoidCall,
    "naming-convention": namingConvention,
    "no-aria-prop-alias": noAriaPropAlias,
    "no-direct-use-effect": noDirectUseEffect,
    "named-effect-functions": namedEffectFunctions,
  },
}
