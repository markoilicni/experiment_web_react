import { parseTopicContent } from '@/features/topics/topic-content/parse-topic-content'
import type {
  TopicContent,
  TopicImage,
  TopicResource,
} from '@/features/topics/topic-content/topic-content-types'

/**
 * Empty editor draft used when a topic has no documented lesson yet.
 * @returns Blank summary, markdown, and resources, with no images.
 */
export function emptyTopicContent(): TopicContent {
  return {
    summary: '',
    markdown: '',
    resources: [],
  }
}

/**
 * Builds an editor draft from stored `Topic.content`.
 * Unknown or older JSON becomes an empty lesson so the admin can write one.
 * Images already on the content are kept even when the rest is rewritten.
 * @param value - Raw content JSON from the topic.
 * @returns A draft the content editor can bind to.
 */
export function topicContentDraft(value: unknown): TopicContent {
  // Parsed documented lesson, or null when the JSON is missing or old-shaped.
  const parsed = parseTopicContent(value)
  if (!parsed) {
    return emptyTopicContent()
  }
  return parsed
}

/**
 * Drops blank optional `why` text and trims resource fields for save.
 * @param resource - One editor resource row.
 * @returns The resource payload sent on `content.resources`.
 */
export function trimTopicResource(resource: TopicResource): TopicResource {
  // Trimmed title and url required by the content schema.
  const next: TopicResource = {
    title: resource.title.trim(),
    url: resource.url.trim(),
  }
  // Optional why, omitted when blank.
  const why = resource.why?.trim() ?? ''
  if (why.length > 0) {
    next.why = why
  }
  return next
}

/**
 * Builds the `content` object for `PATCH /topics/:id`.
 * Images on the draft, including alt edits and removals, are persisted with save.
 * @param draft - Editor values after the user saves.
 * @returns Content JSON matching the documented TopicContent shape.
 */
export function toTopicContentPayload(draft: TopicContent): TopicContent {
  // Payload with trimmed lesson fields.
  const payload: TopicContent = {
    summary: draft.summary.trim(),
    markdown: draft.markdown.trim(),
    resources: draft.resources.map(trimTopicResource),
  }
  if (draft.images) {
    // Copied image rows so save does not drop uploaded files.
    const images: TopicImage[] = draft.images.map((image) => {
      // One persisted image; alt is omitted when blank.
      const next: TopicImage = { name: image.name }
      // Trimmed alt text when the row has one.
      const alt = image.alt?.trim() ?? ''
      if (alt.length > 0) {
        next.alt = alt
      }
      return next
    })
    payload.images = images
  }
  return payload
}
