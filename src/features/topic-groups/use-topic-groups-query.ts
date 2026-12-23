import { useQuery } from '@tanstack/react-query'
import {
  getTopicGroup,
  getTopicGroupBySlug,
  listTopicGroups,
} from '@/features/topic-groups/topic-groups-api'
import { topicGroupsKeys } from '@/features/topic-groups/topic-groups-keys'

/**
 * Loads the shared topic-group catalog.
 * @returns The list query result.
 */
export function useTopicGroupsQuery() {
  return useQuery({
    queryKey: topicGroupsKeys.list(),
    queryFn: listTopicGroups,
  })
}

/**
 * Loads one topic group when an id is present.
 * @param id - Topic group id, or empty while the screen is closed.
 * @returns The detail query result.
 */
export function useTopicGroupQuery(id: string) {
  return useQuery({
    queryKey: topicGroupsKeys.detail(id),
    queryFn: () => getTopicGroup(id),
    enabled: id.length > 0,
  })
}

/**
 * Loads one topic group by slug when the canonical route has a slug.
 * @param slug - Group slug from `/topic-groups/:slug`, or empty while missing.
 * @returns The detail query result.
 */
export function useTopicGroupBySlugQuery(slug: string) {
  return useQuery({
    queryKey: topicGroupsKeys.bySlug(slug),
    queryFn: () => getTopicGroupBySlug(slug),
    enabled: slug.length > 0,
  })
}
