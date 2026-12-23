import { topicAssetUrl } from '@/features/topics/topic-content/topic-asset-url'

/**
 * True when Markdown mentions a stored image by file name or public asset path.
 * @param markdown - Current lesson body.
 * @param fileName - Stored image name from `content.images`.
 * @returns Whether removing the image would leave a dangling embed or link.
 */
export function markdownReferencesImage(
  markdown: string,
  fileName: string,
): boolean {
  if (fileName.length === 0) {
    return false
  }
  return (
    markdown.includes(fileName) || markdown.includes(topicAssetUrl(fileName))
  )
}
