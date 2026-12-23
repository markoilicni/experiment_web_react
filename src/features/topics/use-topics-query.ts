import { useQuery } from '@tanstack/react-query'
import {
  getTopic,
  getTopicBySlug,
  listTopics,
} from '@/features/topics/topics-api'
import { topicsKeys } from '@/features/topics/topics-keys'

/**
 * Loads topics for one shared catalog group.
 * @param topicGroupId - Group id from the route, or empty while waiting.
 * @returns The list query result.
 */
export function useTopicsQuery(topicGroupId: string) {
  return useQuery({
    queryKey: topicsKeys.list(topicGroupId),
    queryFn: () => listTopics(topicGroupId),
    enabled: topicGroupId.length > 0,
  })
}

/**
 * Loads one topic when an id is present.
 * @param id - Topic id, or empty while the screen is closed.
 * @returns The detail query result.
 */
export function useTopicQuery(id: string) {
  return useQuery({
    queryKey: topicsKeys.detail(id),
    queryFn: () => getTopic(id),
    enabled: id.length > 0,
  })
}

/**
 * Loads one topic by slug when the canonical route has a slug.
 * @param slug - Topic slug from `/topics/:slug`, or empty while missing.
 * @returns The detail query result.
 */
export function useTopicBySlugQuery(slug: string) {
  return useQuery({
    queryKey: topicsKeys.bySlug(slug),
    queryFn: () => getTopicBySlug(slug),
    enabled: slug.length > 0,
  })
}
