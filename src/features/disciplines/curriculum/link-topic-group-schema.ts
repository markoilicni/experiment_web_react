import { z } from 'zod'

/**
 * Checks the link / edit-link form.
 * `maxLevel` may be blank (all levels) or an integer from 1 to 7.
 */
export const linkTopicGroupSchema = z.object({
  topicGroupId: z.string().min(1, 'Choose a topic group'),
  maxLevel: z
    .string()
    .refine(
      (value) =>
        value.trim().length === 0 ||
        (() => {
          // Parsed integer when the field is not blank.
          const parsed = Number(value)
          return Number.isInteger(parsed) && parsed >= 1 && parsed <= 7
        })(),
      'Level must be blank or 1–7',
    ),
  isPdp: z.boolean(),
})

/** Values collected by the curriculum link form. */
export type LinkTopicGroupFormValues = z.infer<typeof linkTopicGroupSchema>

/**
 * Builds the API body from the link form.
 * @param values - Validated form values.
 * @returns The create/update payload fields for maxLevel and isPdp.
 */
export function toLinkLevelFields(values: LinkTopicGroupFormValues) {
  // Blank means every level is included.
  const trimmed = values.maxLevel.trim()
  return {
    maxLevel: trimmed.length === 0 ? null : Number(trimmed),
    isPdp: values.isPdp,
  }
}
