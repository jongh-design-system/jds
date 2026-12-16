import { z } from "zod"

const practices = z.record(z.array(z.string()))
const scale = z.array(
  z
    .object({
      name: z.string(),
      value: z.unknown().refine((value) => value !== undefined, "Required"),
      description: z.string().optional(),
    })
    .passthrough(),
)

export const tokenGuideSchema = z.record(
  z.object({
    overview: z.string(),
    scale,
    "best-practices": practices.optional(),
    themes: z.record(z.object({ scale })).optional(),
  }),
)

const props = z.array(
  z.record(
    z
      .object({
        type: z.string(),
        required: z.boolean(),
        options: z.array(z.string()).optional(),
      })
      .passthrough(),
  ),
)
export type Props = z.infer<typeof props>

export const componentGuideSchema = z.record(
  z.object({
    overview: z.string(),
    props: props.optional(),
    parts: z.record(props).optional(),
    slots: z.array(z.string()).optional(),
    "best-practices": practices.optional(),
    examples: z
      .array(
        z.object({
          name: z.string(),
          source: z.string(),
          code: z.string(),
        }),
      )
      .optional(),
  }),
)
