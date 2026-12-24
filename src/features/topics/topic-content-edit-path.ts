/**
 * Builds the admin content editor path for one topic.
 * @param topicGroupId - Catalog group that owns the topic.
 * @param topicId - Topic whose lesson content is edited.
 * @returns The `/topic-groups/:topicGroupId/topics/:topicId/content` path.
 */
export function topicContentEditPath(
  topicGroupId: string,
  topicId: string,
): string {
  return `/topic-groups/${topicGroupId}/topics/${topicId}/content`
}
