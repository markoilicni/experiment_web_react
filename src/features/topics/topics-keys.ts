import type { QueryClient } from '@tanstack/react-query'
import { curriculumKeys } from '@/features/disciplines/curriculum/curriculum-keys'

/**
 * Cache keys for topic queries under the shared catalog.
 * A write invalidates `all`, which refreshes every group's topic list and detail.
 */
export const topicsKeys = {
  /** Root key shared by every topic query. */
  all: ['topics'] as const,

  /**
   * Key for topics listed under one catalog group.
   * @param topicGroupId - Catalog group id from the route.
   * @returns The list key for that group.
   */
  list(topicGroupId: string) {
    return [...topicsKeys.all, 'list', topicGroupId] as const
  },

  /**
   * Key for one topic.
   * @param id - Topic id from the API.
   * @returns The key for that topic.
   */
  detail(id: string) {
    return [...topicsKeys.all, 'detail', id] as const
  },

  /**
   * Key for one topic loaded by slug.
   * @param slug - Canonical topic slug from the route.
   * @returns The key for that slug lookup.
   */
  bySlug(slug: string) {
    return [...topicsKeys.all, 'by-slug', slug] as const
  },
}

/**
 * Marks every topic query stale, and the curriculum exclusion picker's
 * group-topics cache for the group that just changed.
 * @param client - The shared query cache.
 * @param topicGroupId - Group whose topics changed, when known.
 * @returns The invalidation promise.
 */
export function invalidateTopics(
  client: QueryClient,
  topicGroupId?: string,
) {
  // Topic admin lists and details.
  const topics = client.invalidateQueries({ queryKey: topicsKeys.all })
  if (!topicGroupId) {
    return topics
  }
  // Exclusion pickers load the same group topics under a curriculum key.
  return Promise.all([
    topics,
    client.invalidateQueries({
      queryKey: curriculumKeys.groupTopics(topicGroupId),
    }),
  ])
}
