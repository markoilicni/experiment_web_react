/** One curated link stored beside the lesson Markdown. */
export type TopicResource = {
  /** Visible link title. */
  title: string
  /** Destination URL. */
  url: string
  /** Optional one-liner for why this resource is listed. */
  why?: string
}

/** One uploaded image listed on topic content. */
export type TopicImage = {
  /** Stored file name such as `closures-1.png`. */
  name: string
  /** Optional accessible description. */
  alt?: string
}

/**
 * Documented `Topic.content` JSON: preview, GFM lesson, resources, and
 * optional uploaded images. Matches the API topic-content schema.
 */
export type TopicContent = {
  /** Short plain-text preview for lists and cards. */
  summary: string
  /** GitHub-flavored Markdown lesson body. */
  markdown: string
  /** Primary links shown without parsing Markdown. */
  resources: TopicResource[]
  /** Uploaded files referenced from Markdown or shown as a gallery. */
  images?: TopicImage[]
}
