import { isSafeResourceUrl } from '@/features/topics/topic-content/safe-resource-url'
import type {
  TopicContent,
  TopicImage,
  TopicResource,
} from '@/features/topics/topic-content/topic-content-types'

/**
 * True when `value` is a non-null object that is not an array.
 * @param value - Unknown JSON value from `Topic.content`.
 * @returns Whether the value can be read as a field bag.
 */
function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

/**
 * Reads one resource entry. Drops rows that lack a title, a url, or an http(s) scheme.
 * @param value - One element of `content.resources`.
 * @returns A resource, or null when the row is unusable.
 */
export function parseTopicResource(value: unknown): TopicResource | null {
  if (!isRecord(value)) {
    return null
  }
  if (typeof value.title !== 'string' || value.title.trim().length === 0) {
    return null
  }
  if (typeof value.url !== 'string' || value.url.trim().length === 0) {
    return null
  }
  if (!isSafeResourceUrl(value.url)) {
    return null
  }
  // Parsed resource with required title and url.
  const resource: TopicResource = {
    title: value.title,
    url: value.url,
  }
  if (typeof value.why === 'string' && value.why.trim().length > 0) {
    resource.why = value.why
  }
  return resource
}

/**
 * Reads one image entry. Drops rows that lack a stored file name.
 * @param value - One element of `content.images`.
 * @returns An image, or null when the row is unusable.
 */
export function parseTopicImage(value: unknown): TopicImage | null {
  if (!isRecord(value)) {
    return null
  }
  if (typeof value.name !== 'string' || value.name.trim().length === 0) {
    return null
  }
  // Parsed image with the stored file name.
  const image: TopicImage = { name: value.name }
  if (typeof value.alt === 'string' && value.alt.trim().length > 0) {
    image.alt = value.alt
  }
  return image
}

/**
 * Parses `Topic.content` into the documented lesson shape.
 * Returns null when the JSON is missing the required summary, markdown, or
 * resources fields. Invalid resource and image rows are skipped.
 * @param value - Raw `Topic.content` from the API, or null.
 * @returns Typed content, or null when the lesson cannot be shown.
 */
export function parseTopicContent(value: unknown): TopicContent | null {
  if (value == null || !isRecord(value)) {
    return null
  }
  if (typeof value.summary !== 'string' || typeof value.markdown !== 'string') {
    return null
  }
  if (!Array.isArray(value.resources)) {
    return null
  }

  // Valid resource rows kept in listed order.
  const resources: TopicResource[] = []
  for (const row of value.resources) {
    // One parsed resource, skipped when the row is incomplete.
    const resource = parseTopicResource(row)
    if (resource) {
      resources.push(resource)
    }
  }

  // Content object assembled from the required lesson fields.
  const content: TopicContent = {
    summary: value.summary,
    markdown: value.markdown,
    resources,
  }

  if (Array.isArray(value.images)) {
    // Valid image rows kept in listed order.
    const images: TopicImage[] = []
    for (const row of value.images) {
      // One parsed image, skipped when the file name is missing.
      const image = parseTopicImage(row)
      if (image) {
        images.push(image)
      }
    }
    content.images = images
  }

  return content
}
