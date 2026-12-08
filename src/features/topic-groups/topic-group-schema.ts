import { z } from 'zod'

/**
 * Checks create and edit topic-group forms.
 * Name is required. Description may be empty and is sent as omitted or null.
 */
export const topicGroupSchema = z.object({
  name: z.string().trim().min(1, 'Name is required'),
  description: z.string(),
})

/** Values collected by the topic-group form. */
export type TopicGroupFormValues = z.infer<typeof topicGroupSchema>

/**
 * Builds the create body. Blank description is left out.
 * @param values - Form values after validation.
 * @returns The create request body.
 */
export function toCreateTopicGroupInput(values: TopicGroupFormValues) {
  // Trimmed description from the form.
  const description = values.description.trim()
  if (description.length === 0) {
    return { name: values.name.trim() }
  }
  return { name: values.name.trim(), description }
}

/**
 * Builds the update body. Blank description clears the field with null.
 * @param values - Form values after validation.
 * @returns The patch request body.
 */
export function toUpdateTopicGroupInput(values: TopicGroupFormValues) {
  // Trimmed description from the form.
  const description = values.description.trim()
  return {
    name: values.name.trim(),
    description: description.length === 0 ? null : description,
  }
}
