import * as declarations from "../src/token"
import { type TokenGroupSchema, tokenValues } from "./token"

export const values = Object.fromEntries(
  Object.entries(declarations).map(([name, declaration]) => [
    name,
    tokenValues(declaration),
  ]),
) as {
  [Name in keyof typeof declarations]: Omit<
    (typeof declarations)[Name],
    keyof TokenGroupSchema
  >
}
