import {
  defineSemanticTokens as pandaSemanticTokens,
  defineTextStyles as pandaTextStyles,
  defineTokens as pandaTokens,
  type SemanticTokens,
  type TextStyles,
  type Tokens,
} from "@pandacss/dev"
import { z } from "zod"

import { BestPracticesSchema } from "./practices"

export const TokenGroupSchema = z.object({
  description: z.string(),
  themes: z.record(z.string(), z.record(z.string(), z.unknown())).optional(),
  bestPractices: BestPracticesSchema.optional(),
})

export type TokenGroupSchema = z.infer<typeof TokenGroupSchema>

type DefineGroup<Entries> = <Group extends TokenGroupSchema>(
  group: TokenGroupSchema & {
    [Key in keyof Group]: Key extends keyof TokenGroupSchema
      ? TokenGroupSchema[Key]
      : Group[Key] & Entries[keyof Entries]
  },
) => Group

type DefineCategories<Categories> = {
  [Key in keyof Categories]-?: DefineGroup<NonNullable<Categories[Key]>>
}

export const defineTokens = pandaTokens as typeof pandaTokens &
  DefineCategories<Tokens>
export const defineSemanticTokens =
  pandaSemanticTokens as typeof pandaSemanticTokens &
    DefineCategories<SemanticTokens>
export const defineTextStyles = pandaTextStyles as typeof pandaTextStyles &
  DefineGroup<TextStyles>

export function tokenValues<Group extends TokenGroupSchema>(group: Group) {
  return Object.fromEntries(
    Object.entries(group).filter(
      ([key]) => !Object.hasOwn(TokenGroupSchema.shape, key),
    ),
  ) as Omit<Group, keyof TokenGroupSchema>
}
