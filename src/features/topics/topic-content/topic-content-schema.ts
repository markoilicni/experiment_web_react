import { z } from 'zod'
import { isSafeResourceUrl } from '@/features/topics/topic-content/safe-resource-url'

/** One resource row on the admin content editor. */
export const topicResourceSchema = z.object({
  title: z.string().trim().min(1, 'Title is required'),
  url: z
    .string()
    .trim()
    .min(1, 'URL is required')
    .refine(isSafeResourceUrl, 'Use an http or https URL'),
  why: z.string(),
})

/**
 * Checks the admin content editor. Summary and markdown are required.
 * Images are not edited on this form; the draft keeps any existing list.
 */
export const topicContentEditorSchema = z.object({
  summary: z.string().trim().min(1, 'Summary is required'),
  markdown: z.string().trim().min(1, 'Markdown is required'),
  resources: z.array(topicResourceSchema),
})

/** Values collected by the content editor form. */
export type TopicContentEditorValues = z.infer<typeof topicContentEditorSchema>
