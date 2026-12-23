/** Response from `POST /api/v1/topics/:topicId/images`. */
export type TopicImageUpload = {
  /** Stored file name such as `closures-1.png`. */
  name: string
  /** Public GET path for the stored file. */
  url: string
  /** Detected MIME type. */
  contentType: string
  /** File size in bytes. */
  size: number
}
