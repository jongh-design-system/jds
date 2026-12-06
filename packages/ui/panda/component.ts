import {
  defineRecipe as pandaRecipe,
  defineSlotRecipe as pandaSlotRecipe,
  type RecipeConfig,
  type RecipeVariantRecord,
  type SlotRecipeConfig,
  type SlotRecipeVariantRecord,
} from "@pandacss/dev"
import { z } from "zod"

import { BestPracticesSchema } from "./practices"

export const ComponentGuideSchema = z.object({
  description: z.string(),
  bestPractices: BestPracticesSchema.optional(),
})
export type ComponentGuideSchema = z.infer<typeof ComponentGuideSchema>

export type ComponentStyle<Config> = Config & ComponentGuideSchema

export const defineRecipe = pandaRecipe as <V extends RecipeVariantRecord>(
  config: ComponentStyle<RecipeConfig<V>>,
) => ComponentStyle<RecipeConfig>

export const defineSlotRecipe = pandaSlotRecipe as <
  S extends string,
  V extends SlotRecipeVariantRecord<S>,
>(
  config: ComponentStyle<SlotRecipeConfig<S, V>>,
) => ComponentStyle<SlotRecipeConfig>
