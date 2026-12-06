import { z } from "zod"

export const BestPracticesSchema = z.record(
  z.enum(["do", "avoid"]),
  z.array(z.string()),
)
export type BestPracticesSchema = z.infer<typeof BestPracticesSchema>
