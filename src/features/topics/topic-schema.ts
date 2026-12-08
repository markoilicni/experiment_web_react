import { z } from 'zod'
import type {
  CreateTopicInput,
  UpdateTopicInput,
} from '@/features/topics/topics-types'

/**
 * Checks create and edit topic forms.
 * Name and level (1–7) are required. Description may be empty.
 */
export const topicSchema = z.object({
  name: z.string().trim().min(1, 'Name is required'),
  description: z.string(),
  level: z
    .number({ invalid_type_error: 'Level is required' })
    .int('Level must be a whole number')
    .min(1, 'Level must be 1–7')
    .max(7, 'Level must be 1–7'),
  isPdp: z.boolean(),
})

/** Values collected by the single-topic form. */
export type TopicFormValues = z.infer<typeof topicSchema>

/**
 * One row in the batch-create form. Same fields as a single create.
 */
export const topicBatchRowSchema = topicSchema

/** Values for one row of the batch-create form. */
export type TopicBatchRowValues = z.infer<typeof topicBatchRowSchema>

/**
 * Checks the batch-create form. At least one row is required.
 */
export const topicBatchSchema = z.object({
  rows: z.array(topicBatchRowSchema).min(1, 'Add at least one topic'),
})

/** Values collected by the batch-create form. */
export type TopicBatchFormValues = z.infer<typeof topicBatchSchema>

/**
 * Builds the create body. Blank description is left out.
 * @param values - Form values after validation.
 * @returns The create request body.
 */
export function toCreateTopicInput(values: TopicFormValues): CreateTopicInput {
  // Trimmed description from the form.
  const description = values.description.trim()
  // Body always includes name, level, and isPdp.
  const input: CreateTopicInput = {
    name: values.name.trim(),
    level: values.level,
    isPdp: values.isPdp,
  }
  if (description.length > 0) {
    input.description = description
  }
  return input
}

/**
 * Builds the update body. Blank description clears the field with null.
 * @param values - Form values after validation.
 * @returns The patch request body.
 */
export function toUpdateTopicInput(values: TopicFormValues): UpdateTopicInput {
  // Trimmed description from the form.
  const description = values.description.trim()
  return {
    name: values.name.trim(),
    description: description.length === 0 ? null : description,
    level: values.level,
    isPdp: values.isPdp,
  }
}

/**
 * Maps each batch row into a create body.
 * @param values - Validated batch form values.
 * @returns Create bodies for the batch endpoint.
 */
export function toCreateTopicInputs(
  values: TopicBatchFormValues,
): CreateTopicInput[] {
  return values.rows.map((row) => toCreateTopicInput(row))
}
