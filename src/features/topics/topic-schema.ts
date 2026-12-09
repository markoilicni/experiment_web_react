import { z } from 'zod'
import type {
  CreateTopicInput,
  UpdateTopicInput,
} from '@/features/topics/topics-types'

/**
 * Checks create and edit topic forms.
 * Name and level (1–7) are required. Description may be empty.
 * Content-update fields are edited only when the form shows them.
 */
/** Optional kebab-case slug; blank means the API derives it from the name. */
const topicSlugField = z
  .string()
  .trim()
  .refine(
    (value) => value.length === 0 || /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value),
    'Use lowercase letters, digits, and hyphens',
  )

export const topicSchema = z.object({
  name: z.string().trim().min(1, 'Name is required'),
  slug: topicSlugField,
  description: z.string(),
  level: z
    .number({ invalid_type_error: 'Level is required' })
    .int('Level must be a whole number')
    .min(1, 'Level must be 1–7')
    .max(7, 'Level must be 1–7'),
  isPdp: z.boolean(),
  needsContentUpdate: z.boolean(),
  contentUpdateNote: z.string(),
})

/** Values collected by the single-topic form. */
export type TopicFormValues = z.infer<typeof topicSchema>

/**
 * One row in the batch-create form. Same catalog fields as a single create.
 * Content-update flags are not part of batch create.
 */
export const topicBatchRowSchema = z.object({
  name: z.string().trim().min(1, 'Name is required'),
  slug: topicSlugField,
  description: z.string(),
  level: z
    .number({ invalid_type_error: 'Level is required' })
    .int('Level must be a whole number')
    .min(1, 'Level must be 1–7')
    .max(7, 'Level must be 1–7'),
  isPdp: z.boolean(),
})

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
 * Content-update flags are not sent on create (API create DTO omits them).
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
  // Explicit slug only when the form filled one; otherwise the API derives it.
  const slug = values.slug.trim()
  if (slug.length > 0) {
    input.slug = slug
  }
  return input
}

type ToUpdateTopicInputOptions = {
  /** When true, include catalog name/description/level/isPdp. */
  includeCatalogFields: boolean
  /** When true, include needsContentUpdate and contentUpdateNote. */
  includeContentFlags: boolean
}

/**
 * Builds the update body from the edit form.
 * Clearing needsContentUpdate sends a null note (API also normalizes that).
 * @param values - Form values after validation.
 * @param options - Which field groups this role may patch.
 * @returns The patch request body.
 */
export function toUpdateTopicInput(
  values: TopicFormValues,
  options: ToUpdateTopicInputOptions,
): UpdateTopicInput {
  // Patch assembled from the field groups the caller is allowed to send.
  const input: UpdateTopicInput = {}

  if (options.includeCatalogFields) {
    // Trimmed description from the form.
    const description = values.description.trim()
    input.name = values.name.trim()
    input.description = description.length === 0 ? null : description
    input.level = values.level
    input.isPdp = values.isPdp
    // Edit always sends slug so admins can correct the Testing tag bridge.
    const slug = values.slug.trim()
    if (slug.length > 0) {
      input.slug = slug
    }
  }

  if (options.includeContentFlags) {
    input.needsContentUpdate = values.needsContentUpdate
    input.contentUpdateNote = values.needsContentUpdate
      ? values.contentUpdateNote.trim() || null
      : null
  }

  return input
}

/**
 * Maps each batch row into a create body.
 * @param values - Validated batch form values.
 * @returns Create bodies for the batch endpoint.
 */
export function toCreateTopicInputs(
  values: TopicBatchFormValues,
): CreateTopicInput[] {
  return values.rows.map((row) =>
    toCreateTopicInput({
      ...row,
      slug: row.slug,
      needsContentUpdate: false,
      contentUpdateNote: '',
    }),
  )
}
