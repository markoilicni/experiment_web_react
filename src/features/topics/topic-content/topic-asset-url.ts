/**
 * Public GET path for a stored topic image. The API serves this without JWT.
 * @param fileName - Stored name from `content.images` or a Markdown embed.
 * @returns The `/api/v1/assets/topics/:fileName` URL for this app's API origin.
 */
export function topicAssetUrl(fileName: string): string {
  // Encoded so names with reserved characters stay a single path segment.
  const encoded = encodeURIComponent(fileName)
  return `/api/v1/assets/topics/${encoded}`
}
