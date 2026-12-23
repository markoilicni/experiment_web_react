import type { QueryClient } from '@tanstack/react-query'

/**
 * Cache keys for topic-group queries.
 * A write invalidates `all`, which refreshes the catalog and an open detail.
 */
export const topicGroupsKeys = {
  /** Root key shared by every topic-group query. */
  all: ['topic-groups'] as const,

  /** Key for the full shared catalog list. */
  list: () => [...topicGroupsKeys.all, 'list'] as const,

  /**
   * Key for one topic group.
   * @param id - Topic group id from the API.
   * @returns The key for that group.
   */
  detail(id: string) {
    return [...topicGroupsKeys.all, 'detail', id] as const
  },

  /**
   * Key for one topic group loaded by slug.
   * @param slug - Canonical group slug from the route.
   * @returns The key for that slug lookup.
   */
  bySlug(slug: string) {
    return [...topicGroupsKeys.all, 'by-slug', slug] as const
  },
}

/**
 * Marks every topic-group query stale so open screens refetch.
 * @param client - The shared query cache.
 * @returns The invalidation promise.
 */
export function invalidateTopicGroups(client: QueryClient) {
  return client.invalidateQueries({ queryKey: topicGroupsKeys.all })
}
